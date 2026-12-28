/* Pollen Information Card for Hungary */

const TEXTS = {
  en: {
    title: "Pollens",
    levels: ["not present", "low", "medium", "high", "very high"],
    none: "No pollens",
    noData: "No recent data",
    noDataHint: "No measurement has been published lately.",
    unavailable: "The pollen data is unavailable",
    missing: "Entity not found:",
    form: {
      entity: "Pollen sensor",
      title: "Title",
      above_level: "Show pollens above level",
      no_pollens_label: "Text when there is nothing to show",
    },
    aboveHint: "0: low or higher, 1: medium or higher, 2: high or higher, 3: very high",
    pollens: {
      alternaria: "Alternaria", balvanyfa: "Tree of heaven", bukk: "Beech",
      ciprusfelek: "Cypress and yew", csalanfelek: "Nettle family", dio: "Walnut",
      eger: "Alder", eperfafelek: "Mulberry family", epicoccum: "Epicoccum",
      fenyofelek: "Pine family", fuz: "Willow", gyertyan: "Hornbeam", hars: "Linden",
      juhar: "Maple", kenderfelek: "Hemp family", koris: "Ash",
      libatopfelek: "Goosefoot family", lorom: "Dock", mogyoro: "Hazel", nyar: "Poplar",
      nyir: "Birch", parlagfu: "Ragweed", pazsitfufelek: "Grasses", platan: "Plane tree",
      szil: "Elm", tolgy: "Oak", urom: "Mugwort", utifu: "Plantain",
    },
  },
  hu: {
    title: "Pollenek",
    levels: ["nincs jelen", "alacsony", "közepes", "magas", "nagyon magas"],
    none: "Nincs jelentős pollen",
    noData: "Nincs friss adat",
    noDataHint: "Az utóbbi napokban nem közöltek mérést.",
    unavailable: "A pollenadatok nem érhetők el",
    missing: "Nem található entitás:",
    form: {
      entity: "Pollenszenzor",
      title: "Cím",
      above_level: "Csak az ennél magasabb szintűek",
      no_pollens_label: "Szöveg, ha nincs mit mutatni",
    },
    aboveHint: "0: alacsonytól, 1: közepestől, 2: magastól, 3: csak a nagyon magas",
    pollens: {
      alternaria: "Alternaria", balvanyfa: "Bálványfa", bukk: "Bükk",
      ciprusfelek: "Ciprusfélék/tiszafafélék", csalanfelek: "Csalánfélék", dio: "Dió",
      eger: "Éger", eperfafelek: "Eperfafélék", epicoccum: "Epicoccum",
      fenyofelek: "Fenyőfélék", fuz: "Fűz", gyertyan: "Gyertyán", hars: "Hárs",
      juhar: "Juhar", kenderfelek: "Kenderfélék", koris: "Kőris",
      libatopfelek: "Libatopfélék", lorom: "Lórom", mogyoro: "Mogyoró", nyar: "Nyár",
      nyir: "Nyír", parlagfu: "Parlagfű", pazsitfufelek: "Pázsitfűfélék",
      platan: "Platán", szil: "Szil", tolgy: "Tölgy", urom: "Üröm", utifu: "Útifű",
    },
  },
};

const LEVEL_COLORS = ["#9e9e9e", "#5b9a2b", "#e0a100", "#e8710a", "#d32f2f"];
const DEFAULTS = { sensor_name: "pollen_hu", above_level: 2 };

// Icons on a 48x48 grid. A leaf is drawn from its base upwards, its halves in two shades.
const n1 = (v) => +v.toFixed(1);
const dot = (x, y, rx, color, ry = rx, a = 0) =>
  `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${color}"${a ? ` transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})"` : ""}/>`;
