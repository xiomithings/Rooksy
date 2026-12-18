// ==UserScript==
// @name         Rooksy - best move on any chess website (no AI)
// @namespace    https://github.com/xiomithings/Rooksy
// @version      2.2.0
// @description  Reads the board of the page (any chess website), finds the move with Stockfish 19 or Patricia 5.1 (Aggressive) in your browser and draws the boxes and the arrow on the board. Human-Like mode, elo, fast checkmate, optional Auto move. The helper window opens by itself.
// @author       Rooksy
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEzElEQVR42u1av0tjSxT+ZubeQIQYQ9YVGwNBVGL2rQHdV4gb97Xa+KOwUBTxD3jbuWCjCHZiKaiN2IiN/guWNvGBjY02Woa8JSomd+bOK3Tu5nqzvNU7MVm8BwaSm8OcyTfnfOfMmUsASLxhoXjjEgAQABAAEAAQABAAEAAQABAA8FbF0DEJIQSEEM9zKSWklL+k+1z9arovWvtbPwz58gBKKWzbRiaTwfr6OoQQoJRCCAHDMHB0dISNjQ0wxgAAQghMT09jYWEBlmU5zznnME0TOzs72Nvbc+nPzs5ibm4OnHMwxmDbNhhj+Pr1b5ye/uOsoS4AKNdsbW3F8PCw5/fLy0uXHgB0dXUhm81Wne/4+Nij39PTU3XuePydR7duHGBZFoQQjgeoHS2VSjAMA4bxw0y5VIYQApZlOc+Vfrlc9uqX3frKAzjnjUWCym0ppZBSgjGG+/t7cM5di729u3W5siI0xhhub289+nd3dy79SlsNA0A1bpBSIpvNYm1tzRXTg4ODkFKCUurRHxsbQ1tbm0t/aGjIo6/D9V0Z5aWDMSYByL++fJG2bUvOubRt2xk/k0qd5+orG9nPn11reOnQ4gFmKARCiCcvCyE8DE0p9ezmc/SllCCEwAyF6h8C6g9fXV05BGZZlmvBT11VSgkhxP9mlmr6tm3DMAyUy2VcX19XBf1VQwCApJRKAHJifEK+lkxMTLhs+xlaKkHGGIQQmJmZwdTUlMPqOkUIAUII9vf3sbu769hsmFLYb0VWL1va0qBKVc3NzVhaWoJhGN74JBWYS/UdII8fJKTzWe2LlA+8YFkWVldXUSwWtcS9Ng54ygeMMZnL5bTH/cnJiaSUaol77Wmw0jU551heXsbW1pbDD35jHwBWVlZc1aMuqdlxOB5/h+/f//Udq5RSRKNR5PP5mvBJTfsBk5OTiEQisG37IWcrg4/FjPSYrmAD+fDnb25ucHBwUFNSlbp5AIBMJBLa4j+ZTGrL+zXlgMpKrrunG7ZteyrD58Z/KBTChw8fcHFxofUAVLOmqFrkQP+AU8erM/5zB2MMlFL8+emT9hNgzQBQOXpgYEAbmP2Pc9Wi0KK6d18IAdM0kU6nHRb3C0AqlUI4HHbItKEBAIBEIoGOjg6H7f02Vtrb29HZ2VmTMNAKgNrtPz5+hGmazgHGj3DOQSlFX1+fb496FQ54IMB+Fx/okP7HORuaAxRJZTIZbe6q5lAeoJsIqc74t20b4XAYvb292gBQLp9KpRCNRrUToaETACklEokE2t6/h2VZ2naMc46WlhYkk0nkcjnn9qmhAFCMPTIyoq1h+VRGR0dxenraeB6gmh+xWAyxWAybm5u+UyDBj8OSmqupqQnxeByFQgGGYWi5HfJ9GtTVma2XbUPHAubn5zE+Pg7GGAzDqEnNrjyBCw7BBQ4PD7G9va0FBF+3Qt8Wv8l6yeLiou/boReHgEL+7OwM3d3dzv39a4h6/+D8/BzpdNqXF/gmwWpX2rUW0zQBAKVSqf5ZoFAoIJ/PO+8GvIaoK7JCoVD/LBCJRH7B9SvMEPLQ7PfG1OPzyiX9fHmEEHDOUSwWG7cp+juI7xCoVcp7bgcq8IBG6gcEAAQABAAEAAQABAAEAAQABAAEADS+/AcvG8DCDOg8lwAAAABJRU5ErkJggg==
// @license      GPL-3.0-or-later
// @match        *://*/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      cdn.jsdelivr.net
// @connect      unpkg.com
// @connect      raw.githubusercontent.com
// @connect      github.com
// @connect      lichess.org
// @downloadURL  https://raw.githubusercontent.com/xiomithings/Rooksy/main/userscript/rooksy.user.js
// @updateURL    https://raw.githubusercontent.com/xiomithings/Rooksy/main/userscript/rooksy.user.js
// ==/UserScript==

/*
 * Rooksy for websites.
 *
 *  - It reads the pieces from the page itself (the web page's own board), so nothing is screenshotted and no AI is used. It works
 *    on chess.com and lichess.org and on other chess websites whose board is made of HTML/SVG pieces (not a canvas picture).
 *  - Stockfish 19 (lite, WebAssembly, one thread, the build Chess.com sponsors) and Patricia 5.1 (built for the browser from
 *    this project's repository) run IN YOUR BROWSER. They are downloaded once and kept in the browser.
 *  - On YOUR turn the blue boxes and the arrow show the move. After you play it, the helper waits for your opponent.
 *  - It never moves a piece for you and sends nothing about you anywhere. On a page without a chess board it does nothing.
 *
 * Fair play: use it for analysis, puzzles, practice and games against the computer. The big chess sites forbid engine help in
 * games against other people.  Stockfish.js is GPL-3.0 (c) the Stockfish developers and Chess.com, LLC; Patricia is MIT (c) Adam Kulju.
 */
