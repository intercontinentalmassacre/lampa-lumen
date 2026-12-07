/* Lumen for Lampa v0.3.0 | Featured Home shelf from the native catalog. */
(function () {
    'use strict';
    var app = window.Lampa;
    if (!app || window.lumenLampa) return;
    window.lumenLampa = true;
    var key = 'lumen_ui_enabled';
    var css = [
        "/* Surface tokens, dark-room readability, and reversible scoping. */",
        "body.lumen-ui{--lu-base:#101412;--lu-rail:#151c18;--lu-panel:#1c2720;--lu-surface:#253229;--lu-edge:#45544a;--lu-ink:#f4f8f3;--lu-muted:#b1c1b6;--lu-focus:#a9ef72;--lu-onfocus:#11220c;--lu-radius:.74em;--lu-shade:0 .55em 1.65em rgba(0,0,0,.4);background:var(--lu-base)!important;color:var(--lu-ink);color-scheme:dark;accent-color:var(--lu-focus);caret-color:var(--lu-focus)}",
        "body.lumen-ui ::selection{background:var(--lu-focus);color:var(--lu-onfocus)}",
        "body.lumen-ui :focus-visible{outline:.16em solid var(--lu-focus);outline-offset:.14em}",
        "body.lumen-ui .head{background:linear-gradient(180deg,var(--lu-base) 58%,rgba(16,20,18,0));color:var(--lu-ink)}",
        "body.lumen-ui .head__logo-icon{display:none}",
        "body.lumen-ui .head__menu-icon{display:block;color:var(--lu-ink)}",
        "body.lumen-ui .head__title,body.lumen-ui .head-backward__title{font-weight:650;letter-spacing:-.02em}",
        "body.lumen-ui .head__time-date,body.lumen-ui .head__time-week{color:var(--lu-muted)}",
        "body.lumen-ui .head__time-now{font-variant-numeric:tabular-nums}",
        "body.lumen-ui .wrap__left{background:var(--lu-rail);box-shadow:inset -1px 0 var(--lu-edge)}",
        "body.lumen-ui .menu__item{border-radius:var(--lu-radius);color:var(--lu-muted);padding:.82em 1.14em}",
        "body.lumen-ui .menu__item.active,body.lumen-ui .menu__item.traverse,body.lumen-ui .navigation-bar__item.active,body.lumen-ui .navigation-tabs__button.active{background:var(--lu-surface);color:var(--lu-focus)}",
        "body.lumen-ui .menu__item.traverse .menu__ico [stroke]{stroke:currentColor}",
        "body.lumen-ui .menu__item.traverse .menu__ico>img{filter:none}",
        "body.lumen-ui .menu__split{opacity:.55}",
        "body.lumen-ui .navigation-bar__body,body.lumen-ui .navigation-tabs{background:var(--lu-rail);border-radius:var(--lu-radius)}",
        "body.lumen-ui .navigation-bar__body{box-shadow:var(--lu-shade),inset 0 0 0 1px var(--lu-edge)}",
        "body.lumen-ui .navigation-bar__label{font-weight:600}",
        "body.lumen-ui .items-line__title{font-weight:680;letter-spacing:-.025em;line-height:1.15}",
        "body.lumen-ui .card__img,body.lumen-ui .card-more__box,body.lumen-ui .full-start__img,body.lumen-ui .full-start-new__img{border-radius:var(--lu-radius);background-color:var(--lu-panel)}",
        "body.lumen-ui .card__view{border-radius:var(--lu-radius);margin-bottom:.72em}",
        "body.lumen-ui .card__title{font-weight:620;letter-spacing:-.01em;color:var(--lu-ink)}",
        "body.lumen-ui .card__view:after{transition:border-color 150ms ease}",
        "body.lumen-ui .card.focus .card__view:after,body.lumen-ui .card.hover .card__view:after{inset:-.2em;border:.17em solid var(--lu-focus);border-radius:.95em;z-index:5;pointer-events:none}",
        "body.lumen-ui .card.hover:not(.focus) .card__view:after{border-color:var(--lu-muted)}",
        "body.lumen-ui .card__age,body.lumen-ui .card__vote{background:var(--lu-base);color:var(--lu-ink)}",
        "body.lumen-ui .full-start-new__title,body.lumen-ui .full-start__title{font-weight:720;letter-spacing:-.035em;line-height:1.08;overflow-wrap:anywhere;-webkit-line-clamp:2;line-clamp:2}",
        "body.lumen-ui .full-start-new__description,body.lumen-ui .full-start__descr{color:var(--lu-ink);font-weight:400;line-height:1.55;max-width:70ch;text-shadow:0 1px 8px #000}",
        "body.lumen-ui .full-start-new__details,body.lumen-ui .full-start__tags,body.lumen-ui .full-start__title-original{color:var(--lu-muted)}",
        "body.lumen-ui .full-start__button,body.lumen-ui .simple-button,body.lumen-ui .search-source,body.lumen-ui .head__action{background:var(--lu-panel);color:var(--lu-ink);border-radius:var(--lu-radius);box-shadow:inset 0 0 0 1px var(--lu-edge)}",
        "body.lumen-ui .full-start__button.button--play,body.lumen-ui .full-start__button.view--online,body.lumen-ui .full-start__button.view--play{background:var(--lu-focus);color:var(--lu-onfocus)}",
        "body.lumen-ui .full-start__button.button--play.focus,body.lumen-ui .full-start__button.button--play:focus-visible{outline:.16em solid var(--lu-focus);outline-offset:.15em}",
        "body.lumen-ui .full-start-new__head{color:var(--lu-muted)}",
        "body.lumen-ui .full-start-new__details{line-height:1.55;overflow-wrap:anywhere}",
        "body.lumen-ui .search,body.lumen-ui .search-box{background:var(--lu-base)}",
        "body.lumen-ui .search__input,body.lumen-ui input{caret-color:var(--lu-focus)}",
        "body.lumen-ui .search-source{opacity:1}",
        "body.lumen-ui .search-source.active,body.lumen-ui .search-source__tab.active,body.lumen-ui .search-history-key,body.lumen-ui .simple-keyboard .hg-button{background:var(--lu-surface);color:var(--lu-ink)}",
        "body.lumen-ui .settings__content,body.lumen-ui .selectbox__content,body.lumen-ui .modal__content,body.lumen-ui .noty__body{background:var(--lu-rail);color:var(--lu-ink);box-shadow:var(--lu-shade)}",
        "body.lumen-ui.black--style .settings__content,body.lumen-ui.black--style .selectbox__content,body.lumen-ui.black--style .modal__content{background:var(--lu-rail)!important}",
        "body.lumen-ui .settings__title,body.lumen-ui .selectbox__title,body.lumen-ui .modal__title{font-weight:680;letter-spacing:-.02em}",
        "body.lumen-ui .settings-param__descr,body.lumen-ui .selectbox-item__subtitle,body.lumen-ui .empty__descr{color:var(--lu-muted)}",
        "body.lumen-ui .torrent-item,body.lumen-ui .torrent-serial,body.lumen-ui .card-episode,body.lumen-ui .showoff-tv-card{background:var(--lu-panel);color:var(--lu-ink);border-radius:var(--lu-radius)}",
        "body.lumen-ui .showoff-tv-tool{background:var(--lu-panel);color:var(--lu-ink);border-radius:var(--lu-radius)}",
        "body.lumen-ui .showoff-tv-tool.active{background:var(--lu-surface);color:var(--lu-focus)}",
        "body.lumen-ui .showoff-tv-card.focus{outline-color:var(--lu-focus);background:var(--lu-surface);color:var(--lu-ink)}",
        "body.lumen-ui .player-panel__body{background:linear-gradient(0deg,#101412 2%,rgba(16,20,18,.9) 56%,rgba(16,20,18,0))}",
        "body.lumen-ui .player-panel__time,body.lumen-ui .player-panel__timeend{font-variant-numeric:tabular-nums}",
        "body.lumen-ui .player-panel__timeline{background:rgba(244,248,243,.27)}",
        "body.lumen-ui .player-panel__position,body.lumen-ui .player-panel__position>div:after,body.lumen-ui .player-panel-iptv-item__prog-timeline{background:var(--lu-focus)}",
        "body.lumen-ui .player-panel-iptv-item__body{border-radius:var(--lu-radius);background:var(--lu-panel)}",
        "body.lumen-ui .menu__item.focus,body.lumen-ui .menu__item.hover,body.lumen-ui .head__action.focus,body.lumen-ui .head__action.hover,body.lumen-ui .full-start__button.focus,body.lumen-ui .full-start__button.hover,body.lumen-ui .simple-button.focus,body.lumen-ui .simple-button.hover,body.lumen-ui .search-source.focus,body.lumen-ui .navigation-bar__item.focus,body.lumen-ui .navigation-tabs__button.focus,body.lumen-ui .showoff-tv-tool.focus,body.lumen-ui .simple-keyboard .hg-button.focus{background:var(--lu-focus);color:var(--lu-onfocus);box-shadow:none}",
        "body.lumen-ui .menu__item.focus .menu__ico [stroke],body.lumen-ui .menu__item.hover .menu__ico [stroke]{stroke:currentColor}",
        "body.lumen-ui .settings-param.focus,body.lumen-ui .selectbox-item.focus,body.lumen-ui .torrent-item.focus,body.lumen-ui .torrent-serial.focus,body.lumen-ui .card-episode.focus{background:var(--lu-surface);color:var(--lu-ink);box-shadow:inset 0 0 0 .16em var(--lu-focus)}",
        "body.lumen-ui .player-panel .selector.focus,body.lumen-ui .player-panel-iptv-item.focus{outline:.16em solid var(--lu-focus);outline-offset:.13em}",
        "body.lumen-ui .settings-param.focus:before,body.lumen-ui .selectbox-item.focus:before{border-color:transparent}",
        "@media (max-width:720px){body.lumen-ui .full-start-new__title,body.lumen-ui .full-start__title{font-size:2.55em}body.lumen-ui .full-start-new__description{width:100%}body.lumen-ui .items-line__title{font-size:1.45em}body.lumen-ui .navigation-bar{padding-bottom:max(.65em,env(safe-area-inset-bottom))}}",
        "body:not(.lumen-ui) .items-line--type-lumen-hero{display:none}",
        "body.lumen-ui .items-line--type-lumen-hero{padding-bottom:1.75em}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll__content{padding:0 1.5em}",
        "body.lumen-ui .items-line--type-lumen-hero .mapping--line{display:flex;align-items:stretch;gap:1em}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal{scroll-snap-type:x mandatory;scroll-padding-inline:1.5em}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal .lumen-hero{scroll-snap-align:start}",
        "body.lumen-ui .items-line--type-lumen-hero .card.lumen-hero{position:relative;display:flex;align-items:flex-end;box-sizing:border-box;overflow:hidden;width:100%;flex:0 0 100%;margin:0;padding:0;min-height:clamp(16rem,42vh,28rem);border-radius:var(--lu-radius);background:#19251d;color:var(--lu-ink);box-shadow:var(--lu-shade);isolation:isolate}",
        "body.lumen-ui .lumen-hero .card__view,body.lumen-ui .lumen-hero .card__title,body.lumen-ui .lumen-hero .card__age,body.lumen-ui .lumen-hero .card__vote{display:none}",
        "body.lumen-ui .lumen-hero__art,body.lumen-ui .lumen-hero:before{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",
        "body.lumen-ui .lumen-hero__art{z-index:-2;object-fit:cover;object-position:70% 42%}",
        "body.lumen-ui .lumen-hero:before{content:'';z-index:-1;background:linear-gradient(90deg,rgba(11,17,13,.98),rgba(11,17,13,.85) 39%,rgba(11,17,13,.1) 76%),linear-gradient(0deg,#0b110d,transparent 58%)}",
        "body.lumen-ui .lumen-hero__copy{display:block;position:relative;width:100%;max-width:38em;padding:1.65em 2em 1.8em}",
        "body.lumen-ui .lumen-hero__title{font-size:clamp(1.8rem,4.2vw,4.4rem);font-weight:720;letter-spacing:-.033em;line-height:1.05;margin:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}",
        "body.lumen-ui .lumen-hero__year{display:block;margin-top:.5em;color:var(--lu-muted);font-variant-numeric:tabular-nums}",
        "body.lumen-ui .lumen-hero__plot{font-size:1em;line-height:1.44;margin:.65em 0 0;max-width:39ch;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
        "body.lumen-ui .lumen-hero__open{display:inline-block;margin-top:1em;padding:.6em 1em;color:var(--lu-onfocus);background:var(--lu-focus);border-radius:.5em;font-weight:700}",
        "body.lumen-ui .lumen-hero__paging{position:absolute;right:1.25em;bottom:1.2em;display:flex;align-items:center;gap:.45em;padding:.35em .6em;border-radius:.35em;background:rgba(11,17,13,.9);font-size:.87em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}",
        "body.lumen-ui .lumen-hero__paging .current{color:var(--lu-focus);font-weight:700}",
        "body.lumen-ui .items-line--type-lumen-hero .lumen-hero.focus,body.lumen-ui .items-line--type-lumen-hero .lumen-hero:focus-visible{outline:.19em solid var(--lu-focus);outline-offset:-.19em}",
        "@media(max-width:720px){body.lumen-ui .items-line--type-lumen-hero .scroll__content{padding:0 1em}body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal{scroll-padding-inline:1em}body.lumen-ui .lumen-hero__paging{right:.85em;bottom:.95em}body.lumen-ui .items-line--type-lumen-hero .card.lumen-hero{min-height:clamp(16rem,45vh,22rem)}body.lumen-ui .lumen-hero:before{background:linear-gradient(0deg,#0b110d 10%,rgba(11,17,13,.92) 42%,rgba(11,17,13,.04) 92%)}body.lumen-ui .lumen-hero__copy{padding:1em}body.lumen-ui .lumen-hero__plot{-webkit-line-clamp:2}}",
        "@media (prefers-reduced-motion:reduce){body.lumen-ui .card__view:after{transition:none}}"
    ].join('\n');

    function themeEnabled() {
        var value = app.Storage.get(key, true);
        return value !== false && value !== 'false' && value !== '0' && value !== 0;
    }

    function featured(rows) {
        var nowTitle = app.Lang && typeof app.Lang.translate === 'function' &&
            app.Lang.translate('title_now_watch');
        var now = rows.filter(function (row) {
            return row && (/^(tmdb|cub)_now_watch$/.test(row.row_name || '') ||
                (row.title && (row.title === nowTitle ||
                /^(сейчас смотрят|watching now)$/i.test(String(row.title).trim()))));
        });

        function pick(list, limit, moviesOnly) {
            var results = [], ids = {};
            for (var i = 0; i < list.length && results.length < limit; i++) {
                var cards = list[i] && list[i].results;
                if (!Array.isArray(cards)) continue;
                for (var j = 0; j < cards.length && results.length < limit; j++) {
                    var card = cards[j];
                    if (!card || !card.id || card.adult || !(card.title || card.name) ||
                        !(card.backdrop_path || card.background_image)) continue;
                    var kind = card.media_type || (card.first_air_date ? 'tv' : card.release_date ? 'movie' : '');
                    var id = [card.source, kind, card.id].join(':');
                    if ((kind !== 'movie' && (moviesOnly || kind !== 'tv')) || ids[id]) continue;
                    ids[id] = true;
                    results.push(Object.assign({}, card, {params: {}}));
                }
            }
            return results;
        }

        var cards = pick(now, 4, true);
        if (!cards.length) cards = pick(rows, 1, false);
        if (cards.length) return {title: '', results: cards,
            params: {type: 'lumen-hero', scroll: {horizontal: cards.length > 1, over: true},
                items: {mapping: 'line', align_left: true, view: 4}},
            total_pages: 1};
    }

    function addHomeBanner() {
        if (!app.Api || typeof app.Api.main !== 'function' || !app.Listener ||
            typeof app.Listener.follow !== 'function') return;
        var main = app.Api.main;
        app.Api.main = function (params, complete) {
            var args = Array.prototype.slice.call(arguments);
            if (params && params.component === 'main' && !params.genres && !params.keywords &&
                typeof complete === 'function' && themeEnabled()) {
                args[1] = function (rows) {
                    var banner = themeEnabled() && Array.isArray(rows) && featured(rows);
                    return complete.call(this, banner ? [banner].concat(rows) : rows);
                };
            }
            return main.apply(this, args);
        };

        // This is a regular Lampa card, not a second focus controller.
        app.Listener.follow('line', function (event) {
            if ((event.type !== 'create' && event.type !== 'visible') ||
                !event.params || event.params.type !== 'lumen-hero' || !event.line ||
                typeof event.line.render !== 'function') return;
            var root = event.line.render(true);
            if (!root || !root.querySelectorAll || !event.data) return;
            var items = event.data.results;
            var cards = root.querySelectorAll('.card');
            for (var i = 0; i < cards.length; i++) {
                if (items[i] && !cards[i].classList.contains('lumen-hero'))
                    renderFeatured(cards[i], items[i], i, items.length);
            }
        });
    }

    function renderFeatured(card, data, index, total) {
        var title = data.title || data.name;
        var action = app.Storage.get('language', 'ru') === 'ru' ? 'Открыть карточку' : 'Open details';
        card.classList.add('lumen-hero');
        card.setAttribute('aria-label', title + ' · ' + action + (total > 1 ? ' · ' + (index + 1) + '/' + total : ''));

        var image = document.createElement('img');
        if (index) image.loading = 'lazy';
        image.className = 'lumen-hero__art';
        image.alt = '';
        image.onerror = function () { image.remove(); };
        var raw = data.background_image;
        if (typeof data.backdrop_path === 'string' && /^\/[a-zA-Z0-9._-]+$/.test(data.backdrop_path) &&
            typeof app.Api.img === 'function') raw = app.Api.img(data.backdrop_path, 'w1280');
        if (typeof raw === 'string' && /^https?:\/\//i.test(raw)) {
            image.src = raw;
            card.appendChild(image);
        }

        var copy = document.createElement('div');
        copy.className = 'lumen-hero__copy';
        function line(tag, kind, value) {
            if (!value) return;
            var node = document.createElement(tag);
            node.className = 'lumen-hero__' + kind;
            node.textContent = value;
            copy.appendChild(node);
        }
        line('h1', 'title', title);
        var date = String(data.release_date || data.first_air_date || '');
        line('span', 'year', /^\d{4}/.test(date) ? date.slice(0, 4) : '');
        line('p', 'plot', data.overview);
        line('span', 'open', action);
        card.appendChild(copy);
        if (total > 1) {
            var paging = document.createElement('span');
            var current = document.createElement('span');
            paging.className = 'lumen-hero__paging';
            paging.setAttribute('aria-hidden', 'true');
            current.className = 'current';
            current.textContent = String(index + 1);
            paging.appendChild(current);
            paging.appendChild(document.createTextNode(' / ' + total));
            card.appendChild(paging);
        }
    }

    function init() {
        if (document.getElementById('lumen-ui-style')) return;
        var style = document.createElement('style');
        style.id = 'lumen-ui-style';
        style.textContent = css;
        document.head.appendChild(style);

        function apply() {
            document.body.classList.toggle('lumen-ui', themeEnabled());
        }

        addHomeBanner();

        app.SettingsApi.addComponent({
            component: 'lumen_ui', name: 'Lumen',
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>'
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: key, type: 'trigger', 'default': true},
            field: {name: 'Оформление Lumen', description: 'Оформление главной, каталога и карточек. При переключении главная обновится.'},
            onChange: function () {
                apply();
                var screens = app.Activity && typeof app.Activity.all === 'function' && app.Activity.all();
                if (Array.isArray(screens)) screens.forEach(function (screen) {
                    if (screen.component === 'main' && screen.activity &&
                        typeof screen.activity.refresh === 'function') screen.activity.refresh();
                });
            }
        });
        apply();
    }

    if (window.appready) init();
    else app.Listener.follow('app', function (event) {
        if (event.type === 'ready') init();
    });
})();
