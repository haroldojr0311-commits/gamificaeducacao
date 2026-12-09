/* Codificadores de protocolos infravermelhos -> padrão de pulsos (µs, começa ligado). */
(function () {
  const tog = { RC5: 0, RC6: 0 };
  const merge = lv => { // lv: lista [nivel(1/0), dur]; junta iguais e começa no ligado
    const o = [];
    let last = -1;
    for (const [l, d] of lv) {
      if (!o.length && l === 0) continue;
      if (l === last) o[o.length - 1] += d; else { o.push(d); last = l; }
    }
    if (last === 0) o.pop();
    return o;
  };
  const pulses = (bytes, lead, mark, s0, s1) => {
    const p = lead.slice();
    for (const b of bytes) for (let i = 0; i < 8; i++) p.push(mark, (b >> i) & 1 ? s1 : s0);
    p.push(mark);
    return p;
  };
  function nec(a, c, ext) {
    const by = ext ? [a & 255, (a >> 8) & 255, c & 255, (c >> 8) & 255]
                   : [a & 255, ~a & 255, c & 255, ~c & 255];
    return [38000, pulses(by, [9000, 4500], 560, 560, 1690)];
  }
  function samsung(a, c) {
    return [38000, pulses([a & 255, a & 255, c & 255, ~c & 255], [4500, 4500], 560, 560, 1690)];
  }
  function sirc(a, c, nb) {
    const bits = [];
    for (let i = 0; i < 7; i++) bits.push((c >> i) & 1);
    for (let i = 0; i < nb; i++) bits.push((a >> i) & 1);
    let fr = [2400, 600];
    bits.forEach(b => fr.push(b ? 1200 : 600, 600));
    fr.pop();
    const len = fr.reduce((s, v) => s + v, 0);
    const out = [];
    for (let k = 0; k < 3; k++) { out.push(...fr); if (k < 2) out.push(45000 - len); }
    return [40000, out];
  }
  function rc5(a, c, x) {
    const t = tog.RC5 ^= 1, u = 889;
    const bits = [1, x ? (((c >> 6) & 1) ? 0 : 1) : 1, t];
    for (let i = 4; i >= 0; i--) bits.push((a >> i) & 1);
    for (let i = 5; i >= 0; i--) bits.push((c >> i) & 1);
    const lv = [];
    bits.forEach(b => b ? lv.push([0, u], [1, u]) : lv.push([1, u], [0, u]));
    return [36000, merge(lv)];
  }
  function rc6(a, c) {
    const t = tog.RC6 ^= 1, u = 444;
    const lv = [[1, 2666], [0, 889], [1, u], [0, u]];
    for (let i = 0; i < 3; i++) lv.push([0, u], [1, u]);
    lv.push(...(t ? [[1, 2 * u], [0, 2 * u]] : [[0, 2 * u], [1, 2 * u]]));
    const bits = [];
    for (let i = 7; i >= 0; i--) bits.push((a >> i) & 1);
    for (let i = 7; i >= 0; i--) bits.push((c >> i) & 1);
    bits.forEach(b => b ? lv.push([1, u], [0, u]) : lv.push([0, u], [1, u]));
    return [36000, merge(lv)];
  }
  function kaseikyo(a, c) {
    const id = (a >>> 24) & 3, ven = (a >>> 8) & 0xffff, g1 = (a >>> 4) & 15, g2 = a & 15;
    const d = [ven & 255, ven >> 8];
    let vp = d[0] ^ d[1]; vp = (vp & 15) ^ (vp >> 4);
    d[2] = (vp & 15) | (g1 << 4);
    d[3] = (g2 & 15) | ((c & 15) << 4);
    d[4] = (id << 6) | ((c >> 4) & 63);
    d[5] = d[2] ^ d[3] ^ d[4];
    return [37000, pulses(d, [3456, 1728], 432, 432, 1296)];
  }
  window.IRcod = function (sig) {
    const [, p, a, c] = sig;
    switch (p) {
      case 'raw': return [a, c];
      case 'NEC': return nec(a, c, false);
      case 'NECext': return nec(a, c, true);
      case 'Samsung32': return samsung(a, c);
      case 'SIRC': return sirc(a, c, 5);
      case 'SIRC15': return sirc(a, c, 8);
      case 'SIRC20': return sirc(a, c, 13);
      case 'RC5': return rc5(a, c, false);
      case 'RC5X': return rc5(a, c, true);
      case 'RC6': return rc6(a, c);
      case 'Kaseikyo': return kaseikyo(a, c);
    }
    return null;
  };
})();