const line = (d, color, w = 1.5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const G = { light: "#7cb342", dark: "#558b2f", stem: "#6d8b3c", bark: "#8d6e53" };

// tip/base: roundness exponents (small = blunt), teeth: count per side, depth of the teeth
const half = (len, wid, { tip = 0.8, base = 0.5, teeth = 0, depth = 0.12, round = false } = {}) => {
  const peak = tip / (tip + base);
  const norm = peak ** tip * (1 - peak) ** base;
  const steps = teeth ? teeth * (round ? 8 : 2) : 16;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    let w = ((t ** tip * (1 - t) ** base) / norm) * wid;
    if (teeth && i && i < steps)
      w *= round ? 1 + depth * Math.sin(2 * Math.PI * teeth * t - 0.9) : i % 2 ? 1 + depth : 1 - depth;
    return [w, -len * (1 - t)];
  });
};
const shape = (pts, c1, c2) => {
  const path = (s) => `M0 0L${pts.map(([x, y]) => `${n1(s * x)} ${n1(y)}`).join("L")}Z`;
  return `<path d="${path(-1)}" fill="${c1}"/><path d="${path(1)}" fill="${c2}"/>`;
};
const at = (x, y, a, body) => `<g transform="translate(${n1(x)} ${n1(y)})${a ? ` rotate(${n1(a)})` : ""}">${body}</g>`;
const veins = (len, wid, count, color = "#fff") =>
  `<path d="M0 0V${n1(-len * 0.9)}${times(count, (i) => {
    const y = -len * (0.14 + (0.6 * i) / count);
    const w = wid * 0.62 * (1 - (0.45 * i) / count);
    return `M${n1(-w)} ${n1(y - w * 0.7)}L0 ${n1(y)}L${n1(w)} ${n1(y - w * 0.7)}`;
  })}" fill="none" stroke="${color}" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/>`;
const leaf = (x, y, a, len, wid, o = {}) =>
  at(x, y, a, shape(half(len, wid, o), o.c1 || G.light, o.c2 || G.dark) + (o.veins ? veins(len, wid, o.veins) : ""));
const palmate = (pts, c1, c2, rays) =>
  shape(pts, c1, c2) + line(rays, "#ffffff8c", 0.9);
const catkin = (x, y, len, w, c1, c2, a = 0) =>
  at(x, y, a, dot(0, len / 2, w, c1, len / 2) +
    times(Math.floor((len - 5) / 2.6), (i) => {
      const h = 2.6 + i * 2.6;
      const v = w * 0.85 * Math.sqrt(1 - ((2 * h) / len - 1) ** 2);
      return line(`M${n1(-v)} ${n1(h)}q${n1(v)} 1.2 ${n1(2 * v)} 0`, c2, 0.8);
    }));
const pinnate = (pairs, len, wid, o) =>
  line("M24 46C24 34 24 24 24 14", G.stem, 1.5) +
  times(pairs, (i) => {
    const y = 38 - (i * 23) / pairs;
    const l = len * (1 - 0.05 * i);
    return leaf(24, y, -62, l, wid, o) + leaf(24, y, 62, l, wid, o);
  }) + leaf(24, 16, 0, len, wid, o);

