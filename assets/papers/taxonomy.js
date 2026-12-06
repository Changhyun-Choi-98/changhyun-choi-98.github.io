(() => {
  const tree = document.querySelector(".taxonomy-tree");
  const search = document.getElementById("taxonomy-query");
  const empty = document.getElementById("taxonomy-empty");
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const items = Array.from(tree.querySelectorAll(".taxonomy-node"));
  const terms = new Map(items.map(item => [item, normalize(item.dataset.taxLabel + " " + item.dataset.taxAliases)]));
  let previous = null;

  function revealAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !tree.contains(target)) return;
    for (let node = target; node !== tree; node = node.parentElement) {
      if (node.tagName === "DETAILS") node.open = true;
    }
    const branch = target.querySelector(":scope > details");
    if (branch) branch.open = true;
    target.scrollIntoView({block: "center"});
  }
  function searchTree() {
    const words = search.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    if (!words.length) {
      items.forEach(item => { item.hidden = false; });
      if (previous) previous.forEach((open, details) => { details.open = open; });
      previous = null;
      empty.hidden = true;
      return;
    }
    if (!previous) previous = new Map(Array.from(tree.querySelectorAll("details"), d => [d, d.open]));
    function visit(item, ancestorMatches) {
      const own = words.every(word => terms.get(item).includes(word));
      const details = item.querySelector(":scope > details");
      let descendant = false;
      if (details) {
        for (const child of details.querySelector(":scope > ul").children) {
          if (visit(child, ancestorMatches || own)) descendant = true;
        }
        details.open = own || descendant;
      }
      item.hidden = !(own || ancestorMatches || descendant);
      return own || descendant;
    }
    for (const root of tree.children) visit(root, false);
    empty.hidden = Array.from(tree.children).some(root => !root.hidden);
  }
  search.addEventListener("input", searchTree);
  document.getElementById("taxonomy-search").hidden = false;
  window.addEventListener("hashchange", revealAnchor);
  revealAnchor();
})();
