
    // ====================================================================== the helper window (the same look and buttons as the app's floating window)
    const FEATURES = [
        ['power', 'Helper ON / OFF'], ['engine', 'Engine: Stockfish 19 / Patricia 5.1'], ['mate', 'Fast Checkmate 100%'], ['draws', 'Avoid draws'],
        ['human', 'Human-Like'], ['hidedebug', 'Hide debug'], ['elo', 'Type your elo'], ['think', 'Think time'],
        ['side', 'My piece'], ['both', 'Both sides'], ['auto', 'Auto move'], ['fen', 'Copy FEN'], ['lichess', 'Open analysis'], ['howto', 'How to use']
    ];
    const HOW_TO = 'The window opens by itself when a chess board is on the page.\n\n' +
        '• It reads the board and who has to move from the page. On YOUR turn the blue boxes and the arrow show the move; after you play it waits for your opponent.\n' +
        '• Engine: Stockfish 19 (normal) or Patricia 5.1 (Aggressive: attacks and checks, but only when Stockfish rates the move safe).\n' +
        '• Human-Like: plays like a person of the elo you typed (empty = no elo) and keeps the accuracy of the whole game between 70 and 85 %. OFF = the real engine move.\n' +
        '• Type your elo: a weaker, human-like engine at that elo (without Human-Like it makes the slips only).\n' +
        '• My piece: Auto = the colour at the bottom of the board. Use White/Black if the page confuses it.\n' +
        '• Auto move: plays the suggested move on the board by itself (clicks the piece, then the square). OFF at the start; it asks before it turns on. Only on your own turn. With Human-Like on it waits a random, human time first.\n' +
        '• Copy FEN / Open analysis: copy the current position, or open it on the Lichess analysis board in a new tab.\n' +
        '• Alt+R collapses or expands this window.\n' +
        '• ⚙ hides or shows the buttons, long-press ⚙ to choose which buttons are shown.\n' +
        'Fair play: use it for analysis, puzzles, practice and games against the computer.';

    const AUTO_NOTICE = 'Auto move plays the suggested move on the board by itself (it clicks the piece and the square).\n\n' +
        'Use it only against the computer, for practice or for analysis. Help from an engine, or auto-play, in a game against a person breaks the rules of chess sites and can get the account closed.\n\nTurn Auto move on?';

    const panel = (() => {
        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;z-index:2147483600;left:0;top:0;';
        const root = host.attachShadow({mode: 'open'});
        ensureFont();
        root.innerHTML = '<style>' +
            ':host{all:initial}' +
            '.card{--bg:#101411;--s1:#1c201d;--s2:#262b27;--s3:#313632;--ink:#e0e4de;--mute:#c0c9c0;--line:#404941;--outline:#8a938a;--acc:#6ddc8d;--onacc:#00391b;--sec:#384b3c;--onsec:#d2e8d5;--err:#ffb4ab;' +
            'font:14px/1.5 "Rooksy Papyrus",Papyrus,"Inter","Segoe UI",Roboto,system-ui,sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:28px;width:min(340px,92vw);box-shadow:0 8px 28px rgba(0,0,0,.5);overflow:hidden}' +
            '.bar{display:flex;align-items:center;gap:2px;padding:10px 10px 10px 16px;background:var(--s1);cursor:grab;touch-action:none;user-select:none}' +
            '.bar:active{cursor:grabbing}' +
            '.logo{width:26px;height:26px;border-radius:8px;margin-right:10px;pointer-events:none}' +
            '@keyframes pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}.card{animation:pop .2s ease-out}' +
            '.bar b{flex:1;font-size:20px;font-weight:400;color:var(--acc);white-space:nowrap;letter-spacing:.2px}' +
            '.bar button{all:unset;cursor:pointer;width:40px;height:40px;text-align:center;line-height:40px;border-radius:50%;color:var(--mute);font-size:17px;transition:background .15s}' +
            '.bar button:hover,.bar button:focus-visible{background:rgba(224,228,222,.12)}' +
            '.bar #close:hover{background:rgba(255,180,171,.16);color:var(--err)}' +
            '.body{padding:12px 16px 16px;display:flex;flex-direction:column;gap:12px;max-height:min(70vh,560px);overflow:auto;scrollbar-width:thin;scrollbar-color:#3a4a3e transparent}' +
            '.status{white-space:pre-wrap;min-height:40px;font-size:14px;color:var(--ink);background:var(--s2);border-radius:16px;padding:12px 14px}' +
            '.status.go{background:#00391b;color:#8af9a6}.status.bad{background:#4a2c00;color:#ffddb4}' +
            '.move{font-size:24px;line-height:1.2;letter-spacing:1px;margin-bottom:4px;color:var(--acc)}.status.go .move{color:#8af9a6}' +
            '.dbg{white-space:pre-wrap;font-size:12px;line-height:1.45;color:var(--mute)}.warn{color:#ffddb4}' +
            '.toast{display:none;font-size:13px;color:var(--acc);text-align:center}' +
            '#feat{display:flex;flex-wrap:wrap;gap:8px}#feat>*{flex:1 1 100%}#feat>.row{flex:1 1 100%}' +
            '.row{display:flex;gap:8px;flex-wrap:wrap}.row>*{flex:1 1 120px;min-width:0}' +
            'button.b,input{all:unset;box-sizing:border-box;color:var(--mute);border:1px solid var(--outline);border-radius:8px;padding:6px 14px;min-height:36px;text-align:left;cursor:pointer;min-width:0;font-size:14px;line-height:1.25;transition:background .15s,border-color .15s,transform .05s}' +
            'button.b{position:relative;display:flex;align-items:center;gap:8px;background:transparent}' +
            'button.b:hover{background:rgba(224,228,222,.08)}button.b:active{transform:scale(.98)}' +
            'button.b:focus-visible,input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}' +
            'button.b.on{background:var(--sec);border-color:transparent;color:var(--onsec)}button.b.on:hover{background:#42563f}' +
            'button.b.on::before{content:"\\2713";font-size:15px;font-weight:700;line-height:1}' +
            'button.b.plain{border-radius:20px;min-height:40px;padding:8px 24px;justify-content:center;text-align:center;border-color:transparent;background:var(--sec);color:var(--onsec)}' +
            'button.b.plain:hover{background:#42563f}' +
            'input{cursor:text;background:var(--s1);color:var(--ink);border-radius:12px;padding:10px 14px;min-height:44px}input::placeholder{color:#8a938a}input:hover{border-color:#a5ada5}' +
            '.how{white-space:pre-wrap;font-size:13px;line-height:1.6;color:var(--ink);background:var(--s2);border-radius:16px;padding:14px 16px}' +
            '.pick{display:flex;flex-direction:column;gap:6px}' +
            '@media (prefers-reduced-motion:reduce){*{transition:none!important}}</style>' +
            '<div class="card"><div class="bar" id="drag"><img class="logo" alt="" src="data:image/png;base64,' + ICON_B64 + '"><b id="title">Rooksy</b><button id="gear" title="Tap: hide / show the buttons. Long-press: choose the buttons">⚙</button><button id="min" title="Collapse (Alt+R)">–</button><button id="close" title="Close">✕</button></div>' +
            '<div class="body" id="body"><div class="status" id="status">Looking for a chess board…</div><div class="toast" id="toast"></div><div class="dbg" id="dbg"></div><div id="feat"></div></div></div>';
        const $ = (id) => root.getElementById(id);
        const el = (tag, cls, text) => {
            const e = document.createElement(tag);
            if (cls) e.className = cls;
            if (text !== undefined) e.textContent = text;
            return e;
        };
        const api = {host, onChange() {}, onClose() {}, debugLines: [], engineInfo: () => '', getFen: () => ''};
        const copyText = async (text) => {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (e) { /* fall back to a hidden text box */ }
            try {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
                document.documentElement.appendChild(ta);
                ta.select();
                const ok = document.execCommand('copy');
                ta.remove();
                return ok;
            } catch (e) {
                return false;
            }
        };
        let toastTimer = 0;
        api.toast = (text) => {
            const t = $('toast');
            t.textContent = text;
            t.style.display = 'block';
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => { t.style.display = 'none'; }, 2200);
        };
        const shown = (k) => settings.shown[k] !== false;
        let howOpen = false, choosing = false, autoArmed = 0;

        const btn = (label, on, fn, plain) => {
            const b = el('button', 'b' + (on ? ' on' : '') + (plain ? ' plain' : ''), label);
            b.addEventListener('click', fn);
            return b;
        };
        const row = (...items) => {
            const r = el('div', 'row');
            for (const i of items) if (i) r.appendChild(i);
            return r.childNodes.length ? r : null;
        };
        const changed = () => {
            api.refresh();
            api.onChange();
        };

        function buildFeatures() {
            const f = $('feat');
            f.textContent = '';
            f.style.cssText = 'display:flex;flex-direction:column;gap:6px';
            if (choosing) {
                const p = el('div', 'pick');
                p.appendChild(el('div', 'dbg', 'Choose the buttons that are shown:'));
                for (const [k, name] of FEATURES) {
                    p.appendChild(btn(name + ': ' + (shown(k) ? 'SHOWN' : 'HIDDEN'), shown(k), () => {
                        const m = Object.assign({}, settings.shown);
                        m[k] = !shown(k);
                        save('shown', m);
                        buildFeatures();
                    }));
                }
                p.appendChild(btn('Done', false, () => {
                    choosing = false;
                    api.refresh();
                }, true));
                f.appendChild(p);
                return;
            }
            if (!settings.features) return;
            if (shown('power')) f.appendChild(btn('Helper: ' + (settings.enabled ? 'ON' : 'OFF'), settings.enabled, () => { save('enabled', !settings.enabled); changed(); }));
            if (shown('engine')) {
                f.appendChild(btn(settings.aggressive ? 'Engine: AGGRESSIVE - Patricia 5.1 (tap for NORMAL: Stockfish 19)' : 'Engine: NORMAL - Stockfish 19 (tap for AGGRESSIVE: Patricia 5.1)',
                    settings.aggressive, () => { save('aggressive', !settings.aggressive); changed(); }));
            }
            const r1 = row(shown('mate') && btn('Fast Checkmate 100%', settings.fastMate, () => { save('fastMate', !settings.fastMate); changed(); }),
                shown('draws') && btn('Avoid draws', settings.avoidDraws, () => { save('avoidDraws', !settings.avoidDraws); changed(); }));
            if (r1) f.appendChild(r1);
            const r2 = row(shown('human') && btn('Human-Like', settings.human, () => { save('human', !settings.human); changed(); }),
                shown('hidedebug') && btn('Hide debug', settings.hideDebug, () => { save('hideDebug', !settings.hideDebug); changed(); }));
            if (r2) f.appendChild(r2);
            if (shown('elo')) {
                const inp = el('input');
                inp.type = 'text';
                inp.inputMode = 'numeric';
                inp.placeholder = 'Type your elo (empty = off)';
                inp.value = settings.elo;
                const commit = () => {
                    const v = inp.value.replace(/[^0-9]/g, '').slice(0, 4);
                    if (v !== settings.elo) {
                        save('elo', v);
                        api.onChange();
                    }
                };
                inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { commit(); inp.blur(); } });
                inp.addEventListener('keyup', (e) => e.stopPropagation());
                inp.addEventListener('keypress', (e) => e.stopPropagation());
                inp.addEventListener('change', commit);
                inp.addEventListener('blur', commit);
                f.appendChild(inp);
            }
            const sideName = {auto: 'Auto', w: 'White', b: 'Black'};
            const r3 = row(shown('think') && btn('Think time: ' + THINK_NAMES[settings.think], false, () => { save('think', (settings.think + 1) % THINK_NAMES.length); changed(); }, true),
                shown('side') && btn('My piece: ' + sideName[settings.side], false, () => { save('side', settings.side === 'auto' ? 'w' : settings.side === 'w' ? 'b' : 'auto'); changed(); }, true));
            if (r3) f.appendChild(r3);
            if (shown('both')) f.appendChild(btn('Both sides: ' + (settings.both ? 'ON (show every turn)' : 'OFF (my turn only)'), settings.both, () => { save('both', !settings.both); changed(); }));
            if (shown('auto')) {
                f.appendChild(btn('Auto move: ' + (settings.automove ? 'ON (plays my moves)' : 'OFF'), settings.automove, () => {
                    if (settings.automove) {
                        save('automove', false);
                        changed();
                        return;
                    }
                    let yes = false, asked = false;
                    try {
                        yes = window.confirm(AUTO_NOTICE);
                        asked = true;
                    } catch (e) { /* this page does not allow dialogs */ }
                    if (!asked) {                                              // no dialogs: show the notice and ask for a second tap
                        if (autoArmed && Date.now() - autoArmed < 8000) {
                            yes = true;
                        } else {
                            autoArmed = Date.now();
                            api.setStatus(AUTO_NOTICE.replace('Turn Auto move on?', 'Tap "Auto move" again within 8 seconds to turn it on.'), null, true);
                            return;
                        }
                    }
                    autoArmed = 0;
                    if (!yes) return;
                    save('automove', true);
                    changed();
                }));
            }
            const r4 = row(shown('fen') && btn('Copy FEN', false, async () => {
                const fen = api.getFen();
                if (!fen) return api.toast('No position yet.');
                api.toast(await copyText(fen) ? 'FEN copied.' : 'Could not copy: the page blocks it.');
            }, true), shown('lichess') && btn('Open analysis', false, () => {
                const fen = api.getFen();
                if (!fen) return api.toast('No position yet.');
                try { window.open('https://lichess.org/analysis/' + encodeURI(fen.replace(/ /g, '_')), '_blank', 'noopener'); } catch (e) { api.toast('The page blocked the new tab.'); }
            }, true));
            if (r4) f.appendChild(r4);
            if (shown('howto')) {
                f.appendChild(btn('How to use', howOpen, () => { howOpen = !howOpen; buildFeatures(); }, true));
                if (howOpen) f.appendChild(el('div', 'how', HOW_TO));
            }
        }

        api.setStatus = (text, move, warn) => {
            const s = $('status');
            s.textContent = '';
            s.className = 'status' + (move ? ' go' : '') + (warn ? ' bad' : '');
            if (move) s.appendChild(el('div', 'move', move));
            s.appendChild(el('div', warn ? 'warn' : '', text || ''));
        };
        api.refresh = () => {
            $('body').style.display = settings.collapsed ? 'none' : 'flex';
            buildFeatures();
            const d = $('dbg');
            d.style.display = settings.hideDebug ? 'none' : 'block';
            d.textContent = api.debugLines.join('\n');
        };
        api.setDebug = (lines) => {
            api.debugLines = lines;
            const d = $('dbg');
            if (!settings.hideDebug) d.textContent = lines.join('\n');
        };

        function clampPos() {
            const w = window.innerWidth, h = window.innerHeight;
            const x = settings.x === null ? Math.max(0, w - 316) : settings.x;
            host.style.left = Math.max(0, Math.min(w - 60, x)) + 'px';
            host.style.top = Math.max(0, Math.min(h - 40, settings.y)) + 'px';
        }
        let drag = null;
        const bar = $('drag');
        bar.addEventListener('pointerdown', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            drag = {dx: e.clientX - host.offsetLeft, dy: e.clientY - host.offsetTop};
            bar.setPointerCapture(e.pointerId);
        });
        bar.addEventListener('pointermove', (e) => {
            if (!drag) return;
            host.style.left = e.clientX - drag.dx + 'px';
            host.style.top = e.clientY - drag.dy + 'px';
        });
        bar.addEventListener('pointerup', () => {
            if (!drag) return;
            drag = null;
            save('x', host.offsetLeft);
            save('y', host.offsetTop);
            clampPos();
        });
        $('min').addEventListener('click', () => { save('collapsed', !settings.collapsed); api.refresh(); });
        const onKey = (e) => {                                          // Alt+R: collapse / expand (not while typing in a field)
            if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.code !== 'KeyR') return;
            const t = e.target;
            if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
            e.preventDefault();
            save('collapsed', !settings.collapsed);
            api.refresh();
        };
        window.addEventListener('keydown', onKey, true);
        let pressTimer = 0, longPressed = false;
        const gear = $('gear');
        gear.addEventListener('pointerdown', () => {
            longPressed = false;
            pressTimer = setTimeout(() => { longPressed = true; choosing = true; if (settings.collapsed) save('collapsed', false); api.refresh(); }, 600);
        });
        const cancelPress = () => clearTimeout(pressTimer);
        gear.addEventListener('pointerup', cancelPress);
        gear.addEventListener('pointerleave', cancelPress);
        gear.addEventListener('click', () => {
            if (longPressed) return;
            choosing = false;
            save('features', !settings.features);
            api.refresh();
        });
        $('close').addEventListener('click', () => {
            let ok = true;
            try { ok = window.confirm('Close Rooksy on this page? (It comes back when you reload the page.)'); } catch (e) { /* no dialogs here */ }
            if (!ok) return;
            window.removeEventListener('keydown', onKey, true);
            window.removeEventListener('resize', clampPos);
            host.remove();
            api.onClose();
        });
        window.addEventListener('resize', clampPos);
        api.mount = () => {
            if (!host.isConnected) document.documentElement.appendChild(host);
            clampPos();
            api.refresh();
        };
        return api;
    })();