(function () {
    'use strict';

    // ====================================================================== pure logic (also tested with Node)
    // Board = array of 64 characters, index 0 = a8 ... 63 = h1 (row 0 = rank 8). Upper case = White, lower case = Black, '.' = empty.
    const FILES = 'abcdefgh';
    const START_BOARD = 'rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR'.split('');
    const PIECE_NAMES = {p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King'};

    const idx = (file, rank) => (7 - rank) * 8 + file;                 // file 0..7 (a..h), rank 0..7 (1..8)
    const fileOf = (i) => i % 8;
    const rankOf = (i) => 7 - Math.floor(i / 8);
    const sqName = (i) => FILES[fileOf(i)] + (rankOf(i) + 1);
    const sqFromName = (s) => idx(FILES.indexOf(s[0]), Number(s[1]) - 1);
    const colorOf = (ch) => (ch === '.' ? null : (ch === ch.toUpperCase() ? 'w' : 'b'));
    const other = (c) => (c === 'w' ? 'b' : 'w');
    const sameBoard = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => v === b[i]);

    /** Is the king of this colour attacked? (used to find out whose turn it is, and to refuse impossible boards) */
    function kingAttacked(board, color) {
        const king = color === 'w' ? 'K' : 'k';
        const k = board.indexOf(king);
        if (k < 0) return false;
        const kf = fileOf(k), kr = rankOf(k);
        const enemy = (ch, set) => ch !== '.' && colorOf(ch) !== color && set.indexOf(ch.toLowerCase()) >= 0;
        // pawns: a White king is attacked by Black pawns above it (rank + 1), a Black king by White pawns below it
        const pr = color === 'w' ? kr + 1 : kr - 1;
        for (const df of [-1, 1]) {
            const f = kf + df;
            if (f >= 0 && f < 8 && pr >= 0 && pr < 8 && enemy(board[idx(f, pr)], 'p')) return true;
        }
        for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) {
            const f = kf + df, r = kr + dr;
            if (f >= 0 && f < 8 && r >= 0 && r < 8 && enemy(board[idx(f, r)], 'n')) return true;
        }
        for (let df = -1; df <= 1; df++) {
            for (let dr = -1; dr <= 1; dr++) {
                if (!df && !dr) continue;
                const f = kf + df, r = kr + dr;
                if (f >= 0 && f < 8 && r >= 0 && r < 8 && enemy(board[idx(f, r)], 'k')) return true;
            }
        }
        const rays = [[1, 0, 'rq'], [-1, 0, 'rq'], [0, 1, 'rq'], [0, -1, 'rq'], [1, 1, 'bq'], [1, -1, 'bq'], [-1, 1, 'bq'], [-1, -1, 'bq']];
        for (const [df, dr, set] of rays) {
            let f = kf + df, r = kr + dr;
            while (f >= 0 && f < 8 && r >= 0 && r < 8) {
                const ch = board[idx(f, r)];
                if (ch !== '.') {
                    if (enemy(ch, set)) return true;
                    break;
                }
                f += df;
                r += dr;
            }
        }
        return false;
    }

    /** The colour of the pieces that ARRIVED on a square between two boards (= the side that just moved), or null when unclear. */
    function moverOf(prev, cur) {
        let w = false, b = false;
        for (let i = 0; i < 64; i++) {
            if (cur[i] !== '.' && cur[i] !== prev[i]) {
                if (colorOf(cur[i]) === 'w') w = true;
                else b = true;
            }
        }
        return w === b ? null : (w ? 'w' : 'b');
    }

    /** The colour that just moved according to the highlighted last-move squares (exactly one of them holds a piece), or null. */
    function moverFromLast(board, last) {
        if (!last || last.length !== 2) return null;
        const occupied = last.filter((i) => board[i] !== '.');
        return occupied.length === 1 ? colorOf(board[occupied[0]]) : null;
    }

    function boardIsSane(board) {
        let wk = 0, bk = 0, n = 0;
        for (const ch of board) {
            if (ch === 'K') wk++;
            else if (ch === 'k') bk++;
            if (ch !== '.') n++;
        }
        if (wk !== 1 || bk !== 1 || n > 32) return false;
        for (let f = 0; f < 8; f++) {
            for (const r of [0, 7]) {
                const ch = board[idx(f, r)];
                if (ch === 'P' || ch === 'p') return false;
            }
        }
        return true;
    }

    /**
     * Follows the game from board to board: whose turn it is, which castlings are still possible, the en passant square.
     * (a page shows pieces only, so this is worked out from what was seen.)
     */
    class PositionTracker {
        constructor() {
            this.reset();
        }

        reset() {
            this.prev = null;
            this.turn = null;
            this.turnGuessed = false;
            this.lost = {K: false, Q: false, k: false, q: false};
            this.ep = '-';
        }

        /**
         * @param board  the 64 characters
         * @param last   indexes of the squares the page highlights as the last move (may be empty)
         * @param bottom the colour at the bottom of the screen ('w' or 'b')
         * @returns {fen, turn, turnGuessed} or null when the board is impossible
         */
        observe(board, last, bottom) {
            if (!boardIsSane(board)) return null;
            const atStart = sameBoard(board, START_BOARD);
            if (atStart) {
                this.reset();
                this.turn = 'w';
            } else if (this.prev && !sameBoard(this.prev, board)) {
                let changed = 0, before = 0, after = 0;
                for (let i = 0; i < 64; i++) {
                    if (this.prev[i] !== board[i]) changed++;
                    if (this.prev[i] !== '.') before++;
                    if (board[i] !== '.') after++;
                }
                if (changed > 4 || after > before) {            // a jump in the move list, a take-back or another game: forget the old castling memory
                    this.lost = {K: false, Q: false, k: false, q: false};
                    this.ep = '-';
                }
                const mover = moverOf(this.prev, board);
                this.turn = mover ? other(mover) : null;
                this.turnGuessed = false;
            }
            // the page's own "last move" squares are the best clue: the piece that stands on one of them has just moved
            const hint = moverFromLast(board, last);
            if (hint) {
                this.turn = other(hint);
                this.turnGuessed = false;
            }
            if (!this.turn) {
                this.turn = bottom || 'w';                      // no clue at all: assume it is the turn of the side at the bottom
                this.turnGuessed = true;
            }
            if (kingAttacked(board, other(this.turn))) {        // the side that is NOT to move cannot be in check: the turn was wrong
                if (kingAttacked(board, this.turn)) return null;
                this.turn = other(this.turn);
                this.turnGuessed = true;
            }
            // castling rights: gone for good as soon as a king or a rook was seen away from its home square
            const need = {K: [60, 'K', 63, 'R'], Q: [60, 'K', 56, 'R'], k: [4, 'k', 7, 'r'], q: [4, 'k', 0, 'r']};
            let rights = '';
            for (const key of ['K', 'Q', 'k', 'q']) {
                const [ki, kc, ri, rc] = need[key];
                if (board[ki] !== kc || board[ri] !== rc) this.lost[key] = true;
                if (!this.lost[key]) rights += key;
            }
            // en passant: the last move was a pawn that went two squares
            this.ep = '-';
            if (last && last.length === 2) {
                for (const [a, b] of [[last[0], last[1]], [last[1], last[0]]]) {
                    const pc = board[b];
                    if ((pc === 'P' || pc === 'p') && fileOf(a) === fileOf(b) && Math.abs(rankOf(a) - rankOf(b)) === 2 && board[a] === '.') {
                        const mid = idx(fileOf(a), (rankOf(a) + rankOf(b)) / 2);
                        if ((pc === 'P') === (this.turn === 'b')) this.ep = sqName(mid);
                    }
                }
            }
            this.prev = board.slice();
            return {fen: boardToFen(board, this.turn, rights, this.ep), turn: this.turn, turnGuessed: this.turnGuessed};
        }
    }

    function boardToFen(board, turn, rights, ep) {
        const rows = [];
        for (let r = 0; r < 8; r++) {
            let s = '', empty = 0;
            for (let f = 0; f < 8; f++) {
                const ch = board[r * 8 + f];
                if (ch === '.') {
                    empty++;
                } else {
                    if (empty) s += empty;
                    empty = 0;
                    s += ch;
                }
            }
            if (empty) s += empty;
            rows.push(s);
        }
        return rows.join('/') + ' ' + turn + ' ' + (rights || '-') + ' ' + (ep || '-') + ' 0 1';
    }

    /** "e2e4" / "e7e8q" -> {from, to, promo} */
    function parseUci(m) {
        if (!m || m.length < 4 || m === '(none)' || m === '0000') return null;
        return {from: sqFromName(m.slice(0, 2)), to: sqFromName(m.slice(2, 4)), promo: m[4] || ''};
    }

    function describeMove(board, mv) {
        const pc = board[mv.from];
        const name = PIECE_NAMES[(pc || 'p').toLowerCase()] || 'Piece';
        const take = board[mv.to] !== '.' ? ' takes' : ' to';
        return 'Move the ' + name + ' ' + sqName(mv.from) + take + ' ' + sqName(mv.to) + (mv.promo ? ' (becomes ' + (PIECE_NAMES[mv.promo] || mv.promo) + ')' : '');
    }

    function evalText(cp, mate, turn) {
        if (mate !== null && mate !== undefined) {
            const m = Math.abs(mate);
            return (mate > 0 ? 'Checkmate in ' : 'You get mated in ') + m + (m === 1 ? ' move' : ' moves');
        }
        if (cp === null || cp === undefined) return '';
        const v = cp / 100;
        return 'Eval ' + (v >= 0 ? '+' : '') + v.toFixed(2) + ' for the side to move';
    }

    /** Parses one UCI "info" line: {cp, mate, pv[]} or null */
    function parseInfo(line) {
        if (line.indexOf('info ') !== 0 || line.indexOf(' score ') < 0) return null;
        const t = line.split(/\s+/);
        const out = {cp: null, mate: null, pv: [], multipv: 1};
        for (let i = 0; i < t.length; i++) {
            if (t[i] === 'multipv') out.multipv = Number(t[i + 1]);
            else if (t[i] === 'cp') out.cp = Number(t[i + 1]);
            else if (t[i] === 'mate') out.mate = Number(t[i + 1]);
            else if (t[i] === 'pv') {
                out.pv = t.slice(i + 1);
                break;
            }
        }
        return out;
    }

    /** A move on a board: returns the new board (castling and en passant are handled). Used to rate moves, never to play them. */
    function applyUci(board, uci) {
        const mv = parseUci(uci);
        if (!mv) return board.slice();
        const b = board.slice();
        const pc = b[mv.from];
        const isPawn = pc === 'P' || pc === 'p', isKing = pc === 'K' || pc === 'k';
        if (isPawn && fileOf(mv.from) !== fileOf(mv.to) && b[mv.to] === '.') b[idx(fileOf(mv.to), rankOf(mv.from))] = '.';      // en passant
        if (isKing && Math.abs(fileOf(mv.to) - fileOf(mv.from)) === 2) {                                                         // castling: the rook jumps too
            const rank = rankOf(mv.from), kingSide = fileOf(mv.to) > fileOf(mv.from);
            b[idx(kingSide ? 5 : 3, rank)] = b[idx(kingSide ? 7 : 0, rank)];
            b[idx(kingSide ? 7 : 0, rank)] = '.';
        }
        b[mv.to] = mv.promo ? (colorOf(pc) === 'w' ? mv.promo.toUpperCase() : mv.promo.toLowerCase()) : pc;
        b[mv.from] = '.';
        return b;
    }

    /** How "natural" a move looks to a person: captures, castling, promotions and checks are a little more likely (see HumanLike). */
    function naturalness(board, uci) {
        let p = 1.0;
        try {
            const mv = parseUci(uci);
            if (!mv) return p;
            const pc = board[mv.from];
            const isPawn = pc === 'P' || pc === 'p';
            if (board[mv.to] !== '.' || (isPawn && fileOf(mv.from) !== fileOf(mv.to))) p *= 1.35;
            if ((pc === 'K' || pc === 'k') && Math.abs(fileOf(mv.to) - fileOf(mv.from)) === 2) p *= 1.2;
            if (mv.promo) p *= 1.3;
            if (kingAttacked(applyUci(board, uci), other(colorOf(pc)))) p *= 1.25;
        } catch (e) { /* a damaged move: no preference */ }
        return p;
    }


    // ====================================================================== Human-Like and "Type your elo" (a port of the app's HumanLike / Strength)
    const Rng = {
        gauss(rnd) {
            let u = 0, v = 0;
            while (u === 0) u = rnd();
            while (v === 0) v = rnd();
            return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        }
    };
    const MATE_SCORE = 30000;
    const ACC = {TARGET: 77.5, LOW: 70, HIGH: 85, DEFAULT_ELO: 1500, ELO_MIN: 100, ELO_MAX: 3000, ELO_FULL: 2700};

    /** The score of an engine line in centipawns from the mover's view; a mate counts as +-(30000 - moves). */
    function lineScore(l) {
        if (l.mate !== null && l.mate !== undefined) return l.mate > 0 ? MATE_SCORE - l.mate : -MATE_SCORE + Math.abs(l.mate);
        return l.cp === null || l.cp === undefined ? 0 : l.cp;
    }

    /** Lichess win chance (0..100) of a score in centipawns. */
    function winPct(cp) {
        const c = Math.max(-1500, Math.min(1500, cp));
        return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
    }

    /** Lichess accuracy (0..100) of a move that lost this many points of win chance. */
    function moveAccuracy(winLoss) {
        const a = 103.1668 * Math.exp(-0.04354 * Math.max(0, winLoss)) - 3.1669;
        return Math.max(0, Math.min(100, a));
    }

    function clampElo(e) {
        return Math.max(ACC.ELO_MIN, Math.min(ACC.ELO_MAX, e));
    }

    /** The noise (centipawns) the typed elo adds to every move's score. */
    function sigmaOf(elo) {
        if (elo >= ACC.ELO_FULL) return 0;
        return 12 + 380 * Math.exp(-(elo - 400) / 520.0);
    }

    function randomChance(elo) {
        if (elo >= 1000) return 0;
        return Math.max(0, (1000 - elo) / 600.0 * 0.30);
    }

    function lossCap(elo) {
        if (elo <= 600) return 75;
        if (elo >= 2600) return 24;
        const t = [[600, 75], [1000, 62], [1400, 48], [1800, 38], [2200, 30], [2600, 24]];
        for (let i = 1; i < t.length; i++) {
            if (elo <= t[i][0]) {
                const f = (elo - t[i - 1][0]) / (t[i][0] - t[i - 1][0]);
                return t[i - 1][1] + f * (t[i][1] - t[i - 1][1]);
            }
        }
        return 24;
    }

    function blurOf(elo) {
        return Math.max(0.5, sigmaOf(Math.min(elo, ACC.ELO_FULL)) / 22.0);
    }

    /** Remembers the accuracy of the moves chosen so far in this game. */
    class Meter {
        constructor() {
            this.reset();
        }

        reset() {
            this.sum = 0;
            this.n = 0;
        }

        add(a) {
            this.sum += a;
            this.n++;
        }

        mean() {
            return this.n === 0 ? ACC.TARGET : this.sum / this.n;
        }
    }

    /**
     * "Type your elo" alone (Human-Like OFF): a noisy pick, the lower the elo the bigger the noise.
     * @param cands [{move, cp, mate}] best first
     * @returns index into cands
     */
    function strengthPick(cands, elo, rnd) {
        const n = cands.length;
        if (n <= 1 || elo >= ACC.ELO_FULL) return 0;
        const sc = cands.map(lineScore);
        if (sc[0] >= MATE_SCORE - 1) return 0;                          // a mate in one is always played
        const rc = randomChance(elo);
        if (rc > 0 && rnd() < rc) {
            const i = Math.floor(rnd() * n);
            if (sc[i] > -MATE_SCORE + 200) return i;
        }
        const sg = sigmaOf(elo), cap = elo < 1600 ? 1500 : 3000;
        let best = 0, bestV = -1e18;
        for (let i = 0; i < n; i++) {
            const s = Math.max(-cap, Math.min(cap, sc[i]));
            const v = s + Rng.gauss(rnd) * sg;
            if (v > bestV) {
                bestV = v;
                best = i;
            }
        }
        return best;
    }

    function expectedAcc(ok, seen, prior, acc, t) {
        let s = 0, a = 0;
        for (let i = 0; i < ok.length; i++) {
            if (!ok[i]) continue;
            const w = prior[i] * Math.exp(-seen[i] / t);
            s += w;
            a += w * acc[i];
        }
        return s <= 0 ? 100 : a / s;
    }

    /**
     * Human-Like: picks a move that a person of this elo could play, and keeps the accuracy of the whole game between 70 and 85 %.
     * @param board  the 64-character board (to know captures and checks)
     * @param cands  [{move, cp, mate}] best first (the engine's MultiPV lines)
     * @param elo    the typed elo (0 = none typed: the default profile is used)
     * @param meter  accuracy of this game so far (read only here)
     * @param boost  optional function(move) -> factor that makes a move more likely (Aggressive uses it)
     * @returns {index, accuracy}
     */
    function humanPick(board, cands, elo, meter, rnd, boost) {
        const n = cands.length;
        if (n <= 1) return {index: 0, accuracy: 100};
        const e = elo <= 0 ? ACC.DEFAULT_ELO : clampElo(elo);
        const sc = cands.map(lineScore);
        if (sc[0] >= MATE_SCORE - 1) return {index: 0, accuracy: 100};
        const best = winPct(sc[0]);
        const loss = [], acc = [], seen = [], prior = [], ok = [];
        let cap = lossCap(e);
        const bl = blurOf(e);
        const over = meter.n >= 3 ? meter.mean() - ACC.TARGET : 0;
        if (over > 6) cap = Math.min(85, cap * (1 + over / 20));          // far above the band (a won game): even a strong player has to let some of it go
        let okCount = 0;
        for (let i = 0; i < n; i++) {
            loss[i] = Math.max(0, best - winPct(sc[i]));
            acc[i] = moveAccuracy(loss[i]);
            ok[i] = i === 0 || (loss[i] <= cap && sc[i] > -MATE_SCORE + 200);
            if (ok[i]) okCount++;
            seen[i] = Math.max(0, loss[i] + (i === 0 ? 0 : Rng.gauss(rnd) * bl));
            prior[i] = naturalness(board, cands[i].move) * (boost ? boost(cands[i].move) : 1);
        }
        if (okCount < 2) return {index: 0, accuracy: acc[0]};
        const gain = Math.min(8.0, 0.15 * meter.n);
        let steer = ACC.TARGET + gain * (ACC.TARGET - meter.mean());          // behind the target: play more accurately
        steer = Math.max(52, Math.min(99.5, steer));
        let lo = Math.log(0.25), hi = Math.log(600), t;
        const hiE = expectedAcc(ok, seen, prior, acc, Math.exp(lo));
        const loE = expectedAcc(ok, seen, prior, acc, Math.exp(hi));
        if (steer >= hiE) t = Math.exp(lo);
        else if (steer <= loE) t = Math.exp(hi);
        else {
            for (let k = 0; k < 40; k++) {
                const mid = (lo + hi) / 2;
                if (expectedAcc(ok, seen, prior, acc, Math.exp(mid)) > steer) lo = mid;
                else hi = mid;
            }
            t = Math.exp((lo + hi) / 2);
        }
        let total = 0;
        const w = [];
        for (let i = 0; i < n; i++) {
            w[i] = ok[i] ? prior[i] * Math.exp(-seen[i] / t) : 0;
            total += w[i];
        }
        let pick = 0;
        if (total > 0) {
            let x = rnd() * total;
            for (let i = 0; i < n; i++) {
                x -= w[i];
                if (x <= 0 && w[i] > 0) {
                    pick = i;
                    break;
                }
            }
        }
        return {index: pick, accuracy: acc[pick]};
    }


    // ====================================================================== reading the board from the page
    function visible(rect) {
        return rect.width >= 120 && rect.height >= 120 && rect.bottom > 0 && rect.right > 0;
    }

    function readChessCom() {
        const el = document.querySelector('wc-chess-board, chess-board');
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        if (!visible(rect)) return null;
        const board = new Array(64).fill('.');
        let count = 0;
        for (const p of el.querySelectorAll('.piece')) {
            let code = null, sq = null;
            for (const c of p.classList) {
                if (/^[wb][pnbrqk]$/.test(c)) code = c;
                else {
                    const m = /^square-([1-8])([1-8])$/.exec(c);
                    if (m) sq = [Number(m[1]) - 1, Number(m[2]) - 1];
                }
            }
            if (!code || !sq) continue;
            board[idx(sq[0], sq[1])] = code[0] === 'w' ? code[1].toUpperCase() : code[1];
            count++;
        }
        if (count < 2) return null;
        const last = [];
        for (const h of el.querySelectorAll('.highlight')) {
            for (const c of h.classList) {
                const m = /^square-([1-8])([1-8])$/.exec(c);
                if (m) last.push(idx(Number(m[1]) - 1, Number(m[2]) - 1));
            }
        }
        const flipped = el.classList.contains('flipped');
        return {board, last: last.length === 2 ? last : [], bottom: flipped ? 'b' : 'w', flipped, el, rect, kind: 'chess.com'};
    }

    function readLichess() {
        let cb = document.querySelector('.main-board cg-board');
        if (!cb) {
            let best = null, bw = 0;
            for (const c of document.querySelectorAll('cg-board')) {
                const w = c.getBoundingClientRect().width;
                if (w > bw) {
                    bw = w;
                    best = c;
                }
            }
            cb = best;
        }
        if (!cb) return null;
        const rect = cb.getBoundingClientRect();
        if (!visible(rect)) return null;
        const wrap = cb.closest('.cg-wrap');
        const flipped = !!(wrap && wrap.classList.contains('orientation-black'));
        const cw = rect.width / 8, chh = rect.height / 8;
        const toIdx = (el) => {
            const r = el.getBoundingClientRect();
            const c = Math.floor((r.left + r.width / 2 - rect.left) / cw);
            const rw = Math.floor((r.top + r.height / 2 - rect.top) / chh);
            if (c < 0 || c > 7 || rw < 0 || rw > 7) return -1;
            return flipped ? (7 - rw) * 8 + (7 - c) : rw * 8 + c;
        };
        const board = new Array(64).fill('.');
        const roles = {pawn: 'p', knight: 'n', bishop: 'b', rook: 'r', queen: 'q', king: 'k'};
        let count = 0;
        for (const p of cb.querySelectorAll('piece')) {
            const cl = p.classList;
            if (cl.contains('ghost') || cl.contains('dragging') || cl.contains('anim') || cl.contains('fading')) return null;   // a piece is moving: wait
            const white = cl.contains('white'), black = cl.contains('black');
            let role = null;
            for (const c of cl) if (roles[c]) role = roles[c];
            if (!role || white === black) continue;
            const i = toIdx(p);
            if (i < 0) continue;
            board[i] = white ? role.toUpperCase() : role;
            count++;
        }
        if (count < 2) return null;
        const last = [];
        for (const s of cb.querySelectorAll('square.last-move')) {
            const i = toIdx(s);
            if (i >= 0) last.push(i);
        }
        return {board, last: last.length === 2 ? last : [], bottom: flipped ? 'b' : 'w', flipped, el: cb, rect, kind: 'lichess'};
    }

    // ---- any other chess website: find the pieces by what the page says about them, then lay them on an 8 x 8 grid
    const PIECE_SELECTOR = [
        '[data-piece]', '[data-pc]', '[data-figure]', '[data-chess-piece]', '[data-role]', 'piece', 'chess-piece', 'img[alt]', 'img[src]',
        '[class*="piece" i]', '[class*="figure" i]', '[class*="chessman" i]', '[class*="pawn" i]', '[class*="knight" i]',
        '[class*="bishop" i]', '[class*="rook" i]', '[class*="queen" i]', '[class*="king" i]',
        '.wp,.wn,.wb,.wr,.wq,.wk,.bp,.bn,.bb,.br,.bq,.bk', 'svg[aria-label]', '[aria-label*="pawn" i],[aria-label*="knight" i],[aria-label*="bishop" i],[aria-label*="rook" i],[aria-label*="queen" i],[aria-label*="king" i]'
    ].join(',');
    const GLYPHS = {'♔': 'K', '♕': 'Q', '♖': 'R', '♗': 'B', '♘': 'N', '♙': 'P', '♚': 'k', '♛': 'q', '♜': 'r', '♝': 'b', '♞': 'n', '♟': 'p'};
    const WORD_TYPE = {pawn: 'p', knight: 'n', bishop: 'b', rook: 'r', queen: 'q', king: 'k', horse: 'n'};

    /** "wP", "white-knight", "Chess_qdt45.svg", "bk", "P" ... -> 'P' (White pawn) / 'n' (Black knight), or null */
    function pieceFromText(str) {
        if (!str) return null;
        const s = String(str);
        if (s.length > 160) return null;
        let m = /(^|[\s\/_.\-:])(white|black|light|dark)[\s_\-]?(pawn|knight|bishop|rook|queen|king)(?![a-z])/i.exec(s)
            || /(^|[\s\/_.\-:])(pawn|knight|bishop|rook|queen|king)[\s_\-]?(white|black)(?![a-z])/i.exec(s);
        if (m) {
            const a = m[2].toLowerCase(), b = m[3].toLowerCase();
            const colorWord = WORD_TYPE[a] ? b : a, typeWord = WORD_TYPE[a] ? a : b;
            const white = colorWord === 'white' || colorWord === 'light';
            const t = WORD_TYPE[typeWord];
            return white ? t.toUpperCase() : t;
        }
        m = /Chess_([kqrbnp])([ld])t\d*/i.exec(s);                                                  // the Wikipedia piece set
        if (m) return m[2].toLowerCase() === 'l' ? m[1].toUpperCase() : m[1].toLowerCase();
        m = /(^|[\s\/_.\-:])([wb])[\s_\-]?([pnbrqk])(?![a-z])/i.exec(s);                          // wP, w-p, bK, piece-wn
        if (m && (m[2] === m[2].toLowerCase() || m[3] === m[3].toUpperCase() || /^[WB][PNBRQK]$/.test(m[2] + m[3]))) {
            return m[2].toLowerCase() === 'w' ? m[3].toUpperCase() : m[3].toLowerCase();
        }
        m = /^[\s]*([pnbrqkPNBRQK])[\s]*$/.exec(s);                                                  // a FEN letter on its own
        if (m) return m[1];
        return null;
    }

    function pieceOfElement(el) {
        const attrs = ['data-piece', 'data-pc', 'data-figure', 'data-chess-piece', 'data-role', 'aria-label', 'alt', 'title'];
        const role = el.getAttribute && el.getAttribute('data-role');
        const colorAttr = el.getAttribute && (el.getAttribute('data-color') || el.getAttribute('data-side') || el.getAttribute('data-player'));
        if (role && colorAttr) {
            const t = WORD_TYPE[String(role).toLowerCase()] || (/^[pnbrqk]$/i.test(role) ? role.toLowerCase() : null);
            const c = String(colorAttr).toLowerCase();
            if (t && (c === 'white' || c === 'w' || c === 'black' || c === 'b')) return c[0] === 'w' ? t.toUpperCase() : t;
        }
        for (const a of attrs) {
            const v = el.getAttribute && el.getAttribute(a);
            const p = v ? pieceFromText(v) : null;
            if (p) return p;
        }
        let cls = '';
        if (typeof el.className === 'string') cls = el.className;
        else if (el.className && typeof el.className.baseVal === 'string') cls = el.className.baseVal;
        if (cls) {
            for (const tok of cls.split(/\s+/)) {
                const p = pieceFromText(tok);
                if (p && tok.length > 1) return p;
            }
            const p2 = pieceFromText(cls.replace(/\s+/g, ' '));
            if (p2 && /piece|figure|chessman/i.test(cls)) return p2;
        }
        const src = el.currentSrc || (el.getAttribute && (el.getAttribute('src') || el.getAttribute('href') || el.getAttribute('xlink:href')));
        if (src) {
            const file = String(src).split('?')[0].split('#')[0].split('/').slice(-2).join('/');
            const p = pieceFromText(file);
            if (p) return p;
        }
        try {
            const bg = getComputedStyle(el).backgroundImage;
            if (bg && bg !== 'none') {
                const mm = /url\(["']?([^"')]+)/.exec(bg);
                if (mm) {
                    const p = pieceFromText(mm[1].split('?')[0].split('/').slice(-2).join('/'));
                    if (p) return p;
                }
            }
        } catch (e) { /* ignore */ }
        const txt = el.children && el.children.length === 0 ? (el.textContent || '').trim() : '';
        if (txt.length === 1 && GLYPHS[txt]) return GLYPHS[txt];
        return null;
    }

    const genericState = {container: null, flipMemory: null};

    function squareish(r) {
        return r.width >= 120 && Math.abs(r.width - r.height) <= Math.max(6, r.width * 0.04);
    }

    function genericCandidates(root) {
        const out = [];
        let list;
        try {
            list = root.querySelectorAll(PIECE_SELECTOR);
        } catch (e) {
            return out;
        }
        let looked = 0;
        for (const el of list) {
            if (++looked > 700) break;                                              // a huge page: look at the first few hundred matches only
            const r = el.getBoundingClientRect();
            if (r.width < 12 || r.height < 12 || r.width > 260 || r.height > 260) continue;
            const ratio = r.width / r.height;
            if (ratio < 0.6 || ratio > 1.6) continue;
            if (r.bottom <= 0 || r.right <= 0) continue;
            const pc = pieceOfElement(el);
            if (!pc) continue;
            out.push({el, rect: r, pc});
        }
        // text glyph boards (a table of unicode pieces) when nothing else was found
        if (out.length < 4) {
            try {
                const walker = document.createTreeWalker(root === document ? document.body : root, NodeFilter.SHOW_TEXT);
                let n, seen = 0;
                while ((n = walker.nextNode()) && seen < 400) {
                    const t = n.nodeValue && n.nodeValue.trim();
                    if (t && t.length === 1 && GLYPHS[t] && n.parentElement) {
                        const el = n.parentElement, r = el.getBoundingClientRect();
                        if (r.width >= 12 && r.height >= 12) out.push({el, rect: r, pc: GLYPHS[t]});
                        seen++;
                    }
                }
            } catch (e) { /* ignore */ }
        }
        return out;
    }

    /** The smallest near-square element that holds most of the pieces = the board. */
    function findBoardContainer(cands) {
        const score = new Map();
        for (const c of cands) {
            let a = c.el.parentElement, depth = 0;
            while (a && depth < 8) {
                const r = a.getBoundingClientRect();
                if (squareish(r) && r.width <= 1400) score.set(a, (score.get(a) || 0) + 1);
                a = a.parentElement;
                depth++;
            }
        }
        let best = null, bestCount = 0;
        for (const [el, n] of score) {
            if (n > bestCount || (n === bestCount && best && el.getBoundingClientRect().width < best.getBoundingClientRect().width)) {
                best = el;
                bestCount = n;
            }
        }
        return bestCount >= 2 ? best : null;
    }

    const FLIP_RE = /(^|[\s_\-])(flipped|is-flipped|flip|reversed|rotated|orientation[\s_\-]?black|black[\s_\-]?(bottom|side|orientation|perspective)|bottom[\s_\-]?black|player[\s_\-]?black|view[\s_\-]?black)($|[\s_\-])/i;

    function orientationHints(container) {
        let a = container, d = 0;
        while (a && d < 5) {
            const cls = typeof a.className === 'string' ? a.className : '';
            if (FLIP_RE.test(cls)) return true;
            for (const name of ['data-orientation', 'orientation', 'data-flipped', 'data-flip', 'data-side', 'data-perspective', 'data-color']) {
                const v = a.getAttribute && a.getAttribute(name);
                if (v !== null && v !== undefined && /^(black|b|true|1|flipped|reversed)$/i.test(String(v))) return true;
            }
            a = a.parentElement;
            d++;
        }
        return false;
    }

    /** true when the files run h..a / ranks 1..8 downwards (from the coordinate labels), false for the normal view, null when there are none */
    function orientationFromLabels(container, rect) {
        const found = {};
        const pad = rect.width * 0.12;
        const area = container.parentElement || container;
        let list;
        try {
            list = area.querySelectorAll('*');
        } catch (e) {
            return null;
        }
        let n = 0;
        for (const el of list) {
            if (++n > 700) break;
            if (el.children.length > 0) continue;
            const t = (el.textContent || '').trim();
            if (!/^([1-8]|[a-h])$/.test(t)) continue;
            const r = el.getBoundingClientRect();
            if (r.left < rect.left - pad || r.right > rect.right + pad || r.top < rect.top - pad || r.bottom > rect.bottom + pad) continue;
            if (!(t in found)) found[t] = {x: r.left + r.width / 2, y: r.top + r.height / 2};
        }
        if (found['1'] && found['8'] && Math.abs(found['1'].y - found['8'].y) > rect.height * 0.4) return found['1'].y < found['8'].y;
        if (found['a'] && found['h'] && Math.abs(found['a'].x - found['h'].x) > rect.width * 0.4) return found['a'].x > found['h'].x;
        return null;
    }

    function lastMoveCells(container, rect, cell, toIdx, exclude) {
        const cells = new Set();
        let list;
        try {
            list = container.querySelectorAll('[class*="last" i],[class*="highlight" i],[class*="hl" i],[class*="from" i],[class*="move" i],[class*="mark" i]');
        } catch (e) {
            return [];
        }
        let n = 0;
        for (const el of list) {
            if (++n > 300) break;
            if (exclude.has(el)) continue;
            const r = el.getBoundingClientRect();
            if (r.width < cell * 0.8 || r.width > cell * 1.25 || r.height < cell * 0.8 || r.height > cell * 1.25) continue;
            const cls = typeof el.className === 'string' ? el.className : '';
            if (!/(last|high|hl|from|to\b|move|mark)/i.test(cls)) continue;
            const i = toIdx(r);
            if (i >= 0) cells.add(i);
        }
        return cells.size === 2 ? Array.from(cells) : [];
    }

    function readGeneric() {
        let cands;
        const cached = genericState.container;
        if (cached && cached.isConnected) {
            cands = genericCandidates(cached);
            if (cands.length < 2) {
                genericState.container = null;
                return null;
            }
        } else {
            genericState.container = null;
            cands = genericCandidates(document);
            if (cands.length < 4) return null;
        }
        const container = cached && cached.isConnected ? cached : findBoardContainer(cands);
        if (!container) return null;
        const rect = container.getBoundingClientRect();
        if (!squareish(rect)) {
            genericState.container = null;
            return null;
        }
        genericState.container = container;
        const cell = rect.width / 8;
        // 1) place every piece on a cell; refuse while one is between two cells (a move animation) or two pieces share a cell
        const grid = new Array(64).fill(null);
        let count = 0, wSum = 0, wN = 0, bSum = 0, bN = 0;
        const pieceEls = new Set();
        for (const c of cands) {
            if (!container.contains(c.el)) continue;
            const cx = c.rect.left + c.rect.width / 2, cy = c.rect.top + c.rect.height / 2;
            const col = Math.floor((cx - rect.left) / cell), row = Math.floor((cy - rect.top) / cell);
            if (col < 0 || col > 7 || row < 0 || row > 7) continue;
            const dx = (cx - rect.left) / cell - col - 0.5, dy = (cy - rect.top) / cell - row - 0.5;
            if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) return null;               // still moving
            const at = row * 8 + col;
            if (grid[at] && grid[at] !== c.pc) return null;                           // two different pieces on one square: a ghost or an animation
            if (!grid[at]) {
                grid[at] = c.pc;
                count++;
                if (c.pc === c.pc.toUpperCase()) { wSum += row; wN++; } else { bSum += row; bN++; }
            }
            pieceEls.add(c.el);
        }
        if (count < 2) return null;
        // 2) which colour is at the bottom?
        let flipped = orientationFromLabels(container, rect);
        if (flipped === null) {
            if (orientationHints(container)) flipped = true;
            else if (wN && bN) {
                const diff = wSum / wN - bSum / bN;                                       // White pieces sit lower on the screen (bigger row number) in the normal view
                if (Math.abs(diff) >= 1.0 || genericState.flipMemory === null) {
                    genericState.flipMemory = diff < 0;
                }
                flipped = genericState.flipMemory;
            } else {
                flipped = genericState.flipMemory === null ? false : genericState.flipMemory;
            }
        } else {
            genericState.flipMemory = flipped;
        }
        const board = new Array(64).fill('.');
        for (let at = 0; at < 64; at++) {
            if (!grid[at]) continue;
            board[flipped ? 63 - at : at] = grid[at];
        }
        const toIdx = (r) => {
            const col = Math.floor((r.left + r.width / 2 - rect.left) / cell), row = Math.floor((r.top + r.height / 2 - rect.top) / cell);
            if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
            return flipped ? 63 - (row * 8 + col) : row * 8 + col;
        };
        const last = lastMoveCells(container, rect, cell, toIdx, pieceEls);
        return {board, last, bottom: flipped ? 'b' : 'w', flipped, el: container, rect, kind: 'generic'};
    }

    function readBoard() {
        const h = location.hostname;
        try {
            let rd = null;
            if (h.endsWith('chess.com')) rd = readChessCom();
            else if (h.endsWith('lichess.org')) rd = readLichess();
            if (rd) return rd;
            return readGeneric();
        } catch (e) { /* the page changed under us: try again on the next look */ }
        return null;
    }

    // ====================================================================== Patricia 5.1 host (WebAssembly "reactor" module)
    /**
     * Runs the Patricia WebAssembly module (built by userscript/engines/build-patricia-wasm.sh). Self-contained on purpose: its text is
     * also put into a Web Worker, so it must not use anything from the outside.
     * @param bytes ArrayBuffer of patricia-5.1.wasm
     * @param emit  called with every line the engine prints
     * @returns Promise of {send(lines)}: gives the engine UCI lines and returns after it has answered them (a "go" is answered
     *          completely before send() returns, the search runs inside it)
     */
    function makePatricia(bytes, emit) {
        let mem = null;
        const stdin = [];
        let cur = null, curPos = 0;
        let outBuf = '';
        const te = new TextEncoder(), td = new TextDecoder();
        const view = () => new DataView(mem.buffer);
        const wasi = {
            environ_sizes_get(a, b) { const v = view(); v.setUint32(a, 0, true); v.setUint32(b, 0, true); return 0; },
            environ_get() { return 0; },
            clock_time_get(id, prec, out) { const t = BigInt(Math.round((typeof performance !== 'undefined' ? performance.timeOrigin + performance.now() : Date.now()) * 1e6)); view().setBigUint64(out, t, true); return 0; },
            fd_close() { return 0; },
            fd_fdstat_get(fd, out) { const v = view(); v.setUint8(out, fd <= 2 ? 2 : 4); v.setUint16(out + 2, 0, true); v.setBigUint64(out + 8, 0n, true); v.setBigUint64(out + 16, 0n, true); return 0; },
            fd_seek() { return 70; },
            fd_read(fd, iovs, n, nread) {
                const v = view(); let total = 0;
                if (fd !== 0) { v.setUint32(nread, 0, true); return 0; }
                for (let i = 0; i < n; i++) {
                    const ptr = v.getUint32(iovs + i * 8, true), len = v.getUint32(iovs + i * 8 + 4, true);
                    let got = 0;
                    while (got < len) {
                        if (!cur || curPos >= cur.length) { cur = stdin.length ? stdin.shift() : null; curPos = 0; if (!cur) break; }
                        const k = Math.min(len - got, cur.length - curPos);
                        new Uint8Array(mem.buffer, ptr + got, k).set(cur.subarray(curPos, curPos + k));
                        got += k; curPos += k;
                    }
                    total += got;
                    if (got < len) break;
                }
                v.setUint32(nread, total, true);
                return 0;                                   // 0 bytes = end of input: the UCI loop returns
            },
            fd_write(fd, iovs, n, nwritten) {
                const v = view(); let total = 0;
                for (let i = 0; i < n; i++) {
                    const ptr = v.getUint32(iovs + i * 8, true), len = v.getUint32(iovs + i * 8 + 4, true);
                    if (fd === 1 || fd === 2) outBuf += td.decode(new Uint8Array(mem.buffer, ptr, len));
                    total += len;
                }
                v.setUint32(nwritten, total, true);
                let p;
                while ((p = outBuf.indexOf('\n')) >= 0) { const line = outBuf.slice(0, p).replace(/\r$/, ''); outBuf = outBuf.slice(p + 1); if (line) emit(line); }
                return 0;
            },
            proc_exit(code) { throw new Error('the engine stopped (' + code + ')'); },
            random_get(ptr, len) { const a = new Uint8Array(mem.buffer, ptr, len); for (let i = 0; i < len; i++) a[i] = (Math.random() * 256) | 0; return 0; }
        };
        return WebAssembly.instantiate(bytes, {wasi_snapshot_preview1: wasi}).then((r) => {
            const ex = r.instance.exports;
            mem = ex.memory;
            if (ex._initialize) ex._initialize();
            ex.patricia_init();
            return {
                send(lines) {
                    for (const l of lines) stdin.push(te.encode(l + '\n'));
                    ex.patricia_run();
                    if (outBuf) { emit(outBuf); outBuf = ''; }
                }
            };
        });
    }


    // ====================================================================== settings
    const DEFAULTS = {
        enabled: true, side: 'auto', think: 1, elo: '', human: false, aggressive: false, fastMate: true, avoidDraws: false, automove: false, both: false,
        hideDebug: true, x: null, y: 60, collapsed: false, features: true, shown: {}
    };
    const THINK_MS = [500, 1200, 3500];
    const THINK_NAMES = ['Fast', 'Normal', 'Deep'];
    const SF_NAME = 'Stockfish 19', PAT_NAME = 'Patricia 5.1';
    const SF_FILES = [
        ['https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js', 'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.wasm'],
        ['https://unpkg.com/stockfish@19.0.2/bin/stockfish-19-lite-single.js', 'https://unpkg.com/stockfish@19.0.2/bin/stockfish-19-lite-single.wasm']
    ];
    const REPO = 'xiomithings/Rooksy';
    const PAT_FILES = [
        'https://raw.githubusercontent.com/' + REPO + '/main/userscript/engines/patricia-5.1.wasm',
        'https://cdn.jsdelivr.net/gh/' + REPO + '@main/userscript/engines/patricia-5.1.wasm',
        'https://raw.githubusercontent.com/' + REPO + '/human-like/userscript/engines/patricia-5.1.wasm',
        'https://cdn.jsdelivr.net/gh/' + REPO + '@human-like/userscript/engines/patricia-5.1.wasm'
    ];
    const CLOUD_EVAL = 'https://lichess.org/api/cloud-eval';

    const store = {
        get(k, d) {
            try {
                if (typeof GM_getValue === 'function') return GM_getValue(k, d);
            } catch (e) { /* use the page storage */ }
            try {
                let v = localStorage.getItem('rooksy-' + k);
                if (v === null) v = localStorage.getItem('chess-helper-' + k);        // settings saved under the old name (before Rooksy)
                return v === null ? d : JSON.parse(v);
            } catch (e) {
                return d;
            }
        },
        set(k, v) {
            try {
                if (typeof GM_setValue === 'function') {
                    GM_setValue(k, v);
                    return;
                }
            } catch (e) { /* use the page storage */ }
            try {
                localStorage.setItem('rooksy-' + k, JSON.stringify(v));
            } catch (e) { /* nothing to do */ }
        }
    };
    const settings = {};
    for (const k of Object.keys(DEFAULTS)) {
        let v = store.get(k, DEFAULTS[k]);
        if (typeof v !== typeof DEFAULTS[k] && DEFAULTS[k] !== null) v = DEFAULTS[k];
        settings[k] = v;
    }
    settings.think = Number.isInteger(settings.think) && settings.think >= 0 && settings.think < THINK_MS.length ? settings.think : DEFAULTS.think;
    if (settings.elo !== '' && !/^\d{1,4}$/.test(String(settings.elo))) settings.elo = '';
    const save = (k, v) => {
        settings[k] = v;
        store.set(k, v);
    };
    /** The typed elo as a number (0 = none typed or off). */
    const eloNumber = () => {
        const n = parseInt(String(settings.elo).replace(/[^0-9]/g, ''), 10);
        return Number.isFinite(n) && n >= ACC.ELO_MIN ? Math.min(n, ACC.ELO_MAX) : 0;
    };


    // ====================================================================== the engines (Stockfish 19 and Patricia 5.1 in WebAssembly)
    const unsafeWin = () => (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const errText = (e) => String((e && (e.message || e.reason || e.type)) || e || 'unknown error').slice(0, 160);

    function gmGet(url, type, onProgress) {
        return new Promise((resolve, reject) => {
            const gm = typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest
                : (typeof GM !== 'undefined' && GM && typeof GM.xmlHttpRequest === 'function' ? GM.xmlHttpRequest : null);
            if (gm) {
                try {
                    gm({
                        method: 'GET', url, responseType: type === 'text' ? 'text' : 'arraybuffer', timeout: 120000,
                        onprogress: (p) => { if (onProgress && p && p.lengthComputable) onProgress(p.loaded / p.total); },
                        onload: (r) => (r.status >= 200 && r.status < 300 && r.response ? resolve(r.response) : reject(new Error('HTTP ' + r.status + ' from ' + new URL(url).host))),
                        onerror: () => reject(new Error('network error (' + new URL(url).host + ')')),
                        ontimeout: () => reject(new Error('timeout (' + new URL(url).host + ')'))
                    });
                    return;
                } catch (e) { /* fall through to fetch */ }
            }
            fetch(url).then((r) => (r.ok ? (type === 'text' ? r.text() : r.arrayBuffer()) : Promise.reject(new Error('HTTP ' + r.status)))).then(resolve, reject);
        });
    }

    // the downloaded engine files are kept in the browser (IndexedDB of this site) so they are fetched only once per site
    const idbCache = {
        open() {
            return new Promise((resolve, reject) => {
                try {
                    const rq = indexedDB.open('rooksy-cache', 1);
                    rq.onupgradeneeded = () => rq.result.createObjectStore('f');
                    rq.onsuccess = () => resolve(rq.result);
                    rq.onerror = () => reject(rq.error);
                } catch (e) { reject(e); }
            });
        },
        async get(key) {
            try {
                const db = await this.open();
                return await new Promise((resolve) => {
                    const rq = db.transaction('f').objectStore('f').get(key);
                    rq.onsuccess = () => resolve(rq.result || null);
                    rq.onerror = () => resolve(null);
                });
            } catch (e) { return null; }
        },
        async put(key, val) {
            try {
                const db = await this.open();
                await new Promise((resolve) => {
                    const tx = db.transaction('f', 'readwrite');
                    tx.objectStore('f').put(val, key);
                    tx.oncomplete = () => resolve();
                    tx.onerror = () => resolve();
                });
            } catch (e) { /* the cache is optional */ }
        }
    };

    /** Downloads one file from the first host that answers (with a cache). */
    async function fetchFile(key, urls, type, onProgress) {
        const hit = await idbCache.get(key);
        if (hit && (type === 'text' ? typeof hit === 'string' && hit.length > 1000 : hit.byteLength > 100000)) return hit;
        const errors = [];
        for (const u of urls) {
            try {
                const data = await gmGet(u, type, onProgress);
                if (type !== 'text' && !(data && data.byteLength > 100000)) throw new Error('empty answer from ' + new URL(u).host);
                idbCache.put(key, data);
                return data;
            } catch (e) {
                errors.push(errText(e));
            }
        }
        throw new Error('download failed: ' + errors.join('; '));
    }

    /** A UCI engine behind a "transport" {post(line), terminate(), onLine}. Analyses run one after the other. */
    class UciEngine {
        constructor(label, transport) {
            this.label = label;
            this.t = transport;
            this.waiters = [];
            this.cur = null;
            this.chain = Promise.resolve();
            this.opts = {};
            this.t.onLine = (l) => this._line(String(l));
        }

        _line(l) {
            if (this.cur) this.cur(l);
            for (const w of this.waiters.slice()) {
                if (w.pred(l)) {
                    this.waiters.splice(this.waiters.indexOf(w), 1);
                    clearTimeout(w.timer);
                    w.resolve(l);
                }
            }
        }

        waitFor(pred, ms, what) {
            return new Promise((resolve, reject) => {
                const w = {pred, resolve};
                w.timer = setTimeout(() => {
                    this.waiters.splice(this.waiters.indexOf(w), 1);
                    reject(new Error('no answer to "' + what + '" within ' + Math.round(ms / 1000) + ' s'));
                }, ms);
                this.waiters.push(w);
            });
        }

        async init() {
            const ok = this.waitFor((l) => l === 'uciok', 20000, 'uci');
            this.t.post('uci');
            await ok;
            await this.setOption('Hash', 32);
            const ready = this.waitFor((l) => l === 'readyok', 20000, 'isready');
            this.t.post('isready');
            await ready;
        }

        async setOption(name, value) {
            if (this.opts[name] === value) return;
            this.opts[name] = value;
            this.t.post('setoption name ' + name + ' value ' + value);
        }

        get crashed() {
            return !!this.t.crashed;
        }

        abort() {
            if (this.cur) this.t.post('stop');
        }

        /** @param req {fen, movetime, multipv, mate} -> {best, lines:[{multipv, cp, mate, pv, depth}], label} */
        analyze(req) {
            const run = () => this._analyze(req);
            this.chain = this.chain.then(run, run);
            return this.chain;
        }

        async _analyze(req) {
            const lines = new Map();
            let depthSeen = 0;
            const done = new Promise((resolve) => {
                this.cur = (l) => {
                    if (l.indexOf('info ') === 0) {
                        const info = parseInfo(l);
                        if (!info || !info.pv.length) return;
                        const bound = / (lowerbound|upperbound)( |$)/.test(l);
                        const m = /\bdepth (\d+)/.exec(l);
                        info.depth = m ? Number(m[1]) : 0;
                        info.move = info.pv[0];
                        const old = lines.get(info.multipv);
                        if (bound && old) return;
                        lines.set(info.multipv, info);
                        depthSeen = Math.max(depthSeen, info.depth);
                    } else if (l.indexOf('bestmove') === 0) {
                        resolve(l.split(/\s+/)[1]);
                    }
                };
            });
            try {
                await this.setOption('MultiPV', Math.max(1, req.multipv || 1));
                this.t.post('position fen ' + req.fen);
                this.t.post('go ' + (req.mate ? 'mate ' + req.mate + ' ' : '') + 'movetime ' + Math.max(50, Math.round(req.movetime || 1000)));
                const best = await Promise.race([done, delay((req.movetime || 1000) + 12000).then(() => { throw new Error('the engine did not finish'); })]);
                const list = Array.from(lines.values()).sort((a, b) => a.multipv - b.multipv);
                return {best: best && best !== '(none)' ? best : (list[0] ? list[0].move : null), lines: list, label: this.label, depth: depthSeen};
            } catch (e) {
                this.t.post('stop');
                throw e;
            } finally {
                this.cur = null;
            }
        }

        terminate() {
            try { this.t.terminate(); } catch (e) { /* closed */ }
        }
    }

    /** A Web Worker as a transport. Plain text messages are engine lines; objects are control messages of our own workers. */
    function workerTransport(worker, wrapCommand) {
        const t = {
            onLine() {},
            post(cmd) { worker.postMessage(wrapCommand ? wrapCommand(cmd) : cmd); },
            terminate() { try { worker.terminate(); } catch (e) { /* closed */ } }
        };
        worker.addEventListener('message', (e) => {
            if (typeof e.data === 'string') t.onLine(e.data);
            else if (e.data && e.data.t === 'error') {                           // the engine crashed (a WebAssembly trap): finish the waiting search at once
                t.crashed = true;
                t.onLine('info string error ' + e.data.m);
                t.onLine('bestmove (none)');
            }
        });
        worker.addEventListener('error', () => {
            t.crashed = true;
            t.onLine('bestmove (none)');
        });
        return t;
    }

    /** Waits until a Worker either says something or fails (a page's security policy shows up as an "error" event). */
    function workerAlive(worker, ms) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => resolve(), ms);
            worker.addEventListener('error', (e) => { clearTimeout(timer); reject(new Error('the page blocked the worker (' + errText(e) + ')')); }, {once: true});
        });
    }

    async function makeWorker(url, how) {
        if (how === 'page') {
            const W = unsafeWin().Worker;
            if (!W) throw new Error('no Worker in the page');
            return new W(url);
        }
        return new Worker(url);
    }

    /** Stockfish 19 (lite, single thread) from jsDelivr/unpkg inside a Web Worker. */
    async function startStockfish(note) {
        const errors = [];
        note('Downloading Stockfish 19 (2 MB)...');
        let js, wasm;
        const dl = [];
        for (const [jsUrl, wasmUrl] of SF_FILES) {
            try {
                js = await fetchFile('sf19.js', [jsUrl], 'text');
                wasm = await fetchFile('sf19.wasm', [wasmUrl], 'bin', (p) => note('Downloading Stockfish 19... ' + Math.round(p * 100) + ' %'));
                break;
            } catch (e) { dl.push(errText(e)); }
        }
        if (!js || !wasm) throw new Error(dl.join(' | '));
        const wasmUrl = URL.createObjectURL(new Blob([wasm], {type: 'application/wasm'}));
        const jsUrl = URL.createObjectURL(new Blob([js], {type: 'text/javascript'})) + '#' + encodeURIComponent(wasmUrl);
        for (const how of ['script', 'page']) {
            let w = null;
            try {
                note('Starting Stockfish 19 (' + how + ' worker)...');
                w = await makeWorker(jsUrl, how);
                const eng = new UciEngine(SF_NAME, workerTransport(w));
                await Promise.race([workerAlive(w, 25000).then(() => new Promise(() => {})), eng.init()]);
                eng.mode = how + ' worker';
                return eng;
            } catch (e) {
                errors.push(how + ' worker: ' + errText(e));
                try { if (w) w.terminate(); } catch (e2) { /* closed */ }
            }
        }
        throw new Error(errors.join(' | '));
    }

    function patriciaWorkerSource() {
        return makePatricia.toString() + '\n' +
            'var P = null;\n' +
            'self.onmessage = function (e) {\n' +
            '  var d = e.data;\n' +
            '  if (d.t === "init") {\n' +
            '    makePatricia(d.bytes, function (l) { self.postMessage(l); }).then(function (p) { P = p; self.postMessage({t: "ready"}); })\n' +
            '      .catch(function (err) { self.postMessage({t: "error", m: String((err && err.message) || err)}); });\n' +
            '  } else if (d.t === "send") {\n' +
            '    try { P.send(d.lines); } catch (err) { self.postMessage({t: "error", m: String((err && err.message) || err)}); }\n' +
            '  }\n' +
            '};\n';
    }

    /** Patricia 5.1 from this project's repository: first in a Web Worker, and when the page forbids that, straight in the page. */
    async function startPatricia(note) {
        note('Downloading Patricia 5.1 (6 MB, once)...');
        const bytes = await fetchFile('patricia-5.1.wasm', PAT_FILES, 'bin', (p) => note('Downloading Patricia 5.1... ' + Math.round(p * 100) + ' %'));
        const errors = [];
        const src = patriciaWorkerSource();
        for (const how of ['script', 'page']) {
            let w = null;
            try {
                note('Starting Patricia 5.1 (' + how + ' worker)...');
                const url = URL.createObjectURL(new Blob([src], {type: 'text/javascript'}));
                w = await makeWorker(url, how);
                const ready = new Promise((resolve, reject) => {
                    const timer = setTimeout(() => reject(new Error('no answer within 20 s')), 20000);
                    w.addEventListener('message', (e) => {
                        if (e.data && e.data.t === 'ready') { clearTimeout(timer); resolve(); }
                        else if (e.data && e.data.t === 'error') { clearTimeout(timer); reject(new Error(e.data.m)); }
                    });
                    w.addEventListener('error', (e) => { clearTimeout(timer); reject(new Error('the page blocked the worker (' + errText(e) + ')')); });
                });
                const copy = bytes.slice(0);
                w.postMessage({t: 'init', bytes: copy}, [copy]);
                await ready;
                const eng = new UciEngine(PAT_NAME, workerTransport(w, (cmd) => ({t: 'send', lines: [cmd]})));
                await eng.init();
                eng.mode = how + ' worker';
                return eng;
            } catch (e) {
                errors.push(how + ' worker: ' + errText(e));
                try { if (w) w.terminate(); } catch (e2) { /* closed */ }
            }
        }
        try {                                                                  // no worker allowed: run it in the page (the page is busy while it thinks)
            note('Starting Patricia 5.1 (in the page)...');
            let host = null;
            const tr = {
                onLine() {},
                post(cmd) {
                    setTimeout(() => {
                        try {
                            host.send([cmd]);
                        } catch (e) {                                          // a WebAssembly trap: the engine is gone, a new one starts next time
                            tr.crashed = true;
                            tr.onLine('info string error ' + errText(e));
                            tr.onLine('bestmove (none)');
                        }
                    }, 0);
                },
                terminate() {}
            };
            host = await makePatricia(bytes, (l) => tr.onLine(l));
            const eng = new UciEngine(PAT_NAME, tr);
            await eng.init();
            eng.mode = 'in the page (it can freeze the page for a second)';
            eng.mainThread = true;
            return eng;
        } catch (e) {
            errors.push('in the page: ' + errText(e));
        }
        throw new Error(errors.join(' | '));
    }

    /** Lichess cloud evaluation: the last resort. It only knows positions that were analysed before. */
    class CloudEngine {
        constructor() {
            this.label = 'Lichess cloud';
            this.mode = 'cloud';
        }

        async analyze(req) {
            const url = CLOUD_EVAL + '?fen=' + encodeURIComponent(req.fen) + '&multiPv=' + Math.max(1, Math.min(5, req.multipv || 1));
            const txt = await gmGet(url, 'text');
            const j = JSON.parse(typeof txt === 'string' ? txt : new TextDecoder().decode(txt));
            if (!j || !j.pvs || !j.pvs.length) throw new Error('Lichess has no stored evaluation for this position');
            const lines = j.pvs.map((p, i) => {
                const mv = String(p.moves || '').split(' ');
                return {multipv: i + 1, cp: p.mate !== undefined ? null : p.cp, mate: p.mate !== undefined ? p.mate : null, pv: mv, move: mv[0], depth: j.depth || 0};
            });
            return {best: lines[0].move, lines, label: this.label, depth: j.depth || 0};
        }

        abort() {}
    }

    /** Starts every engine at most once; remembers why one failed (the panel shows it). */
    const Engines = {
        sf: {state: 'idle', engine: null, error: '', note: '', promise: null},
        pat: {state: 'idle', engine: null, error: '', note: '', promise: null},
        cloud: new CloudEngine(),
        onChange() {},
        get(kind) {
            const slot = this[kind];
            if (slot.promise) return slot.promise;
            slot.state = 'loading';
            const note = (n) => { slot.note = n; this.onChange(); };
            slot.promise = (kind === 'sf' ? startStockfish(note) : startPatricia(note)).then((eng) => {
                slot.state = 'ready';
                slot.engine = eng;
                slot.note = 'ready (' + eng.mode + ')';
                this.onChange();
                return eng;
            }, (e) => {
                slot.state = 'failed';
                slot.error = errText(e);
                slot.note = 'could not start: ' + slot.error;
                this.onChange();
                throw e;
            });
            slot.promise.catch(() => {});
            return slot.promise;
        },
        retry(kind) {
            const slot = this[kind];
            if (slot.engine) slot.engine.terminate();
            slot.state = 'idle';
            slot.engine = null;
            slot.promise = null;
            slot.error = '';
        }
    };


    // ====================================================================== choosing the move
    const rnd = () => Math.random();
    const givesCheck = (board, uci) => {
        const mv = parseUci(uci);
        if (!mv) return false;
        const pc = board[mv.from];
        return pc !== '.' && kingAttacked(applyUci(board, uci), other(colorOf(pc)));
    };
    const toCand = (l) => ({move: l.move, cp: l.cp, mate: l.mate});
    const evalOf = (l) => (l ? {cp: l.cp, mate: l.mate} : {cp: null, mate: null});

    /**
     * Asks the engines in the order of the preference; the first one that answers wins. When the wanted engine cannot start, the
     * next one answers and the panel says so.
     */
    async function runEngines(order, req, trail) {
        const errors = [];
        for (const kind of order) {
            try {
                let eng;
                if (kind === 'cloud') eng = Engines.cloud;
                else eng = await Engines.get(kind);
                const r = Object.assign({}, req);
                if (eng.mainThread) r.movetime = Math.min(r.movetime, 900);          // in the page the page itself waits for the engine
                let res;
                try {
                    res = await eng.analyze(r);
                } finally {
                    if (eng.crashed && Engines[kind] && Engines[kind].engine === eng) Engines.retry(kind);       // a crashed engine is replaced by a fresh one next time
                }
                if (!res || !res.best) throw new Error('no move came back');
                if (errors.length) trail.push(errors.join(' | '));
                return {res, engine: eng.label, kind};
            } catch (e) {
                errors.push((kind === 'sf' ? SF_NAME : kind === 'pat' ? PAT_NAME : 'Lichess cloud') + ': ' + errText(e));
            }
        }
        throw new Error(errors.join(' | '));
    }

    /**
     * @param ctx {fen, board, turn, seen: Map(positionKey -> times), meter: Meter, opts: {...settings}}
     * @returns {move, kind, note, cp, mate, engine, accuracy}
     */
    async function decide(ctx) {
        const o = ctx.opts, board = ctx.board;
        const T = THINK_MS[Math.max(0, Math.min(2, o.think))];
        const elo = o.elo;
        const trail = [];
        const done = (move, kind, note, line, extra) => Object.assign({move, kind, note, cp: line ? line.cp : null, mate: line ? line.mate : null, accuracy: null, trail}, extra || {});

        // ---- Aggressive (Patricia 5.1): her attacking move, when Stockfish agrees it is safe; otherwise a healthy check; otherwise the best move
        const weakened = o.human || elo > 0;
        if (o.aggressive && !weakened) {
            let pat = null, sf = null;
            try {
                pat = await runEngines(['pat'], {fen: ctx.fen, movetime: Math.round(T * 0.6), multipv: 3}, trail);
            } catch (e) {
                trail.push('Aggressive mode: ' + errText(e));
            }
            if (pat) {
                const pm = pat.res.lines.map(toCand).filter((c) => c.mate > 0).sort((a, b) => a.mate - b.mate)[0];
                if (pm) return done(pm.move, 'mate', 'Aggressive: forced mate in ' + pm.mate + (pm.mate === 1 ? ' move!' : ' moves!'), pat.res.lines[0], {engine: pat.engine});
            }
            try {
                sf = await runEngines(pat ? ['sf'] : ['sf', 'cloud'], {fen: ctx.fen, movetime: T, multipv: 8}, trail);
            } catch (e) {
                if (!pat) throw e;
                trail.push('Stockfish 19 could not check it: ' + errText(e));
            }
            if (sf) {
                const lines = sf.res.lines, top = lineScore(lines[0]);
                const mate = lines.map(toCand).filter((c) => c.mate > 0).sort((a, b) => a.mate - b.mate)[0];
                if (mate) return done(mate.move, 'mate', 'Forced mate in ' + mate.mate + (mate.mate === 1 ? ' move!' : ' moves!'), lines[0], {engine: sf.engine});
                const tol = top >= 300 ? 60 : 100;
                if (pat) {
                    const hit = lines.findIndex((l) => l.move === pat.res.best && lineScore(l) >= top - tol);
                    if (hit >= 0) {
                        const same = hit === 0;
                        return done(lines[hit].move, 'attack', 'Aggressive: Patricia 5.1 attacks here' + (same ? ", and Stockfish 19 agrees it is the best move" : ', and Stockfish 19 rates it safe'),
                            lines[hit], {engine: PAT_NAME + ' + ' + SF_NAME});
                    }
                }
                const ck = lines.find((l) => lineScore(l) >= top - tol && givesCheck(board, l.move));
                if (ck) return done(ck.move, 'attack', 'Aggressive: a check that keeps the position healthy', ck, {engine: sf.engine});
                return done(lines[0].move, 'best', 'Aggressive: nothing safe to attack with, so the best move', lines[0], {engine: sf.engine});
            }
            const lines = pat.res.lines;                                                   // Stockfish is not available: Patricia alone
            const ck = lines.find((l) => givesCheck(board, l.move));
            const pick = ck || lines[0];
            return done(pick.move, ck ? 'attack' : 'best', 'Aggressive: Patricia 5.1 alone (Stockfish 19 could not start)', pick, {engine: PAT_NAME});
        }

        // ---- the normal, the elo and the Human-Like paths all start from the same list of candidate moves
        const weak = elo > 0 && elo < 1000;
        // Human-Like needs room to play less accurately: when the game so far is above the 70-85 % band it looks at many more moves
        const above = o.human && ctx.meter.n >= 3 && ctx.meter.mean() > ACC.HIGH - 4;
        const multipv = weakened ? (above ? 32 : (weak ? 24 : 16)) : (o.avoidDraws ? 4 : 3);
        let patMove = null;
        if (o.aggressive) {                                                              // Aggressive + Human-Like / elo: Patricia's attacking idea gets a bigger chance
            try {
                const pr = await runEngines(['pat'], {fen: ctx.fen, movetime: Math.round(T * 0.5), multipv: 3}, trail);
                const pm = pr.res.lines.map(toCand).filter((c) => c.mate > 0).sort((x, y) => x.mate - y.mate)[0];
                if (pm) return done(pm.move, 'mate', 'Aggressive: forced mate in ' + pm.mate + (pm.mate === 1 ? ' move!' : ' moves!'), pr.res.lines[0], {engine: pr.engine});
                patMove = pr.res.best;
            } catch (e) {
                trail.push('Aggressive mode: ' + errText(e));
            }
        }
        const got = await runEngines(['sf', 'pat', 'cloud'], {fen: ctx.fen, movetime: weakened ? Math.round(T * (above ? 1.6 : 1.3)) : T, multipv}, trail);
        const lines = got.res.lines;
        const cands = lines.map(toCand);
        const mateC = cands.filter((c) => c.mate > 0).sort((a, b) => a.mate - b.mate)[0];
        if ((o.fastMate || o.aggressive) && mateC) {
            return done(mateC.move, 'mate', 'Fast checkmate: forced mate in ' + mateC.mate + (mateC.mate === 1 ? ' move!' : ' moves!'), lines[cands.indexOf(mateC)], {engine: got.engine});
        }
        if (o.human) {
            const boost = o.aggressive ? (m) => (m === patMove ? 2.2 : 1) * (givesCheck(board, m) ? 1.3 : 1) : null;
            const p = humanPick(board, cands, elo, ctx.meter, rnd, boost);
            const l = lines[p.index];
            return done(l.move, p.index === 0 ? 'best' : 'human',
                (o.aggressive ? 'Aggressive + ' : '') + 'Human-Like' + (elo ? ' (elo ' + elo + ')' : '') + ': ' + (p.index === 0 ? 'the best move this time' : 'a move a person could play'),
                l, {engine: got.engine + (patMove ? ' + ' + PAT_NAME : ''), accuracy: p.accuracy});
        }
        if (elo > 0) {
            let i = strengthPick(cands, elo, rnd);
            if (o.aggressive && patMove) {                                                // Aggressive: Patricia's attacking move wins ties against the noisy pick
                const pi = lines.findIndex((l) => l.move === patMove);
                if (pi >= 0 && lineScore(lines[pi]) >= lineScore(lines[i]) - 40) i = pi;
            }
            return done(lines[i].move, i === 0 ? 'best' : 'human', (o.aggressive ? 'Aggressive + ' : '') + 'Elo ' + elo + ': ' + (i === 0 ? 'the best move this time' : 'a human-like slip at this elo'), lines[i], {engine: got.engine + (patMove ? ' + ' + PAT_NAME : '')});
        }
        let pick = 0, note = 'The best move';
        if (o.avoidDraws && lines.length > 1) {                                           // better, and the best move repeats an old position: play on
            const key = (m) => applyUci(board, m).join('') + other(ctx.turn);
            const top = lineScore(lines[0]);
            if ((ctx.seen.get(key(lines[0].move)) || 0) >= 1 && top >= 80) {
                const alt = lines.findIndex((l, i) => i > 0 && (ctx.seen.get(key(l.move)) || 0) === 0 && lineScore(l) >= top - 60);
                if (alt > 0) {
                    pick = alt;
                    note = 'Draw avoided: you are better, so it plays on for the win';
                }
            }
        }
        return done(lines[pick].move, 'best', note, lines[pick], {engine: got.engine});
    }


    const CORE = {START_BOARD, idx, fileOf, rankOf, sqName, sqFromName, colorOf, other, sameBoard, kingAttacked, moverOf, moverFromLast, boardIsSane,
        PositionTracker, boardToFen, parseUci, describeMove, evalText, parseInfo, applyUci, naturalness,
        winPct, moveAccuracy, lossCap, blurOf, sigmaOf, humanPick, strengthPick, Meter, lineScore, ACC, MATE_SCORE,
        pieceFromText, makePatricia, UciEngine, decide, Engines, givesCheck, setSettings: (o) => Object.assign(settings, o), settings};

    if (typeof module !== 'undefined' && module.exports) {           // Node tests
        module.exports = CORE;
        return;
    }
    if (window.__rooksyRunning) return;
    window.__rooksyRunning = true;

    // ====================================================================== the overlay on the board (boxes + arrow)
    const SVGNS = 'http://www.w3.org/2000/svg';
    const overlay = (() => {
        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483000;';
        const svg = document.createElementNS(SVGNS, 'svg');
        svg.setAttribute('viewBox', '0 0 8 8');
        svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;';
        host.appendChild(svg);
        let state = null;                                  // {el, flipped, from, to, important}
        const cell = (i, flipped) => {
            const f = fileOf(i), r = rankOf(i);
            return [flipped ? 7 - f : f, flipped ? r : 7 - r];
        };
        const mk = (name, attrs) => {
            const e = document.createElementNS(SVGNS, name);
            for (const k of Object.keys(attrs)) e.setAttribute(k, attrs[k]);
            return e;
        };
        function draw() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            if (!state) return;
            const [fx, fy] = cell(state.from, state.flipped), [tx, ty] = cell(state.to, state.flipped);
            const blue = '#1e88e5';
            [[fx, fy, 0.18], [tx, ty, 0.34]].forEach(([x, y, a]) => {
                svg.appendChild(mk('rect', {x: x + 0.05, y: y + 0.05, width: 0.9, height: 0.9, fill: 'rgba(30,136,229,' + a + ')', stroke: blue, 'stroke-width': 0.06, rx: 0.12}));
            });
            const x1 = fx + 0.5, y1 = fy + 0.5, x2 = tx + 0.5, y2 = ty + 0.5;
            const len = Math.hypot(x2 - x1, y2 - y1) || 1;
            const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
            const head = 0.34, back = 0.42;
            const ex = x2 - ux * back, ey = y2 - uy * back;
            svg.appendChild(mk('line', {x1: x1 + ux * 0.28, y1: y1 + uy * 0.28, x2: ex, y2: ey, stroke: 'rgba(8,24,48,0.35)', 'stroke-width': 0.24, 'stroke-linecap': 'round'}));
            svg.appendChild(mk('line', {x1: x1 + ux * 0.28, y1: y1 + uy * 0.28, x2: ex, y2: ey, stroke: blue, 'stroke-width': 0.17, 'stroke-linecap': 'round', opacity: 0.92}));
            const px = -uy, py = ux;
            svg.appendChild(mk('polygon', {points: [x2 - ux * 0.08, y2 - uy * 0.08, ex + px * head, ey + py * head, ex - px * head, ey - py * head].join(','), fill: blue, opacity: 0.95}));
        }
        let lastRect = '';                                 // the style is only written when the board really moved or resized
        function place() {
            if (!state || !state.el.isConnected) {
                if (lastRect !== '0') {
                    host.style.width = host.style.height = '0';
                    lastRect = '0';
                }
                return;
            }
            const r = state.el.getBoundingClientRect();
            const key = r.left + '|' + r.top + '|' + r.width + '|' + r.height;
            if (key === lastRect) return;
            lastRect = key;
            host.style.left = r.left + 'px';
            host.style.top = r.top + 'px';
            host.style.width = r.width + 'px';
            host.style.height = r.height + 'px';
        }
        let raf = 0;
        function loop() {
            place();
            raf = state ? requestAnimationFrame(loop) : 0;
        }
        return {
            host,
            show(el, flipped, from, to) {
                state = {el, flipped, from, to};
                if (!host.isConnected) document.documentElement.appendChild(host);
                draw();
                place();
                if (!raf) raf = requestAnimationFrame(loop);
            },
            clear() {
                state = null;
                draw();
                place();
            },
            shown: () => !!state
        };
    })();


    // ====================================================================== Auto move: plays the suggested move on the page by itself (opt-in, OFF by default)
    // It sends the same mouse / pointer / touch events a finger would: first "click the piece, click the square", then "drag the piece",
    // then a touch tap. After each try it looks at the board again and only counts it as played when the board really changed.
    const automove = (() => {
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

        const squareCentre = (rd, idx) => {
            const rect = rd.el.getBoundingClientRect();
            const f = fileOf(idx), r = rankOf(idx);
            const col = rd.flipped ? 7 - f : f, row = rd.flipped ? r : 7 - r;
            return {x: rect.left + (col + 0.5) * rect.width / 8, y: rect.top + (row + 0.5) * rect.height / 8};
        };

        /** The element a finger would hit at this point (nothing when the helper window or an overlay covers it). */
        function targetAt(x, y, avoid) {
            const e = document.elementFromPoint(x, y);
            if (!e) return null;
            if (avoid && (e === avoid || avoid.contains(e))) return null;
            return e;
        }

        function mouseInit(x, y, buttons, extra) {
            return Object.assign({bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons}, extra || {});
        }
        function fireMouse(target, type, x, y, buttons) {
            target.dispatchEvent(new MouseEvent(type, mouseInit(x, y, buttons)));
        }
        function firePointer(target, type, x, y, buttons) {
            if (typeof PointerEvent !== 'function') return;
            target.dispatchEvent(new PointerEvent(type, mouseInit(x, y, buttons, {pointerId: 1, pointerType: 'mouse', isPrimary: true, width: 1, height: 1, pressure: buttons ? 0.5 : 0})));
        }
        const down = (t, x, y) => { firePointer(t, 'pointerdown', x, y, 1); fireMouse(t, 'mousedown', x, y, 1); };
        const up = (t, x, y) => { firePointer(t, 'pointerup', x, y, 0); fireMouse(t, 'mouseup', x, y, 0); };
        const move = (t, x, y, buttons) => { firePointer(t, 'pointermove', x, y, buttons); fireMouse(t, 'mousemove', x, y, buttons); };

        async function clickAt(pt, avoid) {
            const t = targetAt(pt.x, pt.y, avoid);
            if (!t) return false;
            move(t, pt.x, pt.y, 0);
            down(t, pt.x, pt.y);
            await sleep(40 + Math.random() * 40);
            up(t, pt.x, pt.y);
            fireMouse(t, 'click', pt.x, pt.y, 0);
            return true;
        }

        async function dragAt(a, b, avoid) {
            const t1 = targetAt(a.x, a.y, avoid);
            if (!t1) return false;
            move(t1, a.x, a.y, 0);
            down(t1, a.x, a.y);
            await sleep(60);
            const steps = 6;
            for (let i = 1; i <= steps; i++) {
                const x = a.x + (b.x - a.x) * i / steps, y = a.y + (b.y - a.y) * i / steps;
                const t = targetAt(x, y, avoid) || t1;
                move(t, x, y, 1);
                document.dispatchEvent(new MouseEvent('mousemove', mouseInit(x, y, 1)));        // pages that listen on the document (chessground)
                await sleep(25);
            }
            const t2 = targetAt(b.x, b.y, avoid);
            if (!t2) return false;
            up(t2, b.x, b.y);
            document.dispatchEvent(new MouseEvent('mouseup', mouseInit(b.x, b.y, 0)));
            return true;
        }

        function touchPoint(t, x, y) {
            return new Touch({identifier: 7, target: t, clientX: x, clientY: y, pageX: x + window.scrollX, pageY: y + window.scrollY, screenX: x, screenY: y});
        }
        async function tapAt(pt, avoid) {
            if (typeof Touch !== 'function' || typeof TouchEvent !== 'function') return false;
            const t = targetAt(pt.x, pt.y, avoid);
            if (!t) return false;
            const tp = touchPoint(t, pt.x, pt.y);
            const init = (touches, changed) => ({bubbles: true, cancelable: true, composed: true, view: window, touches, targetTouches: touches, changedTouches: changed});
            t.dispatchEvent(new TouchEvent('touchstart', init([tp], [tp])));
            await sleep(50);
            t.dispatchEvent(new TouchEvent('touchend', init([], [tp])));
            return true;
        }

        /** Looks for a visible promotion chooser and clicks the wanted piece. null = no chooser found. */
        async function choosePromotion(letter, avoid) {
            const want = letter.toLowerCase();
            const nodes = Array.from(document.querySelectorAll('[class*="promotion" i] *, [id*="promotion" i] *, [class*="promo" i] *'));
            for (const n of nodes) {
                const r = n.getBoundingClientRect();
                if (r.width < 16 || r.height < 16 || r.bottom < 0 || r.right < 0) continue;
                const txt = [n.className && n.className.baseVal === undefined ? n.className : '', n.getAttribute('data-role'), n.getAttribute('data-piece'), n.getAttribute('aria-label'), n.getAttribute('alt'), n.getAttribute('title')].filter(Boolean).join(' ');
                const pc = pieceFromText(txt);
                if (pc && pc.toLowerCase() === want) {
                    const pt = {x: r.left + r.width / 2, y: r.top + r.height / 2};
                    if (await clickAt(pt, avoid)) return true;
                }
            }
            return null;
        }

        const stringOf = (b) => b.join('');
        /** Waits until the board shows the expected position (the page animates, so it may take a moment). */
        async function boardIs(expected, ms) {
            const want = stringOf(expected);
            const t0 = Date.now();
            while (Date.now() - t0 < ms) {
                await sleep(110);
                let r = null;
                try { r = readBoard(); } catch (e) { r = null; }
                if (r && stringOf(r.board) === want) return true;
            }
            return false;
        }

        /**
         * Plays from -> to. Returns {ok, how} or {ok:false, reason}.
         * @param rd        the board as it is now
         * @param promo     'q' / 'r' / 'b' / 'n' or '' (no promotion)
         * @param expected  the board after the move
         * @param avoid     an element that must not be clicked (our own window)
         */
        async function play(rd, from, to, promo, expected, avoid) {
            const a = squareCentre(rd, from), b = squareCentre(rd, to);
            if (!targetAt(a.x, a.y, avoid) || !targetAt(b.x, b.y, avoid)) {
                return {ok: false, reason: 'The helper window (or something else) covers the board. Drag the window away from the board.'};
            }
            const attempts = [
                ['click', async () => (await clickAt(a, avoid)) && (await sleep(120 + Math.random() * 120), await clickAt(b, avoid))],
                ['drag', async () => dragAt(a, b, avoid)],
                ['tap', async () => (await tapAt(a, avoid)) && (await sleep(150), await tapAt(b, avoid))]
            ];
            const before = stringOf(rd.board);
            let first = true;
            for (const [name, run] of attempts) {
                if (!first) {                                                  // a slow page: the board may have changed already, so no more clicks
                    let now = null;
                    try { now = readBoard(); } catch (e) { now = null; }
                    if (now && stringOf(now.board) !== before) return {ok: true, how: 'the board changed'};
                }
                first = false;
                let sent = false;
                try {
                    sent = await run();
                } catch (e) {
                    sent = false;
                }
                if (!sent) continue;
                if (promo) {
                    await sleep(260);
                    const got = await choosePromotion(promo, avoid);
                    if (got === null && promo !== 'q') return {ok: false, reason: 'The promotion piece could not be chosen on this page. Pick it yourself.'};
                }
                if (await boardIs(expected, 1100)) return {ok: true, how: name};
            }
            return {ok: false, reason: 'The page did not accept the clicks. Play the move yourself (the arrow shows it).'};
        }

        return {play, squareCentre, targetAt};
    })();

    // ====================================================================== the Rooksy font (Papyrus, subset to Latin letters, digits and punctuation)
    const FONT_B64 = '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';
    const ensureFont = () => {                               // @font-face has to live in the page itself; a few sites block data: fonts, then the fallback fonts are used
        try {
            if (document.getElementById('rooksy-font')) return;
            const st = document.createElement('style');
            st.id = 'rooksy-font';
            st.textContent = '@font-face{font-family:"Rooksy Papyrus";src:url(data:font/ttf;base64,' + FONT_B64 + ') format("truetype");font-display:swap}';
            (document.head || document.documentElement).appendChild(st);
        } catch (e) { /* the window still works with the fallback fonts */ }
    };
    const ICON_B64 = 'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEzElEQVR42u1av0tjSxT+ZubeQIQYQ9YVGwNBVGL2rQHdV4gb97Xa+KOwUBTxD3jbuWCjCHZiKaiN2IiN/guWNvGBjY02Woa8JSomd+bOK3Tu5nqzvNU7MVm8BwaSm8OcyTfnfOfMmUsASLxhoXjjEgAQABAAEAAQABAAEAAQABAA8FbF0DEJIQSEEM9zKSWklL+k+1z9arovWvtbPwz58gBKKWzbRiaTwfr6OoQQoJRCCAHDMHB0dISNjQ0wxgAAQghMT09jYWEBlmU5zznnME0TOzs72Nvbc+nPzs5ibm4OnHMwxmDbNhhj+Pr1b5ye/uOsoS4AKNdsbW3F8PCw5/fLy0uXHgB0dXUhm81Wne/4+Nij39PTU3XuePydR7duHGBZFoQQjgeoHS2VSjAMA4bxw0y5VIYQApZlOc+Vfrlc9uqX3frKAzjnjUWCym0ppZBSgjGG+/t7cM5di729u3W5siI0xhhub289+nd3dy79SlsNA0A1bpBSIpvNYm1tzRXTg4ODkFKCUurRHxsbQ1tbm0t/aGjIo6/D9V0Z5aWDMSYByL++fJG2bUvOubRt2xk/k0qd5+orG9nPn11reOnQ4gFmKARCiCcvCyE8DE0p9ezmc/SllCCEwAyF6h8C6g9fXV05BGZZlmvBT11VSgkhxP9mlmr6tm3DMAyUy2VcX19XBf1VQwCApJRKAHJifEK+lkxMTLhs+xlaKkHGGIQQmJmZwdTUlMPqOkUIAUII9vf3sbu769hsmFLYb0VWL1va0qBKVc3NzVhaWoJhGN74JBWYS/UdII8fJKTzWe2LlA+8YFkWVldXUSwWtcS9Ng54ygeMMZnL5bTH/cnJiaSUaol77Wmw0jU551heXsbW1pbDD35jHwBWVlZc1aMuqdlxOB5/h+/f//Udq5RSRKNR5PP5mvBJTfsBk5OTiEQisG37IWcrg4/FjPSYrmAD+fDnb25ucHBwUFNSlbp5AIBMJBLa4j+ZTGrL+zXlgMpKrrunG7ZteyrD58Z/KBTChw8fcHFxofUAVLOmqFrkQP+AU8erM/5zB2MMlFL8+emT9hNgzQBQOXpgYEAbmP2Pc9Wi0KK6d18IAdM0kU6nHRb3C0AqlUI4HHbItKEBAIBEIoGOjg6H7f02Vtrb29HZ2VmTMNAKgNrtPz5+hGmazgHGj3DOQSlFX1+fb496FQ54IMB+Fx/okP7HORuaAxRJZTIZbe6q5lAeoJsIqc74t20b4XAYvb292gBQLp9KpRCNRrUToaETACklEokE2t6/h2VZ2naMc46WlhYkk0nkcjnn9qmhAFCMPTIyoq1h+VRGR0dxenraeB6gmh+xWAyxWAybm5u+UyDBj8OSmqupqQnxeByFQgGGYWi5HfJ9GtTVma2XbUPHAubn5zE+Pg7GGAzDqEnNrjyBCw7BBQ4PD7G9va0FBF+3Qt8Wv8l6yeLiou/boReHgEL+7OwM3d3dzv39a4h6/+D8/BzpdNqXF/gmwWpX2rUW0zQBAKVSqf5ZoFAoIJ/PO+8GvIaoK7JCoVD/LBCJRH7B9SvMEPLQ7PfG1OPzyiX9fHmEEHDOUSwWG7cp+juI7xCoVcp7bgcq8IBG6gcEAAQABAAEAAQABAAEAAQABAAEADS+/AcvG8DCDOg8lwAAAABJRU5ErkJggg==';                    // the Rooksy logo (64 px) for the window title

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


    // ====================================================================== the main loop
    const tracker = new PositionTracker();
    const meter = new Meter();
    const seen = new Map();                                   // position -> how often it was seen (for "Avoid draws")
    const S = {
        job: 0, stableSig: '', stableCount: 0, actedSig: '', lastPos: '', mounted: false, closed: false, lastRd: null, lostSince: 0,
        everFound: false, expectBoard: null, expectAcc: null, mine: 'w', turn: null, guessed: false, trail: [], thinking: false, thinkMsg: ''
    };
    const sideName = (c) => (c === 'w' ? 'White' : 'Black');

    function debugLines() {
        const rd = S.lastRd;
        const out = [];
        out.push('Reader: ' + (rd ? rd.kind + ', board at the bottom: ' + sideName(rd.bottom) : 'no board') + ' · I am ' + sideName(S.mine) + ' · turn: ' + (S.turn ? sideName(S.turn) : '?') + (S.guessed ? ' (guessed)' : ''));
        out.push(SF_NAME + ': ' + (Engines.sf.note || 'not started yet'));
        out.push(PAT_NAME + ': ' + (Engines.pat.note || 'not started yet'));
        out.push('Accuracy of my moves so far: ' + (meter.n ? meter.mean().toFixed(1) + ' % over ' + meter.n + ' moves' : 'no move yet') + ' (Human-Like keeps it at ' + ACC.LOW + '-' + ACC.HIGH + ' %)');
        for (const t of S.trail) out.push('! ' + t);
        return out;
    }

    function updateDebug() {
        panel.setDebug(debugLines());
        if (S.thinking) {
            const n = Engines.sf.state === 'loading' ? Engines.sf.note : (Engines.pat.state === 'loading' ? Engines.pat.note : '');
            panel.setStatus(S.thinkMsg + (n ? '\n' + n : ''));
        }
    }
    Engines.onChange = updateDebug;
    panel.getFen = () => S.lastFen || '';

    function say(text, move, warn) {
        S.thinking = false;
        S.lastText = text;
        S.lastMove = move;
        panel.setStatus(text, move, warn);
        updateDebug();
    }
    /** Adds a line about Auto move under the move that is already shown. */
    function sayAuto(line, warn) {
        if (S.lastText && S.lastText.indexOf(line) >= 0) return;
        S.lastText = (S.lastText ? S.lastText + '\n' : '') + line;
        panel.setStatus(S.lastText, S.lastMove, warn);
    }
    /** The "Auto move: played" line of a move that was played a moment ago (the new position is often shown before the check finishes). */
    const autoNoteText = () => (S.autoNote && Date.now() - S.autoNote.t < 20000 ? '\n' + S.autoNote.text : '');

    /**
     * Auto move: after a suggestion for MY turn it waits a moment (a human-like random time when Human-Like is on), checks that the board is
     * still the same, then plays the move and checks that the board really changed. One try for each position.
     */
    function maybeAutoMove(my, sig, ctx, res, mv, obs) {
        if (!settings.automove || !settings.enabled || S.closed) return;
        if (obs.turn !== S.mine) return;                                                       // never for the opponent's turn
        if (S.guessed) {
            sayAuto('Auto move waits: I am not sure whose turn it is. Set "My piece" to White or Black.', true);
            return;
        }
        const key = sig + obs.turn;
        if (S.autoKey === key) return;
        S.autoKey = key;
        const wait = settings.human ? 700 + Math.random() * 1500 : 150 + Math.random() * 250;
        sayAuto('Auto move: playing in ' + (wait / 1000).toFixed(1) + ' s…');
        setTimeout(async () => {
            if (my !== S.job || S.closed || !settings.automove || !settings.enabled) return;
            let rd = null;
            try { rd = readBoard(); } catch (e) { rd = null; }
            if (!rd || rd.board.join('') !== sig) {
                sayAuto('Auto move stopped: the board changed.', true);
                return;
            }
            const promo = res.move.length > 4 ? res.move[4] : '';
            const expected = applyUci(ctx.board, res.move);
            S.autoBusy = true;
            let r;
            try {
                r = await automove.play(rd, mv.from, mv.to, promo, expected, panel.host);
            } catch (e) {
                r = {ok: false, reason: 'Auto move failed: ' + errText(e)};
            }
            S.autoBusy = false;
            if (S.closed) return;
            if (r.ok) {
                // the page usually showed the new position already ("Waiting for the opponent"): the line is added under that text
                const line = 'Auto move: played (' + r.how + ').';
                S.autoNote = {t: Date.now(), text: line};
                const cur = S.lastRd;
                if (my === S.job || (cur && cur.board.join('') === expected.join(''))) sayAuto(line);
            } else if (my === S.job) {
                sayAuto('Auto move: ' + r.reason, true);
            }
        }, wait);
    }

    function analyze(rd, obs) {
        const my = ++S.job;
        S.autoNote = null;
        S.thinking = true;
        S.thinkMsg = 'Thinking…';
        panel.setStatus(S.thinkMsg);
        const ctx = {
            fen: obs.fen, board: rd.board.slice(), turn: obs.turn, seen, meter,
            opts: {think: settings.think, elo: eloNumber(), human: settings.human, aggressive: settings.aggressive, fastMate: settings.fastMate, avoidDraws: settings.avoidDraws}
        };
        const sig = rd.board.join('');
        decide(ctx).then((res) => {
            if (my !== S.job || S.closed) return;
            S.trail = res.trail || [];
            const mv = parseUci(res.move);
            const pc = mv ? ctx.board[mv.from] : '.';
            if (!mv || pc === '.' || colorOf(pc) !== obs.turn) {
                say('The engine answered with a move that does not fit the board (' + res.move + '). The page may have changed; trying again on the next move.', null, true);
                return;
            }
            const cur = S.lastRd;
            if (cur && cur.board.join('') === sig) overlay.show(cur.el, cur.flipped, mv.from, mv.to);
            S.expectBoard = applyUci(ctx.board, res.move);
            S.expectAcc = res.accuracy;
            const evalLine = evalText(res.cp, res.mate, obs.turn);
            say([res.note, evalLine, res.engine ? 'Engine: ' + res.engine : ''].filter(Boolean).join('\n') + (S.guessed ? '\n(Whose turn it is was guessed.)' : ''), describeMove(ctx.board, mv));
            maybeAutoMove(my, sig, ctx, res, mv, obs);
        }).catch((e) => {
            if (my !== S.job || S.closed) return;
            say('No answer: ' + errText(e), null, true);
        });
    }

    function onPosition(rd, fresh) {
        overlay.clear();
        S.job++;
        const obs = tracker.observe(rd.board, rd.last, rd.bottom);
        S.mine = settings.side === 'auto' ? rd.bottom : settings.side;
        S.lastFen = obs ? obs.fen : '';
        if (!obs) {
            S.turn = null;
            say('Waiting: the position on the page does not look like a real position (a piece may be in the air).', null, true);
            return;
        }
        S.turn = obs.turn;
        S.guessed = obs.turnGuessed;
        const key = rd.board.join('') + obs.turn;
        if (fresh) {
            if (sameBoard(rd.board, START_BOARD)) {                    // a new game
                meter.reset();
                seen.clear();
                S.expectBoard = null;
            }
            if (S.expectBoard && sameBoard(S.expectBoard, rd.board) && S.expectAcc !== null && S.expectAcc !== undefined) meter.add(S.expectAcc);
            S.expectBoard = null;
            if (S.lastPos !== key) seen.set(key, (seen.get(key) || 0) + 1);
            S.lastPos = key;
        }
        if (!settings.enabled) {
            say('The helper is OFF.');
            return;
        }
        if (!settings.both && obs.turn !== S.mine) {
            say('Waiting for the opponent…\nYou play ' + sideName(S.mine) + ', it is ' + sideName(obs.turn) + "'s turn." + (obs.turnGuessed ? '\n(Whose turn it is was guessed. If that is wrong, set "My piece".)' : '') + autoNoteText());
            return;
        }
        analyze(rd, obs);
    }

    function tick() {
        if (S.closed) return;
        S.polls = (S.polls || 0) + 1;
        let delayMs = S.everFound ? 150 : Math.min(8000, 1500 + S.polls * 400);          // a page without a board is looked at less and less often
        try {
            if (document.hidden) {
                delayMs = 1000;
            } else {
                const rd = readBoard();
                if (!rd) {
                    if (S.everFound) {
                        if (!S.lostSince) S.lostSince = Date.now();
                        if (Date.now() - S.lostSince > 1500 && overlay.shown()) overlay.clear();
                        if (Date.now() - S.lostSince > 6000) {
                            if (!S.notFoundShown) {
                                S.notFoundShown = true;
                                S.job++;
                                say('The board is not visible on this page right now.');
                            }
                            delayMs = 600;
                        }
                    }
                } else {
                    S.lostSince = 0;
                    S.notFoundShown = false;
                    if (!S.mounted && !boardIsSane(rd.board)) {                   // something that only looks like a board (an advert, a picture): stay hidden
                        setTimeout(tick, 3000);
                        return;
                    }
                    if (!S.mounted) {
                        S.mounted = true;
                        S.everFound = true;
                        panel.mount();
                        panel.setStatus('Board found. Starting the engine…');
                        Engines.get(settings.aggressive ? 'pat' : 'sf').catch(() => {});
                    }
                    S.lastRd = rd;
                    const sig = rd.board.join('') + (rd.flipped ? 'f' : 'n');
                    if (sig !== S.stableSig) {
                        S.stableSig = sig;
                        S.stableCount = 1;
                    } else {
                        S.stableCount++;
                    }
                    if (S.stableCount >= 2 && sig !== S.actedSig) {
                        const fresh = !S.forceAgain;
                        S.forceAgain = false;
                        S.actedSig = sig;
                        onPosition(rd, fresh);
                    }
                }
            }
        } catch (e) {
            panel.setStatus('A small error in the helper: ' + errText(e), null, true);
        }
        setTimeout(tick, delayMs);
    }

    panel.onChange = () => {                                         // a setting changed: look at the position again with the new setting
        S.actedSig = '';
        S.forceAgain = true;
        if (!settings.enabled) overlay.clear();
        if (settings.aggressive) Engines.get('pat').catch(() => {});
        updateDebug();
    };
    panel.onClose = () => {
        S.closed = true;
        S.job++;
        overlay.clear();
        overlay.host.remove();
        for (const k of ['sf', 'pat']) if (Engines[k].engine) Engines[k].engine.terminate();
    };

    try {
        if (window.__rooksyDebug && typeof window.__rooksyDebug === 'object') window.__rooksyDebug.readBoard = readBoard;      // for the tests
    } catch (e) { /* not available */ }

    if (window.top !== window.self) {                                // inside a frame: only act when this frame holds a chess board
        setTimeout(tick, 2500);
    } else {
        setTimeout(tick, 1200);
    }
})();
