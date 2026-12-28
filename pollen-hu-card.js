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

// Icons, drawn on a 24x24 grid
const stem = (from = 13, color = "#7a9a4a") =>
  `<path d="M12 23V${from}" stroke="${color}" stroke-width="1.4" stroke-linecap="round" fill="none"/>`;
const vein = (from, to) =>
  `<path d="M12 ${from}V${to}" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/>`;
const leaf = (d, color) => `${stem(16)}<path d="${d}" fill="${color}"/>${vein(17, 6)}`;
const ellipse = (x, y, rx, ry, color, angle = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" transform="rotate(${angle} ${x} ${y})"/>`;
const range = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const lobed = (lobes, radius, depth, color) => {
  const points = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * 2 * Math.PI;
    const r = radius + depth * Math.cos(lobes * a);
    return `${(12 + r * Math.sin(a)).toFixed(1)} ${(10.5 - r * Math.cos(a)).toFixed(1)}`;
  });
  return leaf(`M${points.join("L")}Z`, color);
};
const compound = (pairs, color) =>
  stem(4) +
  ellipse(12, 3.8, 1.7, 3, color) +
  range(pairs, (i) => {
    const y = 8 + (i * 11) / pairs;
    return ellipse(7.8, y, 1.6, 3.6, color, -60) + ellipse(16.2, y, 1.6, 3.6, color, 60);
  });
const spike = (color, size, count) =>
  stem(3) +
  ellipse(12, 2.6, size * 0.6, size * 0.8, color) +
  range(count, (i) => {
    const y = 5 + (i * 12) / count;
    const r = size * (0.7 + (0.3 * i) / count);
    return ellipse(12 - r * 1.4, y + 1, r, r * 0.8, color) + ellipse(12 + r * 1.4, y, r, r * 0.8, color);
  });
const lines = (d, color, width) =>
  `<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;

const POINTED = "M12 1.5C15 5 19 8.5 19 13c0 3-3 4.5-7 4.500S5 16 5 13C5 8.5 9 5 12 1.500z";
const OVAL = "M12 1.500c5 4 6.2 8 5.2 12-.8 2.8-3 4-5.2 4.5-2.2-.5-4.4-1.7-5.2-4.5-1-4 .2-8 5.2-12z";

const ICONS = {
  alternaria: () =>
    `<path d="M12 2c4 0 6 4 5 8-.8 3.4-3 5-3.5 12h-3C10 15 7.8 13.4 7 10 6 6 8 2 12 2z" fill="#8a6d4f"/>` +
    lines("M7 7h10M7.3 11h9.400M10 15h4M12 3v8", "#e8dccb", 0.9),
  balvanyfa: () => compound(4, "#6b9b37"),
  bukk: () => leaf(OVAL, "#6b9b37"),
  ciprusfelek: () =>
    stem(6, "#4f7a4a") +
    range(5, (i) => ellipse(12, 5 + i * 3, 2 + i * 1.3, 2.2, i % 2 ? "#4f8a5b" : "#3f7550")),
  csalanfelek: () =>
    stem(3) +
    range(3, (i) => {
      const y = 5.5 + i * 5;
      const w = 6 + i;
      return `<path d="M12 ${y}l-${w}-3 1.5 2.5-1 1 2 .8-.5 1.200zM12 ${y}l${w}-3-1.5 2.5 1 1-2 .8.5 1.200z" fill="#4f8a3a"/>`;
    }),
  dio: () => compound(3, "#7a9b3a"),
  eger: () => `${stem(16)}${ellipse(12, 10, 7.2, 7.8, "#4f8a3a")}${vein(17, 5)}`,
  eperfafelek: () => leaf(OVAL, "#4f8a3a"),
  epicoccum: () =>
    ellipse(12, 12, 9, 9, "#9a6b45") +
    range(9, (i) => ellipse(8 + (i % 3) * 4, 8 + Math.floor(i / 3) * 4, 1.1, 1.1, "#e8d3bb")),
  fenyofelek: () =>
    lines("M12 23V3", "#8a6d4f", 1.6) +
    lines(range(5, (i) => `M12 ${7 + i * 3}l-7-4M12 ${7 + i * 3}l7-4`), "#2f7a55", 1.5),
  fuz: () => leaf("M12 .8c3.6 6 3.6 12 0 18-3.6-6-3.6-12 0-18z", "#7aa544"),
  gyertyan: () => leaf(OVAL, "#5a8c2e"),
  hars: () =>
    leaf("M12 18.500C5 16 2.8 11 4.6 6.6 6 3.5 10 3.2 12 6c2-2.8 6-2.5 7.4.6C21.2 11 19 16 12 18.500z", "#6fa03a"),
  juhar: () => lobed(5, 7, 2.6, "#d9822b"),
  kenderfelek: () =>
    stem(12) + [-75, -45, 0, 45, 75].map((a) =>
      `<ellipse cx="12" cy="7" rx="1.5" ry="6" fill="#4f8a3a" transform="rotate(${a} 12 14)"/>`).join(""),
  koris: () => compound(3, "#4f8a3a"),
  libatopfelek: () =>
    leaf("M12 1.500l3 5 4.5 1.5-2 4 1 3.5-6.5 2.5-6.5-2.5 1-3.5-2-4L9 6.500z", "#7f9f6a"),
  lorom: () => spike("#a8553a", 2.4, 4),
  mogyoro: () =>
    lines("M3 4c6-2 12-1 18 1", "#8a6d4f", 1.6) +
    ellipse(7.5, 11.5, 2, 7.5, "#d6b13a") + ellipse(13, 12.5, 2, 8, "#c9a22c") + ellipse(18, 11, 1.7, 6, "#d6b13a"),
  nyar: () => leaf("M12 1.500l8.5 11.500c-2 3.5-5 4.5-8.5 4.500S5.5 16.5 3.5 13z", "#7aa544"),
  nyir: () => leaf(POINTED, "#6fa03a"),
  parlagfu: () => spike("#b0ad2e", 2, 5),
  pazsitfufelek: () =>
    lines("M12 23C12 15 12 10 13 4M12 23C10 16 8 13 4 10M12 23c2-6 4-9 8-11", "#6fa03a", 1.5) +
    ellipse(13.2, 4.5, 1.7, 3.8, "#c2b04a", 8) + ellipse(4.5, 10, 1.3, 2.8, "#c2b04a", -45) +
    ellipse(19.5, 12, 1.3, 2.8, "#c2b04a", 50),
  platan: () => lobed(3, 7, 2.4, "#8aa53a"),
  szil: () => leaf(OVAL, "#3f7f3f"),
  tolgy: () =>
    stem(16) + range(4, (i) => ellipse(12, 4.5 + i * 3.6, [3.2, 5.4, 6.2, 4][i], 2.5, "#6b8f3a")) + vein(17, 4),
  urom: () => spike("#9aa88a", 1.5, 6),
  utifu: () =>
    stem(8) + ellipse(12, 6.5, 2.3, 5.5, "#9a7b45") +
    lines("M12 23c-4-1-7-4-8-8M12 23c4-1 7-4 8-8", "#5a8c2e", 2.2),
};
const DEFAULT_ICON = () => leaf(POINTED, "#8a9a7a");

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
  .icon { flex: none; width: 32px; height: 32px; }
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
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${(ICONS[key] || DEFAULT_ICON)()}</svg>
        <span class="name">${escapeHtml(texts.pollens[key] || name).replace("/", "/<wbr>")}</span>
        <span class="bar" aria-hidden="true">${range(4, (i) => `<i${i < level ? ` style="background:${color}"` : ""}></i>`)}</span>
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
