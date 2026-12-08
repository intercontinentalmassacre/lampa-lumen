/* Lumen for Lampa v0.5.7 | Windows 11-inspired Mica, surfaces and focus. */
(function () {
    'use strict';
    var app = window.Lampa;
    if (!app || window.lumenLampa) return;
    window.lumenLampa = true;
    var key = 'lumen_ui_enabled', motionKey = 'lumen_hero_rotate', acrylicKey = 'lumen_acrylic', micaKey = 'lumen_mica';
    var stableActions = ['button--book', 'button--reaction', 'button--subscribe', 'button--options',
        'button--comments', 'button--discuss', 'view--comments', 'view--discuss', 'button--star']
        .map(function (name) { return 'body.lumen-ui .full-start-new__buttons .full-start__button.' + name +
            ',body.lumen-ui .full-start__buttons .full-start__button.' + name; }).join(',');
    var stableLabels = stableActions.split(',').map(function (selector) { return selector + '>span'; }).join(',');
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
        "body.lumen-ui .card__age{background:transparent;color:var(--lu-muted);opacity:1;font-variant-numeric:tabular-nums}",
        "body.lumen-ui .card__vote{background:var(--lu-base);color:var(--lu-ink)}",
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
        "body.lumen-ui .settings-param.focus,body.lumen-ui .selectbox-item.focus{outline:none}",
        "body.lumen-ui .settings-param.focus:before,body.lumen-ui .selectbox-item.focus:before{border-color:transparent}",
        "@media (max-width:720px){body.lumen-ui .full-start-new__title,body.lumen-ui .full-start__title{font-size:2.55em}body.lumen-ui .full-start-new__description{width:100%}body.lumen-ui .items-line__title{font-size:1.45em}body.lumen-ui .navigation-bar{padding-bottom:max(.65em,env(safe-area-inset-bottom))}}",
        "body:not(.lumen-ui) .items-line--type-lumen-hero{display:none}",
        "body.lumen-ui .items-line--type-lumen-hero{padding-bottom:1.75em}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll__content{padding:0 1.5em}",
        "body.lumen-ui .items-line--type-lumen-hero .mapping--line{display:flex;align-items:stretch;gap:1em}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal{scroll-snap-type:x mandatory;scroll-padding-inline:1.5em;clip-path:inset(0 1.5em)}",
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
        "@media(max-width:720px){body.lumen-ui .items-line--type-lumen-hero .scroll__content{padding:0 1em}body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal{scroll-padding-inline:1em;clip-path:inset(0 1em)}body.lumen-ui .lumen-hero__paging{right:.85em;bottom:.95em}body.lumen-ui .items-line--type-lumen-hero .card.lumen-hero{min-height:clamp(16rem,45vh,22rem)}body.lumen-ui .lumen-hero:before{background:linear-gradient(0deg,#0b110d 10%,rgba(11,17,13,.92) 42%,rgba(11,17,13,.04) 92%)}body.lumen-ui .lumen-hero__copy{padding:1em}body.lumen-ui .lumen-hero__plot{-webkit-line-clamp:2}}",
        "body.lumen-ui:not(.lumen-home) .head__action.lumen-shortcut,body:not(.lumen-ui) .head__action.lumen-shortcut{display:none}",
        "body.lumen-ui.lumen-home .head__action.lumen-shortcut{gap:.44em;width:auto;padding:0 .72em;white-space:nowrap}",
        "body.lumen-ui .head__action.lumen-shortcut span{font-size:.77em;font-weight:650}",
        "body.lumen-ui .head__action.lumen-shortcut svg{width:1.04em;height:1.04em;flex:none}",
        "@media(min-width:851px) and (max-width:1099px){body.lumen-ui.lumen-home .head__action.lumen-showoff-shortcut{width:2.4em;padding:0;justify-content:center}body.lumen-ui.lumen-home .head__action.lumen-showoff-shortcut span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}}",
        "body.lumen-ui .full-start-new__buttons .showoff--main{padding-inline:.76em;white-space:nowrap}",
        "body.lumen-ui .full-start-new__buttons .showoff--main span{display:inline}",
        "body.lumen-ui .full-start__button.showoff--resume-card:not(.focus):not(.hover) span{color:var(--lu-focus)}",
        "body.lumen-ui .full-start__button.showoff--resume-card span{font-variant-numeric:tabular-nums}",
        ".head__action .lumen-search-label{display:none}",
        "@media(min-width:851px){body.lumen-ui.lumen-home .head__action.open--search:not(.hide){order:-1;gap:.44em;width:auto;padding:0 .72em}body.lumen-ui.lumen-home .head__action.open--search svg{width:1.04em;height:1.04em;flex:none}body.lumen-ui.lumen-home .head__action .lumen-search-label{display:inline;font-size:.77em;font-weight:650;white-space:nowrap}}",
        "body.lumen-ui .head__action.lumen-shortcut[hidden]{display:none}",
        "@media(max-width:850px){body.lumen-ui.lumen-home .head__action.lumen-shortcut{display:none}}",
        "/* Mica-inspired foundation: stable, lightly tinted, no live backdrop filter. */",
        "body.lumen-ui.lumen-mica{--lu-base:#171d29;--lu-rail:#222b3b;--lu-panel:#283347;--lu-surface:#35435a;--lu-edge:#596981;--lu-ink:#f2f5fc;--lu-muted:#bac6da;--lu-stroke:rgba(222,234,255,.15);--lu-mica:linear-gradient(127deg,#2c3850,#222b3d 56%,#202e39);--lu-mica-canvas:radial-gradient(ellipse at 86% 0%,rgba(90,119,155,.24),transparent 58%),radial-gradient(ellipse at 16% 12%,rgba(113,108,170,.19),transparent 58%),linear-gradient(146deg,#232c3f,#171d29 78%);--lu-mica-layer:rgba(203,221,255,.075);--lu-mica-selected:rgba(203,221,255,.135);--lu-mica-control:rgba(217,230,255,.10);--lu-mica-control-hover:rgba(217,230,255,.16);background:var(--lu-mica-canvas)!important}",
        "body.lumen-ui.lumen-mica .background:after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--lu-mica-canvas);opacity:.90}",
        "body.lumen-ui.lumen-mica .head,body.lumen-ui.lumen-mica .wrap__left,body.lumen-ui.lumen-mica .navigation-bar__body,body.lumen-ui.lumen-mica .settings__content{background:var(--lu-mica);box-shadow:inset 0 1px var(--lu-stroke)}",
        "body.lumen-ui.lumen-mica.black--style .settings__content{background:var(--lu-mica)!important}",
        "body.lumen-ui.lumen-mica .wrap__left{box-shadow:inset -1px 0 var(--lu-stroke)}",
        "/* Acrylic-inspired transient surfaces use blur only when the engine supports it. */",
        "body.lumen-ui.lumen-acrylic{--lu-glass:rgba(36,47,55,.97);--lu-glass-detail:rgba(33,45,52,.94);--lu-glass-line:rgba(232,246,250,.16)}",
        "body.lumen-ui.lumen-acrylic .selectbox__content,body.lumen-ui.lumen-acrylic .modal__content,body.lumen-ui.lumen-acrylic .noty__body{background:linear-gradient(146deg,rgba(218,237,250,.09),transparent 56%),var(--lu-glass)!important;box-shadow:inset 0 0 0 1px var(--lu-glass-line),var(--lu-shade)}",
        "body.lumen-ui.lumen-acrylic .full-descr{background:linear-gradient(146deg,rgba(218,237,250,.1),transparent 62%),var(--lu-glass-detail);box-shadow:inset 0 0 0 1px var(--lu-glass-line)}",
        "body.lumen-ui.lumen-acrylic .items-line .full-person.selector:not(.focus){background:linear-gradient(146deg,rgba(218,237,250,.08),transparent 65%),var(--lu-glass-detail)}",
        "@supports ((backdrop-filter:blur(12px)) or (-webkit-backdrop-filter:blur(12px))){body.lumen-ui.lumen-acrylic{--lu-glass-detail:rgba(33,45,52,.81)}body.lumen-ui.lumen-acrylic .full-descr{-webkit-backdrop-filter:blur(12px) saturate(110%);backdrop-filter:blur(12px) saturate(110%)}}",
        "@supports ((backdrop-filter:blur(16px)) or (-webkit-backdrop-filter:blur(16px))){body.lumen-ui.lumen-acrylic{--lu-glass:rgba(33,44,52,.83)}body.lumen-ui.lumen-acrylic .selectbox__content,body.lumen-ui.lumen-acrylic .modal__content{-webkit-backdrop-filter:blur(16px) saturate(115%);backdrop-filter:blur(16px) saturate(115%)}}",
        "/* Shared controls: Fluent-like inset edge, Xbox-green primary and remote focus. */",
        "body.lumen-ui .full-start__button,body.lumen-ui .simple-button,body.lumen-ui .head__action,body.lumen-ui .showoff-tv-tool{border-radius:.55em;font-weight:625}",
        "body.lumen-ui.lumen-mica .full-start__button:not(.button--play):not(.view--online):not(.view--play):not(.focus):not(.hover),body.lumen-ui.lumen-mica .simple-button:not(.focus):not(.hover),body.lumen-ui.lumen-mica .head__action:not(.focus):not(.hover),body.lumen-ui.lumen-mica .showoff-tv-tool:not(.active):not(.focus):not(.hover){background:linear-gradient(180deg,rgba(234,246,249,.10),rgba(234,246,249,.055));box-shadow:inset 0 0 0 1px var(--lu-stroke),0 1px 3px rgba(0,0,0,.24);color:var(--lu-ink)}",
        "body.lumen-ui .menu__item.focus,body.lumen-ui .head__action.focus,body.lumen-ui .full-start__button.focus,body.lumen-ui .simple-button.focus,body.lumen-ui .showoff-tv-tool.focus{outline:.14em solid var(--lu-focus);outline-offset:.14em}",
        "body.lumen-ui .settings-param,body.lumen-ui .selectbox-item{border-radius:.52em}",
        "body.lumen-ui .settings-param__name,body.lumen-ui .selectbox-item__title{font-weight:620}",
        "/* Native search keyboard and source chooser share the same focus as Showoff. */",
        "body.lumen-ui .search__body{color:var(--lu-ink)}",
        "body.lumen-ui .search__input,body.lumen-ui .settings-input__input{border-bottom-color:var(--lu-edge)}",
        "body.lumen-ui .settings-input__content{background:var(--lu-rail);color:var(--lu-ink)}",
        "body.lumen-ui.lumen-acrylic .settings-input__content{background:linear-gradient(146deg,rgba(218,237,250,.09),transparent 56%),var(--lu-glass);box-shadow:inset 0 0 0 1px var(--lu-glass-line),var(--lu-shade)}",
        "body.lumen-ui .search-source.active:not(.focus){box-shadow:inset 0 0 0 1px var(--lu-edge)}",
        "body.lumen-ui .search-source.focus,body.lumen-ui .search-history-key.focus{outline:.14em solid var(--lu-focus);outline-offset:.1em}",
        "body.lumen-ui .search-source.focus .search-source__count{background:rgba(17,34,12,.13);color:var(--lu-onfocus)}",
        "body.lumen-ui .selectbox-item.selected:not(.nomark):after,body.lumen-ui .selectbox-item.picked:after,body.lumen-ui .selectbox-item--checked .selectbox-item__checkbox:after{border-color:var(--lu-focus)}",
        "/* A native episode shows its name before it receives focus. */",
        "body.lumen-ui .full-episode__img,body.lumen-ui .full-episode__img img,body.lumen-ui .full-episode__body{border-radius:var(--lu-radius)}",
        "body.lumen-ui .full-episode__img img{object-fit:cover}",
        "body.lumen-ui .full-episode--small:not(.full-episode--next):not(.full-episode--wath-all) .full-episode__body,body.lumen-ui .card-episode .full-episode__body{display:flex;padding:.7em .8em;justify-content:flex-end;color:var(--lu-ink);background:linear-gradient(0deg,rgba(13,20,24,.98),rgba(13,20,24,.86) 32%,rgba(13,20,24,.16) 81%,transparent)}",
        "body.lumen-ui .full-episode__name{font-size:1.04em;font-weight:650;line-height:1.25}",
        "body.lumen-ui .full-episode__num{margin:0 0 .28em;font-size:1.03em;font-weight:700;font-variant-numeric:tabular-nums}",
        "body.lumen-ui .full-episode__date{margin-top:.25em;font-size:.81em;color:var(--lu-muted)}",
        "body.lumen-ui .full-episode__viewed{background:var(--lu-rail);color:var(--lu-focus);padding:.26em;border-radius:.38em}",
        "body.lumen-ui .full-episode.focus:after,body.lumen-ui .card-episode.focus .full-episode:after{inset:-.13em;border:.17em solid var(--lu-focus);border-radius:.91em}",
        "body.lumen-ui .card-episode.focus{outline:none;box-shadow:none}",
        "/* Film detail uses Lampa's own media, description, actors and action elements. */",
        "body.lumen-ui .full-start__background{left:0;width:100%;height:clamp(23em,67vh,38em);top:-1em;object-fit:cover;object-position:68% 32%;-webkit-mask-image:radial-gradient(ellipse at 83% 30%,#000 8%,rgba(0,0,0,.85) 38%,transparent 72%);mask-image:radial-gradient(ellipse at 83% 30%,#000 8%,rgba(0,0,0,.85) 38%,transparent 72%)}",
        "body.lumen-ui .full-start__background.loaded:not(.dim){opacity:.53}",
        "body.lumen-ui .full-start-new{padding-bottom:2.55em}",
        "body.lumen-ui .full-start-new__body{align-items:center;gap:clamp(1.05em,3.8vw,3.25em);padding:.45em 0 0;background:none;box-shadow:none}",
        "body.lumen-ui .full-start-new__left{margin:0;width:clamp(7.7em,15vw,13em)}",
        "body.lumen-ui .full-start-new__poster{border-radius:.8em;box-shadow:0 .7em 1.65em rgba(0,0,0,.28)}",
        "body.lumen-ui .full-start-new__right{min-width:0;margin:0;padding:0;max-width:49em;text-shadow:0 1px .45em rgba(12,19,23,.78)}",
        ".full-start-new__head .lumen-release-date{display:none}",
        "body.lumen-ui .full-start-new__head .lumen-release-date{display:inline}",
        "body.lumen-ui .full-start-new__head .lumen-release-year,body.lumen-ui .full-descr__details .lumen-duplicate-info{display:none}",
        "body.lumen-ui .full-start-new__head{font-size:.96em;font-weight:570;margin:0 0 .45em}",
        "body.lumen-ui .full-start-new__title,body.lumen-ui .full-start-new__title.twolines{font-size:clamp(1.86em,4.7vw,4.55em);line-height:1.04;margin:0 0 .2em;text-wrap:balance}",
        "body.lumen-ui .full-start-new__tagline{font-size:1.1em;color:var(--lu-muted);margin:.55em 0 .75em;line-height:1.38}",
        "body.lumen-ui .full-start-new__rate-line{margin:0 0 .8em;flex-wrap:wrap;row-gap:.3em;padding-top:0;font-variant-numeric:tabular-nums}",
        "body.lumen-ui .full-start-new__details{margin:0 0 .72em;min-height:0;gap:.22em .55em;font-size:1em}",
        "body.lumen-ui .full-start-new__details>span{margin:0}",
        "body.lumen-ui .full-start-new__reactions{min-height:0;margin:0 0 .68em;color:var(--lu-muted)}",
        "body.lumen-ui .full-start-new__reactions>div{padding:.2em .5em .2em 0}",
        "body.lumen-ui .full-start-new__buttons{flex-wrap:wrap;overflow:visible;margin-top:.65em;gap:.4em;text-shadow:none}",
        "body.lumen-ui .full-start-new__buttons .full-start__button{margin:0;min-height:2.9em}",
        "body.lumen-ui .full-start-new__buttons .button--play:not(.hide){padding-inline:.94em}",
        stableActions + "{position:relative;width:3.05em;min-width:3.05em;max-width:3.05em;padding-inline:0;flex:none;justify-content:center}",
        stableLabels + "{display:block!important;position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;pointer-events:none}",
        "body.lumen-ui .full-start-new__buttons .button--play span{display:inline}",
        "body.lumen-ui .full-descr{margin:0 1.5em;padding:1.2em 1.4em;background:var(--lu-rail);border-radius:.8em;box-shadow:inset 0 0 0 1px rgba(227,243,247,.11)}",
        "body.lumen-ui .full-descr__left{min-width:0}",
        "body.lumen-ui .full-descr__tags,body.lumen-ui .full-descr__text>br:last-child,body.lumen-ui .full-descr__text>br:nth-last-child(2){display:none}",
        "body.lumen-ui .full-descr__details.lumen-details-empty{display:none}",
        "body.lumen-ui .full-descr__text{font-size:1.06em;line-height:1.58;font-weight:420;width:auto;max-width:70ch}",
        "body.lumen-ui .full-descr__details{margin:.65em 0 0;gap:.8em 1.25em}",
        "body.lumen-ui .full-descr__details>*,body.lumen-ui .full-descr__details .full-descr__info{margin:0}",
        "body.lumen-ui .full-descr__info-name{color:var(--lu-muted)}",
        "body.lumen-ui .items-line .full-person.selector{background:var(--lu-panel);color:var(--lu-ink);padding:.38em .9em .38em .4em;border-radius:.72em;box-shadow:inset 0 0 0 1px rgba(227,243,247,.13)}",
        "body.lumen-ui .items-line .full-person.selector.focus,body.lumen-ui .items-line .full-person.selector:focus-visible{background:var(--lu-surface);outline:.16em solid var(--lu-focus);outline-offset:-.16em}",
        "body.lumen-ui .items-line .full-person.selector .full-person__photo{width:3.85em;height:4.7em;margin-right:.65em;border-radius:.44em;background-color:var(--lu-surface)}",
        "body.lumen-ui .items-line .full-person.selector .full-person__photo>img{width:100%;height:100%;object-fit:cover}",
        "body.lumen-ui .items-line .full-person.selector .full-person__body{width:clamp(7.7em,14vw,12em);min-width:0}",
        "body.lumen-ui .items-line .full-person.selector .full-person__name{font-size:1em;font-weight:650;line-height:1.19;overflow-wrap:anywhere}",
        "body.lumen-ui .items-line .full-person.selector .full-person__role{color:var(--lu-muted);font-size:.83em;line-height:1.25;margin-top:.26em;overflow-wrap:anywhere}",
        "@media(max-width:580px){body.lumen-ui .full-start-new{padding-inline:1em;padding-bottom:2em}body.lumen-ui .full-descr{margin-inline:1em;padding:1em}body.lumen-ui .full-start-new__body{padding:.3em 0 0}body.lumen-ui .full-start-new__title,body.lumen-ui .full-start-new__title.twolines{font-size:clamp(1.95em,7vw,2.8em)}}",
        "@media(max-width:480px){body.lumen-ui .full-start-new__body{display:block;padding:0;overflow:visible}body.lumen-ui .full-start-new__left{width:auto}body.lumen-ui .full-start-new__poster{padding-bottom:0;height:clamp(12em,32vh,19em);border-radius:0;box-shadow:none;background:transparent;-webkit-mask-image:linear-gradient(180deg,#000 44%,rgba(0,0,0,.23) 74%,transparent);mask-image:linear-gradient(180deg,#000 44%,rgba(0,0,0,.23) 74%,transparent)}body.lumen-ui .full-start-new__img{object-position:center 31%;border-radius:0;background-color:transparent}body.lumen-ui .full-start-new__poster .card__type{top:1em;left:1em}body.lumen-ui .full-start-new__right{margin:-3em 0 0;padding:.65em .12em 0;overflow:visible;border-radius:0;background:none}body.lumen-ui .full-start-new__title,body.lumen-ui .full-start-new__title.twolines{-webkit-line-clamp:3;line-clamp:3}}",
        "/* Reduce visual density on TV/desktop without shrinking remote targets. */",
        "@media(min-width:851px){body.lumen-ui .items-line--type-lumen-hero{padding-bottom:1.28em}body.lumen-ui .items-line--type-lumen-hero .card.lumen-hero{min-height:clamp(14.5rem,36vh,24rem)}body.lumen-ui .lumen-hero__copy{padding:1.26em 1.65em 1.42em}body.lumen-ui .lumen-hero__title{font-size:clamp(1.8rem,3.8vw,3.95rem)}body.lumen-ui .lumen-hero__plot{-webkit-line-clamp:2}body.lumen-ui.lumen-home .items-line.lumen-home-shelf{padding-bottom:1.85em}body.lumen-ui.lumen-home .lumen-home-shelf .items-line__head{margin-bottom:1em}body.lumen-ui.lumen-home .lumen-home-shelf .items-line__title{font-size:1.44em}body.lumen-ui.lumen-home .lumen-home-shelf .mapping--line>.card{font-size:.875em}body.lumen-ui.lumen-home .lumen-home-shelf .card__title{font-size:1.09em}body.lumen-ui .full-start-new{padding-bottom:1.6em}body.lumen-ui .full-start-new__body{gap:clamp(1em,2.7vw,2.5em)}body.lumen-ui .full-start-new__left{width:clamp(6.7em,min(13.2vw,20.7vh),11.5em)}body.lumen-ui .full-start-new__title,body.lumen-ui .full-start-new__title.twolines{font-size:clamp(1.9em,min(4vw,6.8vh),3.7em)}body.lumen-ui .full-start-new__rate-line{margin-bottom:.55em}body.lumen-ui .full-start-new__details{margin-bottom:.5em}body.lumen-ui .full-start-new__reactions{margin-bottom:.45em}body.lumen-ui .full-start-new__buttons{margin-top:.5em}body.lumen-ui .full-descr{padding:.92em 1.2em}body.lumen-ui .full-descr__text{max-height:none;overflow:visible;-webkit-mask-image:none;mask-image:none;line-height:1.51}}",
        "/* Win11: persistent chrome is tonal; transient Acrylic remains independently switchable. */",
        "body.lumen-ui.lumen-mica .search,body.lumen-ui.lumen-mica .search-box{background:var(--lu-mica-canvas)}",
        "body.lumen-ui.lumen-mica .navigation-tabs{background:var(--lu-mica-layer);border:1px solid var(--lu-stroke)}",
        "body.lumen-ui.lumen-mica .head__action:not(.focus):not(.hover),body.lumen-ui.lumen-mica .head-backward__button:not(.focus):not(.hover){background:transparent;box-shadow:none}",
        "body.lumen-ui.lumen-mica .menu__item{position:relative;color:var(--lu-ink);border-radius:.5em}",
        "body.lumen-ui.lumen-mica .menu__item.active,body.lumen-ui.lumen-mica .menu__item.traverse,body.lumen-ui.lumen-mica .navigation-bar__item.active,body.lumen-ui.lumen-mica .navigation-tabs__button.active{background:var(--lu-mica-selected);color:var(--lu-ink)}",
        "body.lumen-ui.lumen-mica .menu__item.active:not(.traverse):after{content:'';position:absolute;inset-inline-start:.26em;top:50%;width:.15em;height:1.04em;border-radius:1em;background:var(--lu-focus);transform:translateY(-50%);pointer-events:none}",
        "body.lumen-ui.lumen-mica .menu__item:is(.focus,.hover,.traverse) .menu__ico>img{filter:none}",
        "body.lumen-ui.lumen-mica .menu__item:is(.focus,.hover,.traverse) .menu__ico :is(path,rect,circle)[fill]:not([fill=none]){fill:currentColor}",
        "body.lumen-ui.lumen-mica .menu__item.hover:not(.focus),body.lumen-ui.lumen-mica .head__action.hover:not(.focus),body.lumen-ui.lumen-mica .simple-button.hover:not(.focus){background:var(--lu-mica-control-hover);color:var(--lu-ink);outline:none}",
        "body.lumen-ui.lumen-mica .menu__item.focus,body.lumen-ui.lumen-mica .head__action.focus,body.lumen-ui.lumen-mica .navigation-bar__item.focus,body.lumen-ui.lumen-mica .navigation-tabs__button.focus,body.lumen-ui.lumen-mica .simple-button.focus,body.lumen-ui.lumen-mica .full-start__button.focus:not(.button--play):not(.view--online):not(.view--play),body.lumen-ui.lumen-mica .showoff-tv-tool.focus{background:var(--lu-mica-selected);color:var(--lu-ink);outline:.14em solid var(--lu-focus);outline-offset:-.14em;box-shadow:none}",
        "body.lumen-ui.lumen-mica .full-start__button.hover:not(.focus):not(.button--play):not(.view--online):not(.view--play),body.lumen-ui.lumen-mica .showoff-tv-tool.hover:not(.focus){background:var(--lu-mica-control-hover);color:var(--lu-ink);box-shadow:inset 0 0 0 1px var(--lu-stroke)}",
        "body.lumen-ui.lumen-mica .full-start__button.button--play.focus,body.lumen-ui.lumen-mica .full-start__button.view--online.focus,body.lumen-ui.lumen-mica .full-start__button.view--play.focus{outline:.14em solid var(--lu-focus);outline-offset:.14em;box-shadow:none}",
        "body.lumen-ui.lumen-mica .lumen-hero__open{background:var(--lu-ink);color:var(--lu-base)}",
        "body.lumen-ui.lumen-mica .items-line--type-lumen-hero .card.lumen-hero{background:var(--lu-rail);box-shadow:none}",
        "body.lumen-ui.lumen-mica .lumen-hero:before{background:linear-gradient(90deg,rgba(19,25,38,.99) 0%,rgba(19,25,38,.90) 33%,rgba(19,25,38,.13) 83%),linear-gradient(0deg,#171d29,transparent 58%)}",
        "body.lumen-ui.lumen-mica .lumen-hero__paging{background:rgba(23,29,41,.93)}",
        "body.lumen-ui.lumen-mica:not(.lumen-acrylic) .full-descr{background:var(--lu-mica-layer);box-shadow:inset 0 0 0 1px var(--lu-stroke)}",
        "body.lumen-ui.lumen-mica:not(.lumen-acrylic) .items-line .full-person.selector:not(.focus){background:var(--lu-mica-layer);box-shadow:none}",
        "body.lumen-ui.lumen-mica .settings-param:not(.focus),body.lumen-ui.lumen-mica .selectbox-item:not(.focus){color:var(--lu-ink)}",
        "body.lumen-ui.lumen-mica .settings-param.hover:not(.focus),body.lumen-ui.lumen-mica .selectbox-item.hover:not(.focus){background:var(--lu-mica-control-hover)}",
        "body.lumen-ui.lumen-mica .search-source.focus,body.lumen-ui.lumen-mica .search-history-key.focus,body.lumen-ui.lumen-mica .simple-keyboard .hg-button.focus{background:var(--lu-panel);color:var(--lu-ink);outline:.14em solid var(--lu-focus);outline-offset:-.14em;box-shadow:none}",
        "body.lumen-ui.lumen-mica .search-source.focus .search-source__count{background:var(--lu-mica-control);color:var(--lu-ink)}",
        "body.lumen-ui.lumen-mica .search__input:focus,body.lumen-ui.lumen-mica .settings-input__input:focus{border-bottom-color:var(--lu-focus)}",
        "body.lumen-ui.lumen-mica .scroll__body{scrollbar-color:#556682 transparent}",
        "body.lumen-ui.lumen-mica .player-panel__body{background:linear-gradient(0deg,#171d29 2%,rgba(23,29,41,.9) 54%,rgba(23,29,41,0))}",
        "@media(max-width:720px){body.lumen-ui.lumen-mica .lumen-hero:before{background:linear-gradient(0deg,#171d29 9%,rgba(23,29,41,.92) 44%,rgba(23,29,41,.10) 95%)}}",
        "@media(forced-colors:active){body.lumen-ui.lumen-mica .selector.focus,body.lumen-ui.lumen-mica .selector:focus-visible{outline:2px solid Highlight!important;outline-offset:-2px}}",
        "/* One transition on entry; controls keep their position and focus. */",
        "@keyframes lumen-scene-reveal{from{opacity:0}to{opacity:var(--lu-scene-opacity,.53)}}",
        "body.lumen-ui:not(.no--animation) .full-start__background.loaded{animation:lumen-scene-reveal .46s cubic-bezier(.19,.62,.27,1) backwards}",
        "body.lumen-ui .full-start__background.loaded.dim{--lu-scene-opacity:.2}",
        "@media(max-width:480px){body.lumen-ui .full-start-new__img{transform:none;transition:none}body.lumen-ui:not(.no--animation) .full-start-new__poster.loaded .full-start-new__img{--lu-scene-opacity:1;animation:lumen-scene-reveal .4s cubic-bezier(.19,.62,.27,1) backwards}}",
        "@media(prefers-reduced-motion:reduce){body.lumen-ui .full-start__background.loaded,body.lumen-ui .full-start-new__poster.loaded .full-start-new__img{animation:none!important;transition:none!important}}",
        "body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal .scroll__body:not(.notransition):not(.transition-reset){transition:transform .48s cubic-bezier(.16,1,.3,1)}",
        "@media(prefers-reduced-motion:reduce){body.lumen-ui .items-line--type-lumen-hero .scroll--horizontal .scroll__body{transition:none!important}}",
        "@media (prefers-reduced-motion:reduce){body.lumen-ui .card__view:after{transition:none}}"
    ].join('\n');

    function enabled(setting) {
        var value = app.Storage.get(setting, true);
        return value !== false && value !== 'false' && value !== '0' && value !== 0;
    }

    function themeEnabled() { return enabled(key); }

    function matchesRow(row, key, fallback) {
        if (!row || !row.title) return false;
        var translated = app.Lang && typeof app.Lang.translate === 'function' && app.Lang.translate(key);
        return (row.title === translated && translated !== key) || fallback.test(String(row.title).trim());
    }

    function watchingRow(row) {
        return row && (/^(tmdb|cub)_now_watch$/.test(row.row_name || '') ||
            matchesRow(row, 'title_now_watch', /^(сейчас смотрят|watching now)$/i));
    }

    function continueRow(row) {
        return row && (row.row_name === 'continue_watch' ||
            (!row.row_name && matchesRow(row, 'title_continue', /^(продолжить просмотр|continue watching)$/i)));
    }

    function featured(rows) {
        var now = rows.filter(watchingRow);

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

    function promoteContinue(rows) {
        for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            if (continueRow(row) && Array.isArray(row.results) && row.results.length)
                return i ? [row].concat(rows.slice(0, i), rows.slice(i + 1)) : rows;
        }
        return rows;
    }

    function onHome() {
        var current = app.Activity && typeof app.Activity.active === 'function' && app.Activity.active();
        return current && current.component === 'main' && !current.genres && !current.keywords;
    }

    function watchInput() {
        if (!document.addEventListener) return;
        function stop(event) {
            if (event.type === 'keydown' && !/^(Arrow|Enter|Escape|Backspace|Tab| |GoBack|Unidentified)/.test(event.key || '') &&
                [13, 27, 8, 9, 32, 37, 38, 39, 40, 10009, 461].indexOf(event.keyCode) < 0) return;
            if (!onHome()) return;
            var row = document.querySelector('.activity--active .items-line--type-lumen-hero');
            if (row && row.lumenStop) row.lumenStop();
        }
        ['keydown', 'pointerdown', 'touchstart', 'wheel'].forEach(function (name) {
            document.addEventListener(name, stop, {capture: true, passive: true});
        });
    }

    function rotate(root, cards, nativeLine) {
        if (root.lumenStop || cards.length < 2) return;
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
        var rail = root.querySelector('.scroll--horizontal');
        if (!rail) return;
        var timer, stopped = false, direction = 1;
        root.lumenStop = function () {
            stopped = true;
            window.clearTimeout(timer);
        };

        function schedule() { if (!stopped) timer = window.setTimeout(advance, 7000); }
        function advance() {
            if (stopped) return;
            if (!themeEnabled() || !enabled(motionKey) || (reduced && reduced.matches) ||
                document.hidden || document.body.classList.contains('no--animation') ||
                !onHome() || !root.closest('.activity--active')) return schedule();
            var bounds = rail.getBoundingClientRect();
            if (bounds.top < 0 || bounds.bottom > window.innerHeight + 1) return schedule();
            var ctl = app.Controller;
            var tv = app.Platform && typeof app.Platform.screen === 'function' && app.Platform.screen('tv');
            var active = ctl && typeof ctl.enabled === 'function' && ctl.enabled();
            if (tv && (!ctl || typeof ctl.own !== 'function' || !ctl.own(nativeLine))) return schedule();
            if (!tv && active && active.name && ['content', 'items_line'].indexOf(active.name) < 0) return schedule();
            var index = -1;
            for (var i = 0; i < cards.length; i++) {
                if (tv && cards[i].classList.contains('focus')) { index = i; break; }
            }
            if (!tv) {
                var deltas = Array.from(cards, function (card) { return Math.abs(card.offsetLeft - cards[0].offsetLeft - rail.scrollLeft); });
                index = deltas.indexOf(Math.min.apply(Math, deltas));
            }
            if (index < 0) return schedule();
            if (index === cards.length - 1) direction = -1;
            if (index === 0) direction = 1;
            var next = cards[index + direction];
            if (tv) {
                if (typeof ctl.collectionFocus === 'function') ctl.collectionFocus(next, rail);
            } else if (typeof rail.scrollTo === 'function') {
                rail.scrollTo({left: next.offsetLeft - cards[0].offsetLeft, behavior: 'smooth'});
            }
            schedule();
        }

        root.addEventListener('mouseenter', root.lumenStop);
        schedule();
    }

    function addQuickAccess() {
        if (!app.Head || typeof app.Head.addIcon !== 'function' || !app.Listener) return;
        function nativeItem(selector) {
            var menu = app.Menu && typeof app.Menu.render === 'function' && app.Menu.render();
            var node = menu && (menu.querySelector ? menu : menu[0]);
            return node && node.querySelector(selector);
        }
        function activate(entry) {
            if (entry && app.Utils && typeof app.Utils.trigger === 'function')
                app.Utils.trigger(entry, 'hover:enter');
        }
        function shortcut(label, icon, open) {
            var result = app.Head.addIcon('<svg aria-hidden="true"><use xlink:href="#sprite-' + icon + '"></use></svg>', open);
            var el = result && (result.appendChild ? result : result[0]);
            if (!el) return;
            el.classList.add('lumen-shortcut');
            el.setAttribute('role', 'button');
            el.setAttribute('aria-label', label);
            el.setAttribute('title', label);
            var text = document.createElement('span');
            text.textContent = label;
            el.appendChild(text);
            return el;
        }
        var ru = app.Storage.get('language', 'ru') === 'ru';
        function favorite() { return nativeItem('[data-action="favorite"]'); }
        function iptv() { return nativeItem('[data-action="iptv"]'); }
        function hasShowoff(name) {
            return app.Component && typeof app.Component.get === 'function' && app.Component.get(name);
        }
        var tv = shortcut(ru ? 'ТВ' : 'TV', 'tv', function () {
            if (hasShowoff('showoff_tv') && app.Activity && typeof app.Activity.push === 'function')
                app.Activity.push({component: 'showoff_tv', title: 'ТВ RUTUBE', url: ''});
            else activate(iptv());
        });
        var bookmarks = shortcut(ru ? 'Избранное' : 'Favorites', 'favorite', function () { activate(favorite()); });
        var video = shortcut('Showoff', 'play', function () {
            if (!hasShowoff('showoff') || !app.Input || typeof app.Input.edit !== 'function' ||
                !app.Activity || typeof app.Activity.push !== 'function') return;
            app.Input.edit({title: ru ? 'Найти в RUTUBE и VK Видео' : 'Find in RUTUBE and VK Video',
                value: '', free: true, nosave: true}, function (value) {
                var query = typeof value === 'string' ? value.replace(/[<>]/g, ' ').trim().slice(0, 120) : '';
                if (query) app.Activity.push({component: 'showoff', url: '', search: query, title: query, source: 'tmdb'});
            });
        });
        if (video) video.classList.add('lumen-showoff-shortcut');
        function refreshBar() {
            var home = !!onHome();
            document.body.classList.toggle('lumen-home', home);
            if (tv) tv.hidden = !(hasShowoff('showoff_tv') || iptv());
            if (video) video.hidden = !(hasShowoff('showoff') && app.Input && typeof app.Input.edit === 'function');
            if (bookmarks) bookmarks.hidden = !favorite();
            var search = document.querySelector('.head .open--search');
            if (search && !search.querySelector('.lumen-search-label')) {
                var label = document.createElement('span');
                label.className = 'lumen-search-label';
                label.textContent = ru ? 'Поиск' : 'Search';
                search.appendChild(label);
            }
        }
        app.Listener.follow('activity', function (event) {
            if (event.type === 'start') refreshBar();
        });
        app.Listener.follow('showoff', function (event) {
            if (!event || event.type !== 'ready') return;
            var hidden = [tv, video].filter(function (button) { return button && button.hidden; });
            refreshBar();
            var ctl = app.Controller;
            var active = ctl && typeof ctl.enabled === 'function' && ctl.enabled();
            if (active && active.name === 'head' && typeof ctl.collectionAppend === 'function') {
                // Add only newly visible controls without rebuilding or stealing header focus.
                hidden.forEach(function (button) {
                    if (!button.hidden && button.offsetParent !== null) ctl.collectionAppend(button);
                });
            }
        });
        refreshBar();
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
                    if (!themeEnabled() || !Array.isArray(rows)) return complete.call(this, rows);
                    var banner = featured(rows);
                    var ordered = promoteContinue(rows);
                    return complete.call(this, banner ? [banner].concat(ordered) : ordered);
                };
            }
            return main.apply(this, args);
        };

        // This is a regular Lampa card, not a second focus controller.
        app.Listener.follow('line', function (event) {
            if (!event.data || !event.params || !event.line || typeof event.line.render !== 'function') return;
            var hero = event.params.type === 'lumen-hero';
            if (!hero && (event.type !== 'create' || (!watchingRow(event.data) && !continueRow(event.data)))) return;
            var root = event.line.render(true);
            if (!root || !root.querySelectorAll) return;
            if (!hero) {
                root.classList.add('lumen-home-shelf');
                return;
            }
            if (event.type === 'destroy' && root.lumenStop) root.lumenStop();
            if (event.type !== 'create' && event.type !== 'visible') return;
            var items = event.data.results;
            var cards = root.querySelectorAll('.card');
            for (var i = 0; i < cards.length; i++) {
                if (items[i] && !cards[i].classList.contains('lumen-hero'))
                    renderFeatured(cards[i], items[i], i, items.length);
            }
            if (event.type === 'visible' && cards.length === items.length) rotate(root, cards, event.line);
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

    function consolidateFilmMeta() {
        if (!app.Listener || typeof app.Listener.follow !== 'function') return;
        app.Listener.follow('full', function (event) {
            var movie = event.data && event.data.movie;
            if (event.type !== 'complite' || !movie || !event.body) return;
            var root = event.body.querySelector ? event.body : event.body[0];
            if (!root || !root.querySelector) return;
            var firstDate = String(movie.release_date || movie.first_air_date || '');
            var head = root.querySelector('.full-start-new__head');
            if (!head || head.classList.contains('hide') || head.querySelector('.lumen-release-date')) return;

            var details = root.querySelector('.full-descr__details');
            if (!details) return;
            var year = head.firstElementChild;
            var topCountry = (head.textContent || '').replace(/^\s*\d{4}\s*,?\s*/, '');
            var countries = details.querySelector('.full--countries');
            var countryValue = countries && countries.querySelector('.full-descr__info-body');
            function countriesKey(str) {
                return str.split(/[|,]/).map(function (name) { return name.trim(); }).filter(Boolean).join('|');
            }
            if (countryValue && countriesKey(topCountry) &&
                countriesKey(topCountry) === countriesKey(countryValue.textContent))
                countries.classList.add('lumen-duplicate-info');

            if (!/^\d{4}-\d{2}-\d{2}$/.test(firstDate) || !year ||
                year.textContent.trim() !== firstDate.slice(0, 4)) return;
            var dateRow = details.querySelector('.full-descr__info:first-child');
            var dateValue = dateRow && dateRow.querySelector('.full-descr__info-body');
            var text = dateValue && dateValue.textContent.trim();
            if (!text || text === year.textContent.trim()) return;
            var date = document.createElement('span');
            date.className = 'lumen-release-date';
            date.textContent = text;
            head.insertBefore(date, year.nextSibling);
            year.classList.add('lumen-release-year');
            dateRow.classList.add('lumen-duplicate-info');
            if (!details.querySelector('.full-descr__info:not(.lumen-duplicate-info)'))
                details.classList.add('lumen-details-empty');
        });
    }

    function init() {
        if (document.getElementById('lumen-ui-style')) return;
        var style = document.createElement('style');
        style.id = 'lumen-ui-style';
        style.textContent = css;
        document.head.appendChild(style);

        function apply() {
            document.body.classList.toggle('lumen-ui', themeEnabled());
            document.body.classList.toggle('lumen-acrylic', themeEnabled() && enabled(acrylicKey));
            document.body.classList.toggle('lumen-mica', themeEnabled() && enabled(micaKey));
        }
        function refreshHome() {
            var screens = app.Activity && typeof app.Activity.all === 'function' && app.Activity.all();
            if (Array.isArray(screens)) screens.forEach(function (screen) {
                if (screen.component === 'main' && screen.activity &&
                    typeof screen.activity.refresh === 'function') screen.activity.refresh();
            });
        }

        addHomeBanner();
        consolidateFilmMeta();
        watchInput();
        addQuickAccess();

        app.SettingsApi.addComponent({
            component: 'lumen_ui', name: 'Lumen',
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>'
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: key, type: 'trigger', 'default': true},
            field: {name: 'Оформление Lumen', description: 'Оформление главной, каталога и карточек. При переключении главная обновится.'},
            onChange: function () { apply(); refreshHome(); }
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: motionKey, type: 'trigger', 'default': true},
            field: {name: 'Автосмена баннера', description: 'Менять фильм примерно раз в семь секунд, пока никто не листает.'},
            onChange: refreshHome
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: acrylicKey, type: 'trigger', 'default': true},
            field: {name: 'Панели Acrylic', description: 'Полупрозрачные окна, списки и панели карточки.'},
            onChange: apply
        });
        app.SettingsApi.addParam({
            component: 'lumen_ui',
            param: {name: micaKey, type: 'trigger', 'default': true},
            field: {name: 'Фон и панели Mica', description: 'Мягкий оттенок для фона, шапки и основных панелей.'},
            onChange: apply
        });
        apply();
    }

    if (window.appready) init();
    else app.Listener.follow('app', function (event) {
        if (event.type === 'ready') init();
    });
})();
