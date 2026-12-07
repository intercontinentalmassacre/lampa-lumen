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