const ICONS = {
  parlagfu: () =>
    line("M24 47V6M24 30L13 16M24 30l11-14", G.stem, 1.6) +
    // lobed leaves
    [-1, 1].map((s) => at(24, 42, s * 62, times(3, (i) =>
      leaf(0, -4 - i * 4.5, -52, 7.5 - i, 1.7) + leaf(0, -4 - i * 4.5, 52, 7.5 - i, 1.7)) + leaf(0, -14, 0, 7, 1.8) + line("M0 0V-15", G.dark, 1.2))).join("") +
    // flower spikes
    [[24, 30, 0, 9], [24, 30, -38, 7], [24, 30, 38, 7]].map(([x, y, a, n]) =>
      at(x, y, a, times(n, (i) => {
        const h = -6 - i * 2.4, r = 2 - i * 0.12;
        return dot(-1.7, h, r, "#d4c437", r * 0.85) + dot(1.7, h - 1.2, r, "#b8a62a", r * 0.85);
      }))).join(""),
  urom: () =>
    line("M24 47C24 32 24 18 25 4M24 32L13 17M24 28l11-14M24 38l-8-6", "#8a9a78", 1.5) +
    [[24, 46, -68], [24, 46, 68], [24, 39, 60]].map(([x, y, a]) => at(x, y, a,
      [-38, 0, 38].map((b) => leaf(0, -4, b, 11, 1.8, { c1: "#a9b89a", c2: "#7f9273" })).join("") + line("M0 0V-5", "#7f9273", 1.4))).join("") +
    [[24.5, 26, 1, 8], [24, 32, -36, 5], [24, 28, 38, 5]].map(([x, y, a, n]) => at(x, y, a, times(n, (i) =>
      dot(i % 2 ? 2.2 : -2.2, -5 - i * 2.5, 1.7, i % 3 ? "#c9b98a" : "#b39a6b", 2.1)))).join(""),
  pazsitfufelek: () =>
    line("M23 47C23 34 24 24 27 12", G.stem, 1.5) +
    `<path d="M22 47C20 34 14 26 5 21 12 30 16 38 19 47Z" fill="${G.light}"/><path d="M25 47C27 36 33 29 43 26 35 33 31 40 29 47Z" fill="${G.dark}"/><path d="M21 47C19 40 13 36 7 35c5 3 8 7 10 12Z" fill="${G.dark}"/>` +
    times(6, (i) => {
      const x = 25 + i * 0.75, y = 24 - i * 3.3;
      return leaf(x, y, -28 + i * 2, 7.5, 1.7, { c1: "#e0c56a", c2: "#c4a544" }) + leaf(x, y - 1, 44 - i * 2, 7.5, 1.7, { c1: "#d4b655", c2: "#b3933a" });
    }) + leaf(29.4, 7.5, 14, 6.5, 1.7, { c1: "#e0c56a", c2: "#c4a544" }),
  csalanfelek: () => {
    const o = { tip: 0.9, base: 0.35, teeth: 6, depth: 0.16, c1: "#66a03a", c2: "#437a26" };
    return line("M24 47V9", "#5f7f35", 1.9) +
      [[40, 68, 19, 6], [28, 60, 16.5, 5.2], [17.5, 50, 12.5, 4]].map(([y, a, l, w]) =>
        leaf(24, y, -a, l, w, { ...o, veins: 3 }) + leaf(24, y, a, l, w, { ...o, veins: 3 })).join("") +
      leaf(24, 12, -16, 8, 2.4, o) + leaf(24, 12, 16, 8, 2.4, o) +
      times(4, (i) => dot(20.5 - i * 1.6, 30.5 + i * 1.4, 1.1, "#c5cf8a") + dot(27.5 + i * 1.6, 30.5 + i * 1.4, 1.1, "#c5cf8a"));
  },
  utifu: () =>
    [[-66, 19, 5], [66, 19, 5], [-34, 21, 5.4], [34, 21, 5.4]].map(([a, l, w]) =>
      at(24, 45, a, shape(half(l, w, { tip: 0.6, base: 0.7 }), G.light, G.dark) +
        line(`M0 0V${-l * 0.85}M-1 -1Q${-w * 0.8} ${-l * 0.5} -1 ${-l * 0.82}M1 -1Q${w * 0.8} ${-l * 0.5} 1 ${-l * 0.82}`, "#ffffff80", 0.7))).join("") +
    line("M24 45V22", "#8a9a4a", 1.7) +
    dot(24, 13.5, 3.2, "#8d6e4a", 10) +
    times(6, (i) => dot(22.6 + (i % 2) * 2.8, 6.5 + i * 2.6, 0.8, "#6b4f32")) +
    [-1, 1].map((s) => times(4, (i) => line(`M${24 + s * 2.8} ${14 + i * 2}l${s * 3.6} -1`, "#c9b98a", 0.7) + dot(24 + s * 7, 13 + i * 2, 0.9, "#f0e2a8"))).join(""),
  lorom: () =>
    leaf(23, 46, -34, 33, 6.2, { tip: 0.7, base: 0.45, veins: 4 }) + leaf(26, 46, 52, 23, 5, { tip: 0.7, base: 0.45, veins: 3 }) +
    line("M25 47C26 34 27 20 28 5M27 24l6-9M27 20l-4-7", "#a1604a", 1.6) +
    times(6, (i) => {
      const y = 28 - i * 4.4, x = 26.6 + i * 0.25, r = 2.5 - i * 0.2;
      return dot(x - 2.7, y, r, "#cf6a50", r * 0.8) + dot(x + 2.7, y - 2, r, "#a8452f", r * 0.8);
    }) + dot(28.2, 4, 1.3, "#cf6a50", 1.8) +
    dot(33.6, 14.5, 1.9, "#a8452f") + dot(35.2, 10.8, 1.5, "#cf6a50") + dot(21.8, 12.5, 1.6, "#cf6a50"),
  libatopfelek: () => {
    const pts = [[0, -27], [2.4, -23], [5, -22.5], [5.6, -18.5], [9, -17], [9.2, -13], [12, -10.5], [8, -5.5], [3, -1.5]];
    const c = ["#8fae7c", "#668a55"];
    return line("M24 47V8", "#7f9a68", 1.7) +
      at(24, 44, -48, shape(pts.map(([x, y]) => [x * 0.72, y * 0.85]), ...c) + veins(22, 7, 3)) +
      at(24, 44, 48, shape(pts.map(([x, y]) => [x * 0.72, y * 0.85]), ...c) + veins(22, 7, 3)) +
      times(7, (i) => {
        const y = 28 - i * 3.3, r = 2.7 - i * 0.2;
        return dot(24 - 3 + i * 0.2, y, r, "#b7c99a") + dot(24 + 3 - i * 0.2, y - 1.4, r, "#93ab74") + dot(24, y - 1, r * 0.8, "#cddab4");
      });
  },
  nyir: () =>
    line("M4 6C14 4 26 4 38 8", G.bark, 2) +
    line("M17 5v5", G.stem, 1.3) + leaf(17, 9, 180, 31, 11, { tip: 0.95, base: 0.3, teeth: 8, depth: 0.09, veins: 5 }) +
    catkin(35, 8, 28, 2.8, "#d8b24a", "#a8842c"),
  eger: () =>
    line("M24 47V38", G.stem, 1.8) +
    leaf(24, 40, 0, 33, 13, { tip: 0.38, base: 0.42, teeth: 9, depth: 0.045, c1: "#5f9a45", c2: "#3f7530", veins: 5 }) +
    line("M30 43l8-5", G.bark, 1.4) + dot(39, 40, 4, "#7a5a40", 5) + times(3, (i) => line(`M35.6 ${37.5 + i * 2.6}q3.4 1.8 6.8 0`, "#4f3826", 0.8)),
  mogyoro: () =>
    line("M3 7C14 3 30 4 45 9", G.bark, 2) +
    catkin(9, 6, 30, 2.7, "#e2c158", "#b08e2e") + catkin(16, 5, 36, 2.8, "#d6b13f", "#a17f24") +
    line("M31 6v6", G.stem, 1.4) + leaf(31, 11, 180, 30, 12, { tip: 0.62, base: 0.33, teeth: 8, depth: 0.08, veins: 5 }),
  tolgy: () =>
    line("M20 47L20.5 40", G.stem, 1.8) +
    leaf(20.5, 43, 0, 39, 11.5, { tip: 0.42, base: 0.85, teeth: 4, depth: 0.24, round: true, c1: "#86a83c", c2: "#5f8228", veins: 4 }) +
    line("M29 34l6 2", G.bark, 1.4) + dot(38, 40, 3.8, "#c08a4a", 5.5) + dot(36.8, 40, 1, "#e0b27a", 3) +
    `<path d="M33 37.5a5 4 0 0 1 10 0q-5 2-10 0Z" fill="#7a5636"/>`,
  juhar: () =>
    line("M24 47V34", "#a8552a", 1.8) +
    at(24, 37, 0, palmate(
      [[0, -34], [2.8, -28.5], [5.5, -29.5], [5, -22.5], [8.5, -26], [10, -23.5], [16.5, -26], [15, -20.5], [20.5, -18.5], [14.5, -14], [15.5, -11], [8.5, -9.5], [9.5, -5.5], [2, -5.5]],
      "#ef8a3a", "#cf6420", "M0 0V-28M0 -6L13 -21M0 -6L-13 -21M0 -4L12 -12M0 -4L-12 -12")),
  platan: () =>
    line("M20 47V36", G.stem, 1.8) +
    at(20, 39, 0, palmate(
      [[0, -34], [3, -29.5], [4.2, -26], [6.5, -25], [6.5, -21.5], [10, -23], [12, -26], [17, -26.5], [16.5, -22], [18, -18], [14, -14.5], [14.5, -10], [10, -8.5], [6, -5], [1.5, -3.5]],
      "#9cbd4b", "#708f2c", "M0 0V-28M0 -4L13 -21M0 -4L-13 -21M0 -3L11 -11M0 -3L-11 -11")) +
    line("M38 26C39 30 39 33 39 35", G.bark, 1.2) + dot(39, 39.5, 5, "#a9804a") +
    times(9, (i) => dot(36.5 + (i % 3) * 2.5, 37 + Math.floor(i / 3) * 2.5, 0.7, "#e2c48f")),
  koris: () => pinnate(3, 16, 4, { tip: 0.85, base: 0.55, teeth: 5, depth: 0.05 }),
  balvanyfa: () =>
    pinnate(6, 17, 2.7, { tip: 1, base: 0.32, c1: "#8fbc4a", c2: "#67932f" }),
  szil: () =>
    line("M24 47V39", G.stem, 1.8) +
    leaf(24, 41, 0, 38, 11.5, { tip: 0.85, base: 0.42, teeth: 10, depth: 0.085, c1: "#4f9448", c2: "#2f6b33", veins: 7 }),
  hars: () =>
    line("M20 5v7", G.stem, 1.6) +
    at(20, 9, 180, `<path d="M0 3C-6-3-15-2-16-10-16.5-18-6-25 0-33Z" fill="#86b84a"/><path d="M0 3C6-3 15-2 16-10 16.5-18 6-25 0-33Z" fill="#5d9032"/>` + veins(31, 15, 4)) +
    leaf(33, 20, 168, 24, 2.8, { tip: 0.6, base: 0.6, c1: "#dbe2a0", c2: "#c3cc7e" }) +
    line("M36 34l-1 5M36 34l4 4M36 34l2 7", "#a3ab58", 0.9) +
    dot(34.5, 41, 2.1, "#f2d95c") + dot(41, 39.5, 2.1, "#f2d95c") + dot(38.5, 43.5, 2.1, "#e6c63e"),
  nyar: () =>
    line("M24 47V36", "#b5a14a", 1.8) +
    at(24, 38, 0, `<path d="M0 0C-7 1-15-1-18-6-14-16-6-26 0-35Z" fill="#8cc152"/><path d="M0 0C7 1 15-1 18-6 14-16 6-26 0-35Z" fill="#5f9634"/>` + veins(33, 15, 4)),
  fuz: () => {
    const o = { tip: 0.9, base: 0.6, c1: "#9bbf5a", c2: "#6f9440", veins: 0 };
    return line("M10 47C18 36 24 22 27 5", G.bark, 1.8) +
      [[14, 41, 74, 20], [18.5, 34, -58, 17], [20, 31, 62, 22], [23, 23, -48, 18], [24.5, 18, 50, 20], [26, 11, -30, 9]].map(([x, y, a, l]) =>
        leaf(x, y, a, l, 2.8, o) + at(x, y, a, line(`M0 -1V${-l * 0.85}`, "#ffffff80", 0.7))).join("") + leaf(27, 7, 12, 7, 1.8, o);
  },
  fenyofelek: () =>
    line("M6 10C16 12 28 16 42 12", G.bark, 2.2) +
    times(11, (i) => {
      const x = 8 + i * 3.3, y = 10.5 + Math.sin(i / 3.3) * 3;
      return line(`M${n1(x)} ${n1(y)}l-4 -8`, i % 2 ? "#2e7d5b" : "#3f9a72", 1.4) + line(`M${n1(x)} ${n1(y)}l-4 9`, i % 2 ? "#3f9a72" : "#2e7d5b", 1.4);
    }) +
    `<path d="M27 16C19 20 18 33 27 45 36 33 35 20 27 16Z" fill="#9a6a42"/>` +
    times(5, (i) => {
      const y = 21 + i * 5, w = [5.5, 6.8, 6.5, 5, 2.8][i];
      return line(`M${n1(27 - w)} ${y}Q${n1(27 - w / 2)} ${y + 4} 27 ${y}Q${n1(27 + w / 2)} ${y + 4} ${n1(27 + w)} ${y}`, "#6b4527", 1.2);
    }),
  ciprusfelek: () => {
    const spray = (x, y, a, n) => at(x, y, a, line(`M0 0V${-n * 3}`, "#3f7a55", 1.6) + times(n, (i) => {
      const h = -2 - i * 3, w = 2.5 * (1 - (0.5 * i) / n);
      return dot(-w * 0.7, h, w, "#5fa277", 1.5, 35) + dot(w * 0.7, h, w, "#3f7f59", 1.5, -35);
    }) + dot(0, -n * 3 - 0.5, 1.3, "#7dbb90", 2));
    return spray(24, 46, 0, 13) + spray(24, 40, -50, 6) + spray(24, 38, 50, 6) + spray(24, 30, -46, 5) + spray(24, 28, 46, 5) + spray(24, 20, -40, 3) + spray(24, 18, 40, 3) +
      dot(12, 41.5, 3, "#a9794c") + line("M10 41.5h4M12 39.5v4", "#6b4527", 0.8) + dot(37, 40, 3, "#a9794c") + line("M35 40h4M37 38v4", "#6b4527", 0.8);
  },
  alternaria: () => {
    const spore = (x, y, a, s) => at(x, y, a, `<g transform="scale(${s})"><path d="M0 0C-1.5-4-7-6-7-13-7-19-3.5-22 0-22S7-19 7-13C7-6 1.5-4 0 0Z" fill="#a07850"/><path d="M0 0C1.5-4 7-6 7-13 7-19 3.5-22 0-22Z" fill="#7f5b39"/><path d="M-5.5 -17.5H5.5M-7 -12.5H7M-4.5 -7.5H4.5M-1 -22V-17.5M2.5 -17.5V-12.5M-2.5 -12.5V-7.5" stroke="#ead7bd" stroke-width="1.1" fill="none"/></g>`);
    return line("M9 47C11 43 12 41 14 39", "#8a8f6a", 1.8) + spore(13.5, 40, 32, 1) + spore(26, 21, 42, 0.78) + spore(39, 8, 60, 0.3);
  },
  epicoccum: () => {
    const ball = (x, y, r, c1, c2) => dot(x, y, r, c2) + dot(x - r * 0.12, y - r * 0.12, r * 0.86, c1) +
      times(3, (i) => times(3, (j) => dot(x + (i - 1) * r * 0.48, y + (j - 1) * r * 0.48, r * 0.11, c2))) +
      times(12, (i) => { const a = (i * Math.PI) / 6; return dot(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.13, c2); });
    return line("M10 46C14 42 17 38 19 33M24 46C25 42 27 40 32 38", "#a8906a", 1.5) +
      ball(18, 18, 12, "#c98a4e", "#8f5626") + ball(35, 32, 8.5, "#d69a5c", "#9c6230") + ball(38, 11, 5, "#e0ab72", "#a86e3a");
  },
};
const DEFAULT_ICON = () => line("M24 47V38", G.stem, 1.8) + leaf(24, 41, 0, 36, 11, { veins: 4 });

