import { createPagination } from "../content-pagination.js";

(async () => {
  const byId = id => document.getElementById(id);
  const category = byId("paper-category");
  const query = byId("paper-query");
  const tagQuery = byId("paper-tag-query");
  const browseTags = byId("paper-browse-tags");
  const tagPanel = byId("paper-tag-panel");
  const wholePaper = document.querySelector('input[name="paper-scope"][value="paper"]');
  const params = new URLSearchParams(location.search);
  const list = document.querySelector(".paper-cards");
  const cards = Array.from(list.querySelectorAll("[data-paper-card]"));
  const paginate = createPagination(document.querySelector("[data-content-pagination]"));
  paginate(cards, params.get("page"));

  let catalog;
  try {
    const response = await fetch(list.dataset.catalog);
    if (!response.ok) throw new Error(response.statusText);
    catalog = await response.json();
  } catch {
    byId("paper-count").append(" · Search and filters unavailable");
    return;
  }
  const { sections, rowsById } = catalog;
  const tags = new Map();
  const phrases = new Map();
  const qualified = [];
  const byFacet = new Map();
  const sensorFacets = new Set(["signal", "site", "reference", "origin", "granularity", "sensor", "sensormodel", "use", "stage"]);
  const modelFacets = new Set(["modelname", "lineage", "adapt"]);
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  let phraseLength = 1;

  function make(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function index(node, parents) {
    const facet = node.id.split(".")[0];
    const aliases = [node.label].concat(node.aliases || []);
    const tag = {...node, parents, facet, text: aliases.map(normalize)};
    tags.set(node.id, tag);
    if (node.id.startsWith("facet:")) byFacet.set(node.id, []);
    if (node.id.includes(".")) byFacet.get("facet:" + facet).push(tag);
    if (node.requires) qualified.push(node);
    if (node.requires || sensorFacets.has(facet) || modelFacets.has(facet) || ["methodrole", "trainstage", "cameraview", "evalenv", "sim", "metric"].includes(facet)) {
      const names = Array.isArray(node.aliases) ? aliases : [node.label];
      for (const name of names) {
        const key = normalize(name);
        phrases.set(key, phrases.has(key) && phrases.get(key) !== node.id ? null : node.id);
        phraseLength = Math.max(phraseLength, name.split(/\s+/).length);
      }
    }
    for (const child of node.children) index(child, [...parents, node.id]);
  }
  for (const section of sections) {
    category.add(new Option(section.label, section.id));
    index(section, []);
  }
  const selected = new Set(params.getAll("tag").filter(id => tags.has(id)));
  query.value = params.get("q") || "";
  if (params.get("scope") === "paper") wholePaper.checked = true;

  // Bind recognized setup terms before searching titles and study descriptions.
  function parseQuery(text) {
    const tokens = text.trim().split(/\s+/).map(normalize).filter(Boolean);
    const ids = new Set(selected);
    const words = [];
    for (let i = 0; i < tokens.length;) {
      let end = Math.min(tokens.length, i + phraseLength);
      while (end > i && !phrases.get(tokens.slice(i, end).join(""))) end--;
      if (end > i) {
        ids.add(phrases.get(tokens.slice(i, end).join("")));
        i = end;
      } else {
        words.push(tokens[i++]);
      }
    }
    for (const node of qualified) {
      if (node.requires.every(id => ids.has(id))) ids.add(node.id);
    }
    return {ids, words};
  }

  const papers = cards.map(card => {
    const rows = rowsById[card.dataset.id].map(row => {
      const ids = new Set(row.tags.flatMap(id => [id, ...tags.get(id).parents]));
      const text = [normalize(row.label || ""), ...Array.from(ids).flatMap(id => tags.get(id).text)];
      return {...row, ids, sensor: new Set(row.sensor), text};
    });
    return {card, rows, exactTitle: normalize(card.dataset.title), title: normalize([card.dataset.title, card.dataset.aliases, card.dataset.id].join(" ")),
      all: {ids: new Set(rows.flatMap(row => [...row.ids])), text: rows.flatMap(row => row.text)}};
  });

  function refinements(ids) {
    const box = byId("paper-refinements");
    box.replaceChildren();
    const active = [...ids].map(id => tags.get(id));
    for (const node of active) {
      if (!node.id.includes(".") || !node.children.length || active.some(other => other.parents.includes(node.id))) continue;
      const group = make("div", "", "paper-chips");
      group.append(make("span", "Refine " + node.label));
      for (const child of node.children) {
        const button = make("button", child.label);
        button.type = "button";
        button.addEventListener("click", () => toggle(child.id));
        group.append(button);
      }
      box.append(group);
    }
    box.hidden = !box.children.length;
  }

  function refreshResults(page = 1) {
    const title = normalize(query.value);
    const titleLookup = papers.some(paper => paper.exactTitle === title);
    const {ids, words} = parseQuery(titleLookup ? "" : query.value);
    const wanted = [...ids];
    const sensorIds = wanted.filter(id => sensorFacets.has(tags.get(id).facet));
    const settings = wanted.filter(id => ["evalenv", "sim", "task", "taskname", "armmodel", "eef", "protocol", "bench"].includes(tags.get(id).facet));
    const models = wanted.filter(id => modelFacets.has(tags.get(id).facet));
    const modelContext = [...models, ...settings, ...sensorIds, ...wanted.filter(id =>
      ["methodrole", "trainstage", "family", "backbone", "fusion", "metric"].includes(tags.get(id).facet))];
    // Bare model names can be compared across a paper. A model and its qualifiers belong to one condition.
    const bindModel = models.length && (modelContext.length > models.length ||
      (models.length > 1 && models.some(id => tags.get(id).facet !== "modelname")));
    const score = row => Number(row.sensor.has("origin.measured")) * 4 +
      Number(row.sensor.has("use.policy-input") || row.sensor.has("use.controller-feedback")) * 2 +
      Number(row.ids.has("evalenv.real-robot"));
    const ranked = papers.map(paper => {
      const matches = row => (!titleLookup || paper.exactTitle === title) && wanted.every(id => row.ids.has(id)) &&
        words.every(word => paper.title.includes(word) || row.text.some(text => text.includes(word)));
      // Even a whole-paper query must locate the requested sensor in its stated setup.
      const bindSensor = sensorIds.length > 1 || (sensorIds.length && settings.length);
      const eligible = paper.rows.filter(row =>
        (!bindSensor || (sensorIds.every(id => row.sensor.has(id)) && settings.every(id => row.ids.has(id)))) &&
        (!bindModel || modelContext.every(id => row.ids.has(id))));
      const matching = eligible.filter(matches);
      if (sensorIds.length) matching.sort((a, b) => score(b) - score(a));
      const row = matching[0];
      const across = !row && wholePaper.checked && eligible.length > 0 && matches(paper.all);
      paper.card.hidden = !row && !across;
      const line = paper.card.querySelector(".paper-match");
      const context = [];
      if (row && (wanted.length || words.length) && row.label) {
        const specific = [...row.sensor].filter(id => id.startsWith("signal.") && ![...row.sensor].some(other => tags.get(other).parents.includes(id)));
        context.push(row.label, ...specific.map(id => tags.get(id).label), row.source);
      }
      line.textContent = across ? "Matched across experiments" : context.filter(Boolean).join(" · ");
      line.hidden = !line.textContent;
      return {card: paper.card, rank: row && sensorIds.length ? score(row) : -1};
    });
    ranked.sort((a, b) => b.rank - a.rank);
    if (ranked.some((item, i) => list.children[i] !== item.card)) list.append(...ranked.map(item => item.card));
    const matches = ranked.map(item => item.card).filter(card => !card.hidden);
    const count = matches.length;
    paginate(matches, page);
    refinements(ids);
    byId("paper-count").textContent = count + (count === 1 ? " paper" : " papers");
    byId("paper-empty").hidden = count > 0;
  }

  function syncUrl() {
    const url = new URL(location.href);
    for (const key of ["q", "tag", "scope", "page"]) url.searchParams.delete(key);
    if (query.value.trim()) url.searchParams.set("q", query.value.trim());
    for (const id of selected) url.searchParams.append("tag", id);
    if (wholePaper.checked) url.searchParams.set("scope", "paper");
    history.replaceState(null, "", url);
  }
  function updateSelection(page = 1) {
    const active = byId("paper-active");
    active.replaceChildren();
    for (const id of selected) {
      const chip = make("button", tags.get(id).label + " ×");
      chip.type = "button";
      chip.setAttribute("aria-label", "Remove " + tags.get(id).label);
      chip.addEventListener("click", () => toggle(id));
      active.append(chip);
    }
    document.querySelectorAll("button[data-filter-tag]").forEach(button => {
      button.setAttribute("aria-pressed", String(selected.has(button.dataset.filterTag)));
    });
    refreshResults(page);
  }
  function toggle(id) {
    if (selected.has(id)) selected.delete(id);
    else selected.add(id);
    updateSelection();
    syncUrl();
  }
  function showOptions() {
    const container = byId("paper-tag-options");
    const term = normalize(tagQuery.value);
    container.replaceChildren();
    for (const section of sections) {
      if (!term && section.id !== category.value) continue;
      for (const facet of section.children) {
        const options = byFacet.get(facet.id).filter(tag =>
          !term || [tag, ...tag.parents.map(id => tags.get(id))].some(n => n.text.some(text => text.includes(term))));
        if (!options.length) continue;
        const group = make("div", "", "paper-facet");
        group.append(make("h3", facet.label));
        if (facet.id === "facet:collection") group.append(make("p", "Editor’s Pick marks papers personally selected by Changhyun Choi."));
        if (facet.id === "facet:lineage") group.append(make("p", "For a comparison model, select its name under Model or policy and add Baseline."));
        const chips = make("div", "", "paper-chips");
        for (const tag of options) {
          const button = make("button", tag.label);
          button.type = "button";
          button.dataset.filterTag = tag.id;
          button.setAttribute("aria-pressed", String(selected.has(tag.id)));
          button.addEventListener("click", () => toggle(tag.id));
          chips.append(button);
        }
        group.append(chips);
        container.append(group);
      }
    }
    if (!container.children.length) container.append(make("p", "No matching tags."));
  }
  function showTagPanel(open) {
    tagPanel.hidden = !open;
    browseTags.setAttribute("aria-expanded", String(open));
  }
  browseTags.addEventListener("click", () => showTagPanel(tagPanel.hidden));
  category.addEventListener("change", () => { tagQuery.value = ""; showOptions(); });
  tagQuery.addEventListener("input", showOptions);
  query.addEventListener("input", () => { refreshResults(); syncUrl(); });
  document.querySelector(".paper-scope").addEventListener("change", () => { refreshResults(); syncUrl(); });
  document.querySelectorAll("[data-paper-tag]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      toggle(link.dataset.paperTag);
    });
  });
  showOptions();
  updateSelection(new URLSearchParams(location.search).get("page"));
  showTagPanel(wholePaper.checked);
  byId("paper-filters").hidden = false;
  browseTags.hidden = false;
})();
