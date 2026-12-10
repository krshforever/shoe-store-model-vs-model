/* KINETIQ — procedural inline-SVG shoe art. 100% offline, no image files. */
(function () {
  'use strict';
  var uid = 0;

  function isHex(h) { return typeof h === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h); }
  function toRgb(hex) {
    if (!isHex(hex)) { return [200, 200, 200]; }
    var h = hex.replace('#', '');
    if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function toHex(rgb) {
    return '#' + rgb.map(function (n) {
      var v = Math.max(0, Math.min(255, Math.round(n)));
      return ('0' + v.toString(16)).slice(-2);
    }).join('');
  }
  function mix(hex, target, amount) {
    var a = toRgb(hex);
    return toHex([a[0] + (target[0] - a[0]) * amount, a[1] + (target[1] - a[1]) * amount, a[2] + (target[2] - a[2]) * amount]);
  }
  function lighten(hex, amt) { return mix(hex, [255, 255, 255], amt / 100); }
  function shade(hex, amt) { return mix(hex, [0, 0, 0], Math.abs(amt) / 100); }
  function alpha(hex, a) {
    var c = toRgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function path(d, fill, extra) {
    return '<path d="' + d + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>';
  }

  function defs(id, c) {
    return '<defs>' +
      '<linearGradient id="' + id + '-main" x1="0" y1="0" x2=".25" y2="1">' +
        '<stop offset="0" stop-color="' + lighten(c.main, 16) + '"/>' +
        '<stop offset=".55" stop-color="' + c.main + '"/>' +
        '<stop offset="1" stop-color="' + shade(c.main, 11) + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + '-sole" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="' + lighten(c.sole, 14) + '"/>' +
        '<stop offset=".72" stop-color="' + c.sole + '"/>' +
        '<stop offset="1" stop-color="' + shade(c.sole, 12) + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + '-acc" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + lighten(c.accent, 8) + '"/>' +
        '<stop offset="1" stop-color="' + shade(c.accent, 5) + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="' + id + '-shadow">' +
        '<stop offset="0" stop-color="#000" stop-opacity=".48"/>' +
        '<stop offset=".62" stop-color="#000" stop-opacity=".16"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="' + id + '-glow">' +
        '<stop offset="0" stop-color="' + c.accent + '" stop-opacity=".9"/>' +
        '<stop offset=".45" stop-color="' + c.accent + '" stop-opacity=".28"/>' +
        '<stop offset="1" stop-color="' + c.accent + '" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="' + id + '-fade" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".34"/>' +
        '<stop offset=".55" stop-color="#fff" stop-opacity=".06"/>' +
        '<stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
      '</linearGradient>' +
    '</defs>';
  }

  function commonFoot(c, id) {
    return '<ellipse cx="242" cy="264" rx="158" ry="17" fill="url(#' + id + '-shadow)"/>';
  }

  function eyelets(x, y, n, c, gapX, gapY) {
    var s = '<g fill="' + alpha(c.detail, .8) + '">';
    for (var i = 0; i < n; i++) {
      s += '<circle cx="' + (x + i * gapX) + '" cy="' + (y + i * gapY) + '" r="2.6"/>';
    }
    return s + '</g>';
  }

  function spark(x, y, size, color, op) {
    return '<g stroke="' + color + '" stroke-width="2" stroke-linecap="round" opacity="' + (op || .8) + '">' +
      '<path d="M' + x + ' ' + (y - size) + 'v' + (size * 2) + '"/><path d="M' + (x - size) + ' ' + y + 'h' + (size * 2) + '"/></g>';
  }

  function runner(c, id) {
    var s = [];
    // upper body
    s.push(path('M86 203 C80 185 84 162 97 147 C110 132 128 127 142 137 C154 146 158 160 165 171 C178 189 199 196 230 199 C288 204 344 198 369 199 C378 200 382 204 380 210 C377 216 362 218 342 218 L118 218 C99 218 89 212 86 203 Z', 'url(#' + id + '-main)'));
    // inner collar
    s.push(path('M108 143 C114 131 130 127 140 135 C147 141 146 149 136 153 C123 158 110 152 108 143 Z', alpha(c.detail, .92)));
    s.push('<path d="M112 143 C118 136 129 134 136 139" fill="none" stroke="' + alpha(c.sole, .55) + '" stroke-width="3" stroke-linecap="round"/>');
    // heel counter
    s.push(path('M86 203 C83 186 87 167 96 152 C100 162 103 174 105 187 L107 216 L97 216 C91 212 88 208 86 203 Z', shade(c.main, 20)));
    // toe cap
    s.push(path('M295 200 C324 197 350 197 368 199 C376 200 379 204 377 209 C373 215 360 217 342 217 L295 215 Z', 'url(#' + id + '-acc)'));
    // sweeping accent
    s.push(path('M101 207 C133 199 160 186 184 161 C192 152 202 148 211 152 C206 170 192 186 171 197 C150 208 124 212 101 211 Z', 'url(#' + id + '-acc)'));
    // quarter shading
    s.push(path('M142 137 C153 146 157 160 165 171 C169 178 175 184 184 189 C161 195 137 199 116 199 C113 178 120 155 142 137 Z', alpha(lighten(c.main, 8), .28)));
    // heel tab
    s.push('<rect x="90" y="155" width="9" height="22" rx="4.5" fill="' + alpha(c.accent, .95) + '"/>');
    // tongue hint
    s.push(path('M168 194 C181 184 199 178 218 178 L231 189 C206 195 185 203 168 212 Z', shade(c.main, 9)));
    // lace panel line
    s.push('<path d="M176 192 C194 186 214 181 236 180" fill="none" stroke="' + alpha(c.detail, .35) + '" stroke-width="1.6" stroke-dasharray="4 4"/>');
    // laces
    s.push('<g stroke="' + alpha(c.detail, .92) + '" stroke-width="5" stroke-linecap="round">' +
      '<path d="M184 191 L207 179"/><path d="M197 193 L220 181"/><path d="M210 195 L233 183"/><path d="M223 197 L246 185"/></g>');
    s.push(eyelets(183, 192, 4, c, 13, 1.7));
    // sole
    s.push(path('M70 202 C58 211 60 223 76 232 C108 247 180 251 250 250 C316 249 372 242 390 232 C404 224 408 214 400 206 C395 201 386 200 374 201 C318 205 246 205 192 199 C154 195 112 187 90 188 C81 189 75 195 70 202 Z', 'url(#' + id + '-sole)'));
    s.push(path('M74 228 C96 245 150 252 240 252 C320 252 372 246 394 234 C404 228 408 220 405 214 C410 224 404 235 388 242 C350 256 190 258 112 242 C92 238 78 232 74 228 Z', alpha(c.detail, .93)));
    s.push('<path d="M96 210 C176 220 300 221 388 206" fill="none" stroke="' + alpha(c.accent, .85) + '" stroke-width="2.6" stroke-linecap="round"/>');
    // tread cuts
    s.push('<g fill="' + alpha(c.sole, .34) + '">' +
      '<rect x="112" y="243" width="26" height="7" rx="3.5"/><rect x="154" y="246" width="26" height="7" rx="3.5"/>' +
      '<rect x="196" y="247" width="26" height="7" rx="3.5"/><rect x="238" y="247" width="26" height="7" rx="3.5"/>' +
      '<rect x="280" y="246" width="26" height="7" rx="3.5"/><rect x="322" y="243" width="26" height="7" rx="3.5"/></g>');
    // vents
    s.push('<g fill="' + alpha(c.detail, .45) + '"><circle cx="316" cy="188" r="2.2"/><circle cx="328" cy="186" r="2.2"/><circle cx="340" cy="185" r="2.2"/></g>');
    // highlights
    s.push('<path d="M103 150 C112 137 128 132 139 140" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>');
    s.push('<path d="M352 202 C366 201 376 203 378 208" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2.4" stroke-linecap="round"/>');
    // mark
    s.push('<g opacity=".95"><circle cx="343" cy="177" r="4.4" fill="' + c.accent + '"/><rect x="326" y="174.5" width="12" height="2.2" rx="1.1" fill="' + alpha(c.detail, .6) + '"/></g>');
    return s.join('');
  }

  function street(c, id) {
    var s = [];
    // upper
    s.push(path('M88 204 C82 184 82 158 90 136 C98 114 116 106 130 116 C142 125 145 143 147 160 C151 179 164 192 186 200 C226 214 300 212 354 204 C374 201 386 206 388 217 C389 225 380 231 364 233 L120 233 C101 233 92 222 88 204 Z', 'url(#' + id + '-main)'));
    // collar
    s.push(path('M95 135 C101 116 118 111 130 120 C138 126 136 137 126 142 C112 149 98 146 95 135 Z', alpha(c.detail, .9)));
    s.push('<path d="M99 134 C105 121 118 117 127 123" fill="none" stroke="' + alpha(c.sole, .5) + '" stroke-width="3" stroke-linecap="round"/>');
    // heel counter
    s.push(path('M88 204 C86 184 88 158 94 136 L116 141 C113 161 115 181 121 196 C127 211 139 223 158 232 L138 233 C110 230 92 220 88 204 Z', shade(c.main, 18)));
    // padded ankle collar
    s.push('<path d="M104 148 C114 143 127 144 135 152 L132 162 C122 156 111 156 103 160 Z" fill="' + alpha(lighten(c.main, 16), .5) + '"/>');
    // accent quarter panel
    s.push(path('M156 170 C178 190 209 201 247 204 L262 220 L164 228 C151 213 147 191 156 170 Z', 'url(#' + id + '-acc)'));
    // toe guard
    s.push(path('M314 205 C342 202 366 204 378 210 C384 214 382 222 373 227 C360 233 336 233 315 229 L306 228 Z', alpha(c.accent, .96)));
    // eyestay
    s.push(path('M168 166 C188 185 214 196 244 201 L252 211 L168 215 C160 199 160 181 168 166 Z', alpha(shade(c.main, 22), .9)));
    // laces (criss-cross)
    s.push('<g stroke="' + alpha(c.detail, .94) + '" stroke-width="4.4" stroke-linecap="round">' +
      '<path d="M182 176 L204 195"/><path d="M204 172 L181 196"/><path d="M199 168 L221 189"/><path d="M221 164 L198 190"/><path d="M216 160 L239 181"/><path d="M239 156 L216 182"/></g>');
    // sole
    s.push(path('M68 217 C62 228 72 243 92 250 C130 261 340 259 392 247 C414 242 420 228 410 218 C404 211 392 210 380 212 C330 220 250 227 180 225 C140 224 108 219 94 213 C82 208 72 209 68 217 Z', 'url(#' + id + '-sole)'));
    s.push(path('M78 238 C100 252 160 258 240 258 C320 258 380 252 402 240 C414 233 418 224 414 218 C416 230 404 243 384 250 C340 262 150 264 100 250 C86 246 78 242 78 238 Z', alpha(c.detail, .95)));
    s.push('<path d="M84 218 C160 229 300 229 402 214" fill="none" stroke="' + alpha(c.accent, .9) + '" stroke-width="3" stroke-linecap="round"/>');
    // tread cuts
    s.push('<g fill="' + alpha(c.sole, .32) + '">' +
      '<rect x="112" y="246" width="30" height="9" rx="4.5"/><rect x="160" y="249" width="30" height="9" rx="4.5"/>' +
      '<rect x="208" y="250" width="30" height="9" rx="4.5"/><rect x="256" y="249" width="30" height="9" rx="4.5"/>' +
      '<rect x="304" y="247" width="30" height="9" rx="4.5"/><rect x="352" y="243" width="28" height="9" rx="4.5"/></g>');
    // stitching on shaft
    s.push('<path d="M99 160 C107 158 116 159 123 164" fill="none" stroke="' + alpha(c.detail, .3) + '" stroke-width="1.6" stroke-dasharray="3 4"/>');
    s.push('<path d="M102 178 C112 176 122 178 130 184" fill="none" stroke="' + alpha(c.detail, .25) + '" stroke-width="1.6" stroke-dasharray="3 4"/>');
    // details
    s.push('<rect x="307" y="181" width="16" height="4" rx="2" fill="' + alpha(c.detail, .55) + '"/>');
    s.push('<circle cx="341" cy="183" r="3.4" fill="' + c.accent + '"/>');
    s.push('<path d="M100 119 C108 109 123 109 129 118" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.6" stroke-linecap="round"/>');
    // heel tab loop
    s.push('<path d="M92 133 C90 126 94 119 101 117" fill="none" stroke="' + alpha(c.detail, .7) + '" stroke-width="4" stroke-linecap="round"/>');
    return s.join('');
  }

  function court(c, id) {
    var s = [];
    // upper
    s.push(path('M88 202 C86 187 93 170 110 160 C140 143 180 134 222 138 C268 142 312 160 344 180 C356 188 368 194 379 199 C387 202 386 208 378 209 L108 215 C97 215 89 210 88 202 Z', 'url(#' + id + '-main)'));
    // collar opening
    s.push(path('M111 162 C119 150 136 145 147 152 C154 157 151 164 141 168 C127 173 114 169 111 162 Z', alpha(c.detail, .9)));
    // heel accent panel
    s.push(path('M88 202 C87 188 92 173 103 163 L121 169 C111 180 107 195 109 214 L96 214 C91 212 89 207 88 202 Z', 'url(#' + id + '-acc)'));
    // quarter panel seam shading
    s.push(path('M158 154 C190 147 226 149 260 159 C236 175 208 186 176 192 C169 179 164 166 158 154 Z', alpha(lighten(c.main, 9), .3)));
    // diagonal eyestay
    s.push(path('M190 173 C232 180 272 184 312 183 L316 193 C272 195 230 190 190 182 Z', alpha(shade(c.main, 14), .55)));
    // accent midfoot stripe
    s.push(path('M176 196 C226 199 278 197 324 191 L326 199 C278 205 226 207 176 204 Z', alpha(c.accent, .95)));
    // toe mudguard
    s.push(path('M312 200 C340 198 362 199 375 203 C383 206 382 212 373 215 C357 219 334 220 312 218 Z', alpha(c.accent, .96)));
    // laces
    s.push('<g stroke="' + alpha(c.detail, .92) + '" stroke-width="4.4" stroke-linecap="round">' +
      '<path d="M196 180 L236 174"/><path d="M203 187 L243 181"/><path d="M210 194 L250 188"/></g>');
    s.push(eyelets(194, 181, 3, c, 7, 6.6));
    // perforations
    s.push('<g fill="' + alpha(c.detail, .4) + '">' +
      '<circle cx="302" cy="174" r="1.9"/><circle cx="311" cy="172" r="1.9"/><circle cx="320" cy="171" r="1.9"/>' +
      '<circle cx="306" cy="181" r="1.9"/><circle cx="315" cy="179" r="1.9"/><circle cx="324" cy="178" r="1.9"/></g>');
    // sole
    s.push(path('M72 208 C68 214 71 222 78 228 C88 237 104 242 122 242 L378 242 C394 242 405 237 409 228 C412 220 409 210 400 207 C396 205 390 204 382 205 L106 212 C92 213 80 212 72 208 Z', 'url(#' + id + '-sole)'));
    // outsole
    s.push(path('M76 230 C92 239 112 243 132 243 L376 243 C394 243 405 238 411 229 C413 234 410 240 404 244 C394 250 380 251 364 251 L114 251 C96 251 82 245 76 236 Z', alpha(c.detail, .92)));
    // pivot plate
    s.push('<ellipse cx="330" cy="226" rx="24" ry="8" fill="none" stroke="' + alpha(c.detail, .28) + '" stroke-width="3"/>');
    s.push('<path d="M94 217 L382 213" fill="none" stroke="' + alpha(c.accent, .8) + '" stroke-width="2.4" stroke-linecap="round"/>');
    // tread cuts
    s.push('<g fill="' + alpha(c.sole, .28) + '">' +
      '<rect x="120" y="245" width="24" height="4" rx="2"/><rect x="170" y="246" width="24" height="4" rx="2"/>' +
      '<rect x="220" y="246" width="24" height="4" rx="2"/><rect x="270" y="246" width="24" height="4" rx="2"/>' +
      '<rect x="320" y="246" width="24" height="4" rx="2"/></g>');
    // highlight + mark
    s.push('<path d="M112 163 C122 153 137 149 147 155" fill="none" stroke="#fff" stroke-opacity=".33" stroke-width="2.8" stroke-linecap="round"/>');
    s.push('<g opacity=".9"><rect x="338" y="187" width="20" height="3" rx="1.5" fill="' + alpha(c.detail, .5) + '"/><circle cx="363" cy="188.5" r="3.2" fill="' + c.accent + '"/></g>');
    return s.join('');
  }

  function boot(c, id) {
    var s = [];
    // upper
    s.push(path('M98 208 C92 188 90 156 94 126 C96 108 108 98 122 98 C138 98 146 112 148 128 L153 166 C158 188 174 200 200 207 C246 220 314 218 366 209 C382 206 392 211 394 221 L392 229 C370 236 310 240 254 240 L130 240 C112 240 102 228 98 208 Z', 'url(#' + id + '-main)'));
    // collar
    s.push(path('M95 124 C99 105 111 96 124 97 C138 98 147 110 147 126 C137 131 124 132 113 129 C104 127 98 126 95 124 Z', alpha(c.detail, .93)));
    s.push('<path d="M100 121 C105 108 116 101 125 103" fill="none" stroke="' + alpha(c.sole, .5) + '" stroke-width="3" stroke-linecap="round"/>');
    // shaft shading + heel panel
    s.push(path('M94 126 C96 148 99 174 103 190 C109 213 122 229 141 237 L130 240 C111 239 101 227 98 208 C93 184 91 153 94 126 Z', shade(c.main, 22)));
    s.push(path('M128 100 C140 103 146 113 147 126 C143 155 143 183 153 203 C164 222 184 232 212 238 L252 240 L200 240 C140 236 109 218 103 186 C98 154 102 121 128 100 Z', alpha(lighten(c.main, 8), .25)));
    // toe cap with layered look
    s.push(path('M316 216 C342 211 368 213 383 221 C390 225 388 231 379 234 C362 239 336 239 316 236 Z', 'url(#' + id + '-acc)'));
    // strap across shaft
    s.push('<g transform="rotate(-11 132 148)">' +
      '<rect x="98" y="139" width="66" height="17" rx="8.5" fill="url(#' + id + '-acc)"/>' +
      '<rect x="143" y="133" width="22" height="28" rx="5" fill="' + alpha(c.sole, .95) + '"/>' +
      '<rect x="149" y="139" width="10" height="16" rx="2" fill="' + alpha(c.detail, .55) + '"/>' +
      '</g>');
    // laces
    s.push('<g stroke="' + alpha(c.detail, .9) + '" stroke-width="4.2" stroke-linecap="round">' +
      '<path d="M164 177 L187 170"/><path d="M168 188 L191 181"/><path d="M172 199 L195 192"/></g>');
    s.push(eyelets(163, 177, 3, c, 3, 11));
    // sole — lugged
    s.push(path('M72 224 C62 236 76 252 100 258 C160 270 330 268 384 254 C408 248 414 235 406 225 C400 217 388 217 376 220 L110 226 C94 227 82 218 72 224 Z', 'url(#' + id + '-sole)'));
    // outsole + lugs
    s.push('<path d="M82 245 C112 259 190 265 262 265 C334 265 386 257 404 246 C408 252 402 262 386 267 C340 279 150 280 98 264 C86 260 80 253 82 245 Z" fill="' + alpha(c.detail, .94) + '"/>');
    s.push('<g fill="' + alpha(c.detail, .94) + '">' +
      '<rect x="104" y="260" width="24" height="12" rx="4"/><rect x="142" y="264" width="24" height="12" rx="4"/>' +
      '<rect x="180" y="266" width="24" height="12" rx="4"/><rect x="218" y="267" width="24" height="12" rx="4"/>' +
      '<rect x="256" y="267" width="24" height="12" rx="4"/><rect x="294" y="265" width="24" height="12" rx="4"/>' +
      '<rect x="332" y="261" width="24" height="12" rx="4"/><rect x="370" y="254" width="22" height="12" rx="4"/></g>');
    s.push('<path d="M86 227 C160 235 300 233 399 222" fill="none" stroke="' + alpha(c.accent, .85) + '" stroke-width="2.6" stroke-linecap="round"/>');
    // pull tab
    s.push('<path d="M95 118 C91 109 95 99 104 96" fill="none" stroke="' + alpha(c.accent, .95) + '" stroke-width="6" stroke-linecap="round"/>');
    // stitching
    s.push('<path d="M110 164 C121 163 131 165 139 171" fill="none" stroke="' + alpha(c.detail, .28) + '" stroke-width="1.6" stroke-dasharray="3 4"/>');
    s.push('<path d="M112 187 C124 186 134 188 143 194" fill="none" stroke="' + alpha(c.detail, .24) + '" stroke-width="1.6" stroke-dasharray="3 4"/>');
    // mark
    s.push('<circle cx="352" cy="195" r="4" fill="' + alpha(c.accent, .95) + '"/><rect x="332" y="192.5" width="14" height="2.2" rx="1.1" fill="' + alpha(c.detail, .5) + '"/>');
    s.push('<path d="M105 105 C112 101 121 102 126 108" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2.4" stroke-linecap="round"/>');
    return s.join('');
  }

  function concept(c, id) {
    var s = [];
    // glow under floating sole
    s.push('<ellipse cx="258" cy="262" rx="164" ry="34" fill="url(#' + id + '-glow)" opacity=".6"/>');
    // orbit ring behind
    s.push('<ellipse cx="243" cy="183" rx="176" ry="49" fill="none" stroke="' + alpha(c.accent, .28) + '" stroke-width="1.4" stroke-dasharray="1 11" transform="rotate(-7 243 183)"/>');
    // upper
    s.push(path('M92 198 C88 181 94 159 108 147 C124 133 142 132 154 144 C164 154 168 166 176 176 C190 192 212 198 240 200 C296 204 342 198 366 199 C377 200 381 205 378 212 C374 220 356 222 336 222 L116 222 C100 222 94 212 92 198 Z', 'url(#' + id + '-main)'));
    // collar
    s.push(path('M112 145 C120 135 135 134 143 143 C149 150 146 157 136 160 C124 163 114 155 112 145 Z', alpha(c.detail, .88)));
    // heel shell
    s.push(path('M92 198 C90 182 95 164 106 151 C108 163 109 177 110 190 L111 218 L101 218 C95 214 93 206 92 198 Z', shade(c.main, 25)));
    // accent sweep
    s.push(path('M102 207 C136 200 163 184 186 160 C195 151 206 148 216 154 C206 175 188 190 163 201 C142 210 120 213 102 211 Z', 'url(#' + id + '-acc)'));
    // translucent toe
    s.push(path('M300 203 C328 199 352 199 369 201 C376 203 378 208 374 213 C367 218 345 219 322 218 L298 216 Z', alpha(lighten(c.main, 30), .38)));
    // tongue
    s.push(path('M174 190 C188 181 206 176 225 176 L238 188 C212 194 190 202 173 210 Z', shade(c.main, 10)));
    // holo laces
    s.push('<g fill="none" stroke="' + c.accent + '" stroke-linecap="round" opacity=".95">' +
      '<path d="M178 186 C200 173 228 169 251 178" stroke-width="3"/>' +
      '<path d="M185 193 C207 181 233 178 255 187" stroke-width="2.2" opacity=".7"/>' +
      '<path d="M192 200 C213 189 237 186 257 194" stroke-width="1.4" opacity=".55"/></g>');
    s.push('<g fill="' + alpha(c.accent, .9) + '"><circle cx="178" cy="186" r="3"/><circle cx="251" cy="178" r="3"/><circle cx="257" cy="194" r="2.2"/></g>');
    // upper highlights
    s.push('<path d="M112 151 C121 140 134 138 142 146" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2.8" stroke-linecap="round"/>');
    s.push('<path d="M348 203 C360 201 370 202 374 207" fill="none" stroke="' + alpha(c.accent, .8) + '" stroke-width="2" stroke-linecap="round"/>');
    // floating sole
    s.push(path('M120 246 C160 239 260 237 350 240 C386 241 406 247 409 256 C412 265 398 272 372 275 C322 281 220 281 172 274 C146 270 128 263 122 257 C118 253 117 249 120 246 Z', 'url(#' + id + '-sole)'));
    s.push('<path d="M127 249 C190 241 312 238 400 248" fill="none" stroke="' + alpha(c.accent, .9) + '" stroke-width="2.8" stroke-linecap="round"/>');
    s.push('<path d="M132 262 C190 271 300 272 388 262" fill="none" stroke="' + alpha(c.detail, .4) + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="18 9"/>');
    // hover pods
    s.push('<g fill="' + c.accent + '" opacity=".9"><rect x="206" y="228" width="4" height="11" rx="2"/><rect x="262" y="226" width="4" height="11" rx="2"/><rect x="318" y="229" width="4" height="10" rx="2"/></g>');
    s.push('<g fill="' + alpha(c.accent, .5) + '"><circle cx="208" cy="242" r="2"/><circle cx="264" cy="240" r="2"/><circle cx="320" cy="242" r="2"/></g>');
    // particles
    s.push(spark(136, 120, 5, c.accent, .7));
    s.push(spark(392, 170, 4, c.accent, .6));
    s.push(spark(334, 148, 3, c.accent, .5));
    s.push('<g fill="' + alpha(c.accent, .65) + '"><circle cx="112" cy="170" r="2.2"/><circle cx="378" cy="228" r="2.4"/><circle cx="150" cy="235" r="1.8"/><circle cx="300" cy="122" r="1.8"/></g>');
    // mark
    s.push('<circle cx="340" cy="186" r="3.6" fill="' + c.accent + '"/><rect x="324" y="184" width="11" height="2" rx="1" fill="' + alpha(c.detail, .6) + '"/>');
    return s.join('');
  }

  function render(product, colorIndex, opts) {
    opts = opts || {};
    var ci = ((colorIndex || 0) % product.colors.length + product.colors.length) % product.colors.length;
    var c = product.colors[ci];
    var id = 'kq' + (++uid);
    var body;
    switch (product.silhouette) {
      case 'street': body = street(c, id); break;
      case 'court': body = court(c, id); break;
      case 'boot': body = boot(c, id); break;
      case 'concept': body = concept(c, id); break;
      default: body = runner(c, id);
    }
    var viewBox = opts.crop ? '20 70 420 230' : '0 0 460 300';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '" class="shoe-svg" role="img" aria-label="' +
      esc(product.name + ' in ' + c.name + ', ' + product.category + ' shoe') + '"' + (opts.decorative ? ' aria-hidden="true"' : '') + '>' +
      defs(id, c) + commonFoot(c, id) + body + '</svg>';
  }

  window.ShoeArt = { render: render, lighten: lighten, shade: shade };
})();