// "Ciprusfélék/tiszafafélék" -> "ciprusfelek"
const pollenKey = (name) => {
  const key = String(name)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (/cipru|tiszafa/.test(key)) return "ciprusfelek";
  return key.replace(/[^a-z]/g, "");
};

const language = (hass) =>
  (hass?.locale?.language || hass?.language || document.documentElement.lang || "en")
    .toLowerCase().startsWith("hu") ? "hu" : "en";

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const STYLE = `
  .header { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 16px 16px 8px; }
  h2 { margin: 0; font-size: var(--ha-font-size-l, 18px); font-weight: 500; line-height: 1.3; color: var(--primary-text-color); }
  .secondary { font-size: 12px; color: var(--secondary-text-color); }
  .rows { padding-bottom: 8px; }
  .row { display: flex; align-items: center; gap: 12px; box-sizing: border-box; width: 100%; min-height: 48px;
    padding: 6px 16px; border: 0; background: none; font: inherit; font-size: 14px; text-align: start;
    color: var(--primary-text-color); cursor: pointer; }
  .row + .row { border-top: 1px solid var(--divider-color); }
  .row:hover { background: rgba(127, 127, 127, 0.1); }
  .row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  .icon { flex: none; width: 36px; height: 36px; }
  .name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .bar { flex: none; display: flex; gap: 3px; }
  .bar i { width: 14px; height: 6px; border-radius: 3px; background: var(--divider-color); }
  .level { flex: none; min-width: 84px; text-align: end; font-size: 12px; color: var(--secondary-text-color); }
  .message { padding: 8px 16px 20px; font-size: 14px; color: var(--primary-text-color); }
  .message .secondary { margin-top: 4px; }
`;

