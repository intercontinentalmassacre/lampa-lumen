const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');
const src = fs.readFileSync(require.resolve('./lumen.js'), 'utf8');

function fixture(ready, value) {
    const styles = [], components = [], params = [], subscriptions = [], classes = new Set();
    const document = {
        createElement: tag => ({tag}),
        getElementById: id => styles.find(style => style.id === id),
        head: {appendChild: s => styles.push(s)},
        body: {classList: {toggle(name, on) {on ? classes.add(name) : classes.delete(name);}}}
    };
    const storage = {value};
    const window = {appready: ready, Lampa: {
        Storage: {get: (key, fallback) => storage.value === undefined ? fallback : storage.value},
        SettingsApi: {addComponent: value => components.push(value), addParam: value => params.push(value)},
        Listener: {follow: (topic, fn) => subscriptions.push({topic, fn})}
    }};
    const run = () => vm.runInNewContext(src, {window, document});
    return {run, window, storage, styles, classes, components, params, subscriptions};
}

test('loads once, enables without external requests and reverses the class immediately', () => {
    const f = fixture(true);
    f.run();
    f.run();
    assert.equal(f.styles.length, 1);
    assert.equal(f.components.length, 1);
    assert.ok(f.classes.has('lumen-ui'));
    assert.doesNotMatch(f.styles[0].textContent, /@import|url\(/);
    f.storage.value = false;
    f.params[0].onChange();
    assert.equal(f.classes.size, 0);
    f.storage.value = true;
    f.params[0].onChange();
    assert.ok(f.classes.has('lumen-ui'));
});

test('early loading waits for Lampa, preserves disabled settings', () => {
    const f = fixture(false, 'false');
    f.run();
    assert.equal(f.styles.length, 0);
    assert.equal(f.subscriptions[0].topic, 'app');
    f.subscriptions[0].fn({type:'not-ready'});
    assert.equal(f.styles.length, 0);
    f.subscriptions[0].fn({type:'ready'});
    f.subscriptions[0].fn({type:'ready'});
    assert.equal(f.classes.size, 0);
    assert.equal(f.styles.length, 1);
});

test('when loaded outside Lampa nothing is injected', () => {
    const f = fixture(false);
    delete f.window.Lampa;
    f.run();
    assert.equal(f.styles.length, 0);
});

test('home prepends one native row and preserves the source and next-page callback', () => {
    const f = fixture(true);
    const card = {id: 42, media_type: 'movie', title: 'Movie', backdrop_path: '/movie.jpg', source: 'tmdb'};
    const rows = [{title: 'Catalog', results: [
        {...card, id: 1, adult: true}, {...card, id: 2, media_type: 'person'}, card
    ]}];
    const next = () => {};
    const failure = () => {};
    f.window.Lampa.Api = {main(params, complete, onError) {
        assert.equal(onError, failure);
        complete(rows);
        return next;
    }};
    f.run();
    const main = f.window.Lampa.Api.main;
    assert.equal(main({component:'main'}, result => {
        assert.equal(result.length, 2);
        assert.equal(result[1], rows[0]);
        assert.equal(result[0].params.type, 'lumen-hero');
        assert.equal(result[0].results[0].id, 42);
        assert.equal(result[0].results[0].source, 'tmdb');
        assert.notEqual(result[0].results[0], card);
        assert.equal(card.params, undefined);
    }, failure), next);
    assert.equal(rows.length, 1);
    for (const params of [{component:'category'}, {component:'main', genres:[1]}]) {
        main(params, result => assert.equal(result, rows), failure);
    }
    f.storage.value = false;
    f.params[0].onChange();
    main({component:'main'}, result => assert.equal(result, rows), failure);
});

test('if catalog has no eligible backdrop the native rows are unchanged', () => {
    const f = fixture(true);
    const rows = [null, {results:[{id:1,title:'No art',media_type:'movie'}]}];
    f.window.Lampa.Api = {main(params, next) { next(rows); }};
    f.run();
    f.window.Lampa.Api.main({component:'main'}, result => assert.equal(result, rows));
});

test('theme and auto-rotation can change without fetching or refreshing any loaded screen', () => {
    const f = fixture(true);
    let reloads = 0, requests = 0, enabled = true, motion = true;
    const app = f.window.Lampa;
    app.Storage.get = (key, fallback) => key === 'lumen_ui_enabled' ? enabled
        : key === 'lumen_hero_rotate' ? motion : fallback;
    app.Activity = {all: () => ['main','main','full'].map(component => ({
        component, activity: {refresh() { reloads++; }}
    }))};
    app.Api = {main(params, complete) { requests++; complete([]); }};
    f.run();
    const theme = f.params.find(p => p.param.name === 'lumen_ui_enabled');
    const rotate = f.params.find(p => p.param.name === 'lumen_hero_rotate');
    enabled = false; theme.onChange();
    assert.equal(f.classes.has('lumen-ui'), false);
    enabled = true; theme.onChange();
    assert.equal(f.classes.has('lumen-ui'), true);
    motion = false; if (rotate.onChange) rotate.onChange();
    assert.equal(reloads, 0);
    assert.equal(requests, 0);
});

test('spotlight prefers the native Watching Now row and takes at most four distinct films', () => {
    const f = fixture(true);
    function film(id, extra) { return {id, media_type:'movie', title:'Title '+id, backdrop_path:'/wide.jpg', ...extra}; }
    const rows = [
        {title:'Popular',results:[film(99)]},
        {row_name:'cub_now_watch',title:'Localized label',results:[
            film(1,{media_type:'tv'}),film(2,{adult:true}),film(3,{backdrop_path:''}),
            film(4),film(4),film(5),film(6),film(7),film(8)
        ]}
    ];
    f.window.Lampa.Api = {main(params, next) { next(rows); }};
    f.run();
    f.window.Lampa.Api.main({component:'main'}, result => {
        assert.equal(result.length, 3);
        assert.equal(result[1], rows[0]);
        assert.equal(result[2], rows[1]);
        assert.deepEqual(Array.from(result[0].results, c => c.id),[4,5,6,7]);
        assert.equal(result[0].params.scroll.horizontal,true);
    });
});

test('older localized lists work, and an unavailable Watching Now falls back to one entry', () => {
    const f = fixture(true);
    const movie={id:1,title:'Film',release_date:'2026-01-02',backdrop_path:'/film.jpg'};
    const general={title:'New',results:[{...movie,id:10}]};
    let now={title:'En ce moment',results:[movie,{...movie,id:2}]};
    f.window.Lampa.Lang={translate:key=>key==='title_now_watch'?'En ce moment':key};
    f.window.Lampa.Api={main(params, complete){ complete([general,now]); }};
    f.run();
    f.window.Lampa.Api.main({component:'main'}, r => assert.deepEqual(Array.from(r[0].results,c=>c.id),[1,2]));
    now={...now,results:[{...movie, adult:true}]};
    f.window.Lampa.Api.main({component:'main'}, r => {
        assert.deepEqual(Array.from(r[0].results,c=>c.id),[10]);
        assert.equal(r[0].params.scroll.horizontal,false);
    });
});

test('native Continue row follows the banner and preserves metadata, progress, and other row order', () => {
    const f = fixture(true);
    const movie={id:1,title:'Film',release_date:'2026-01-02',backdrop_path:'/film.jpg'};
    const general={title:'New',results:[movie]};
    const collections={title:'Collections',results:[movie]};
    const progress={id:5,name:'Series',viewed:42,params:{style:{name:'wide'}}};
    const resume={row_name:'continue_watch',title:'Continue',results:[progress]};
    const rows=[general,collections,resume];
    f.window.Lampa.Api={main(params, complete){ complete(rows); }};
    f.run();
    f.window.Lampa.Api.main({component:'main'}, result => {
        assert.equal(result.length,4);
        assert.equal(result[0].params.type,'lumen-hero');
        assert.equal(result[1],resume);
        assert.equal(result[1].results[0],progress);
        assert.equal(result[2],general);
        assert.equal(result[3],collections);
        assert.equal(rows[2],resume);
    });
});

test('Acrylic is independently reversible', () => {
    const f = fixture(true);
    let acrylic=true;
    f.window.Lampa.Storage.get=(key, fallback)=>key==='lumen_acrylic'?acrylic:fallback;
    f.run();
    assert.ok(f.classes.has('lumen-acrylic'));
    acrylic=false;
    f.params.find(p=>p.param.name==='lumen_acrylic').onChange();
    assert.ok(f.classes.has('lumen-ui'));
    assert.ok(!f.classes.has('lumen-acrylic'));
});

test('Mica can be disabled without turning off Acrylic or the base theme', () => {
    const f = fixture(true);
    let mica=true;
    f.window.Lampa.Storage.get=(key, fallback)=>key==='lumen_mica'?mica:fallback;
    f.run();
    assert.ok(f.classes.has('lumen-mica'));
    mica=false;
    f.params.find(p=>p.param.name==='lumen_mica').onChange();
    assert.ok(f.classes.has('lumen-ui'));
    assert.ok(f.classes.has('lumen-acrylic'));
    assert.ok(!f.classes.has('lumen-mica'));
});

test('late Showoff registration updates Home shortcuts without resetting header focus', () => {
    const extract = src.slice(src.indexOf('    function addQuickAccess()'), src.indexOf('    function addHomeBanner()'));
    for (const [first, iptv, screen, expected] of [
        [false, false, 'head', ['ТВ','Showoff']],
        [false, true, 'head', ['Showoff']],
        [false, false, 'content', []],
        [true, false, 'head', []],
    ]) {
        const controls = [], appended = [], listeners = {}, components = new Set(first ? ['showoff','showoff_tv'] : []);
        const create = () => ({classList:{add(){},toggle(){}}, appendChild(){}, setAttribute(_,value){this.label=value;}});
        const document = {createElement:create, body:create(), querySelector:()=>null};
        const app = {
            Head:{addIcon(){const el=create();controls.push(el);return el;}},
            Listener:{follow:(key,cb)=>listeners[key]=cb},
            Controller:{enabled:()=>({name:screen}),collectionAppend:el=>appended.push(el.label)},
            Storage:{get:(_key,fallback)=>fallback},
            Menu:{render:()=>({querySelector:selector=>iptv && selector.includes('iptv') ? {} : null})},
            Component:{get:name=>components.has(name)},
            Input:{edit(){}},
        };
        vm.runInNewContext(extract+';addQuickAccess();',{document,app,onHome:()=>true});
        assert.deepEqual(controls.map(el=>el.hidden),[!first && !iptv,true,!first]);
        components.add('showoff'); components.add('showoff_tv');
        listeners.showoff({type:'other'});
        assert.deepEqual(appended,[]);
        listeners.showoff({type:'ready'});
        listeners.showoff({type:'ready'});
        assert.deepEqual(controls.map(el=>el.hidden),[false,true,false]);
        assert.deepEqual(appended,expected);
    }
});

test('Mica restyles persistent surfaces without taking over reorder indicators or requiring blur', () => {
    const f = fixture(true);
    f.run();
    const sheet = f.styles[0].textContent;
    assert.match(sheet, /\.lumen-mica \.menu__item\.active:not\(\.traverse\):after/);
    assert.doesNotMatch(sheet, /\.lumen-mica \.menu__item\.traverse:after/);
    assert.match(sheet, /\.lumen-mica:not\(\.lumen-acrylic\) \.full-descr/);
    assert.match(sheet, /\.lumen-mica \.search-box\{background:var\(--lu-mica-canvas\)/);
    assert.doesNotMatch(sheet, /\.lumen-mica[^{}]*\{[^}]*backdrop-filter:/);
});
