/* Lumen for Lampa v0.1.1 | No dependencies or network requests. */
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
        "@media (prefers-reduced-motion:reduce){body.lumen-ui .card__view:after{transition:none}}"
    ].join('\n');

    function init() {
        if (document.getElementById('lumen-ui-style')) return;
        var style = document.createElement('style');
        style.id = 'lumen-ui-style';
        style.textContent = css;
        document.head.appendChild(style);

        function apply() {
            var value = app.Storage.get(key, true);
            document.body.classList.toggle('lumen-ui', value !== false && value !== 'false' && value !== '0' && value !== 0);
        }

        app.SettingsApi.addComponent({
            component: 'lumen_ui', name: 'Lumen',
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>'
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: key, type: 'trigger', 'default': true},
            field: {name: 'Оформление Lumen', description: 'Выключите, чтобы сразу вернуть исходный вид Lampa.'},
            onChange: apply
        });
        apply();
    }

    if (window.appready) init();
    else app.Listener.follow('app', function (event) {
        if (event.type === 'ready') init();
    });
})();