class PollenHUCard extends HTMLElement {
  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states || {}).find(
      (id) => id.startsWith("sensor.") && Array.isArray(hass.states[id].attributes.pollens)
    );
    return { entity: entity || "sensor.pollen_hu", above_level: 0 };
  }

  static getConfigForm() {
    const texts = TEXTS[language()];
    return {
      schema: [
        { name: "entity", selector: { entity: { domain: "sensor", integration: "pollen_hu" } } },
        { name: "title", selector: { text: {} } },
        { name: "above_level", selector: { number: { min: 0, max: 3, step: 1, mode: "slider" } } },
        { name: "no_pollens_label", selector: { text: {} } },
      ],
      computeLabel: (field) => texts.form[field.name],
      computeHelper: (field) => (field.name === "above_level" ? texts.aboveHint : undefined),
    };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...DEFAULTS, ...config };
    this._rendered = undefined;
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._config) this._render();
  }

  getCardSize() {
    return 1 + Math.max(1, this._pollens?.length || 0);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  get _entityId() {
    return this._config.entity || `sensor.${this._config.sensor_name}`;
  }

  _readPollens(attributes) {
    // Before the "date" attribute was added, levels were counted from 1
    const offset = "date" in attributes ? 0 : 1;
    return (attributes.pollens || [])
      .map(({ name, value }) => ({ name, key: pollenKey(name), raw: parseInt(value, 10) }))
      .filter(({ raw }) => raw >= 0)
      .map((pollen) => ({ ...pollen, level: Math.min(4, Math.max(0, pollen.raw - offset)) }));
  }

  _pollenEntity(key) {
    // The sensor of the pollen itself, on the same device as the summary
    const entities = this._hass.entities || {};
    const device = entities[this._entityId]?.device_id;
    const found =
      device &&
      Object.values(entities).find(
        (entity) =>
          entity.device_id === device &&
          entity.translation_key &&
          pollenKey(entity.translation_key) === key
      );
    return found ? found.entity_id : this._entityId;
  }

  _render() {
    const state = this._hass.states[this._entityId];
    const lang = language(this._hass);
    // Hass changes several times a second, the pollens once a day
    if (this._rendered && this._rendered[0] === state && this._rendered[1] === lang) return;
    this._rendered = [state, lang];

    const texts = TEXTS[lang];
    const attributes = state?.attributes || {};
    const measured = state ? this._readPollens(attributes) : [];
    this._pollens = measured
      .filter(({ level }) => level > Number(this._config.above_level))
      .sort((a, b) => b.level - a.level);

    let content;
    if (!state) content = this._message(`${texts.missing} ${this._entityId}`);
    else if (state.state === "unavailable") content = this._message(texts.unavailable);
    else if (!measured.length) content = this._message(texts.noData, texts.noDataHint);
    else if (!this._pollens.length) content = this._message(this._config.no_pollens_label || texts.none);
    else content = `<div class="rows">${this._pollens.map((p) => this._row(p, texts)).join("")}</div>`;

    const details = [attributes.town];
    if (attributes.date) {
      details.push(
        new Date(`${attributes.date}T12:00:00`).toLocaleDateString(lang, { month: "short", day: "numeric" })
      );
    }

    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <ha-card>
        <div class="header">
          <h2>${escapeHtml(this._config.title ?? texts.title)}</h2>
          <span class="secondary">${escapeHtml(details.filter(Boolean).join(" · "))}</span>
        </div>
        ${content}
      </ha-card>`;
    this.shadowRoot.querySelectorAll(".row").forEach((row) =>
      row.addEventListener("click", () => this._moreInfo(row.dataset.key))
    );
  }

  _message(text, hint) {
    return `<div class="message">${escapeHtml(text)}${
      hint ? `<div class="secondary">${escapeHtml(hint)}</div>` : ""
    }</div>`;
  }

  _row({ name, key, level }, texts) {
    const color = LEVEL_COLORS[level];
    return `
      <button class="row" data-key="${escapeHtml(key)}">
        <svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${(ICONS[key] || DEFAULT_ICON)()}</svg>
        <span class="name">${escapeHtml(texts.pollens[key] || name).replace("/", "/<wbr>")}</span>
        <span class="bar" aria-hidden="true">${times(4, (i) => `<i${i < level ? ` style="background:${color}"` : ""}></i>`)}</span>
        <span class="level">${texts.levels[level]}</span>
      </button>`;
  }

  _moreInfo(key) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: this._pollenEntity(key) },
      })
    );
  }
}

if (!customElements.get("pollen-hu-card")) {
  customElements.define("pollen-hu-card", PollenHUCard);
}

// Puts card into the UI card picker dialog
window.customCards = window.customCards || [];
window.customCards.push({
  type: "pollen-hu-card",
  name: "Pollen Information Hungary Card",
  preview: true,
  description:
    "This Lovelace custom card displays pollen information provided by the Pollen Information Hungary custom Integration.",
});
