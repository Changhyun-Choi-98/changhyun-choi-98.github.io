export function createPagination(nav) {
  const pageSize = Number(nav.dataset.pageSize);
  const links = nav.querySelector("[data-content-page-links]");
  const status = nav.querySelector("[data-content-pagination-status]");
  let items = [];
  let currentPage = 1;
  let totalPages = 1;

  function targetPage(target) {
    const targets = { first: 1, prev: currentPage - 1, next: currentPage + 1, last: totalPages };
    return targets[target] ?? Number(target);
  }

  function render(page) {
    currentPage = Math.max(1, Math.min(totalPages, parseInt(page, 10) || 1));
    const start = (currentPage - 1) * pageSize;
    items.forEach((item, i) => { item.hidden = i < start || i >= start + pageSize; });
    nav.hidden = totalPages <= 1;
    if (nav.hidden) return;

    links.replaceChildren();
    let previous = 0;
    for (let n = 1; n <= totalPages; n++) {
      if (n !== 1 && n !== totalPages && Math.abs(n - currentPage) > 2) continue;
      if (n > previous + 1) {
        const ellipsis = document.createElement("span");
        ellipsis.className = "content-pagination-ellipsis text-grey-dk-000";
        ellipsis.textContent = "...";
        links.append(ellipsis);
      }
      const button = document.createElement("button");
      button.className = "content-pagination-button";
      button.type = "button";
      button.textContent = String(n);
      button.dataset.contentPageTarget = String(n);
      if (n === currentPage) button.setAttribute("aria-current", "page");
      links.append(button);
      previous = n;
    }
    for (const button of nav.querySelectorAll("[data-content-page-target]")) {
      const target = targetPage(button.dataset.contentPageTarget);
      button.disabled = target === currentPage || target < 1 || target > totalPages;
    }
    status.textContent = "Page " + currentPage + " of " + totalPages;
  }

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-content-page-target]");
    if (!button || button.disabled) return;
    render(targetPage(button.dataset.contentPageTarget));
    const url = new URL(location.href);
    if (currentPage === 1) url.searchParams.delete("page");
    else url.searchParams.set("page", currentPage);
    history.replaceState(null, "", url);
  });

  return (results, page) => {
    items = results;
    totalPages = Math.ceil(items.length / pageSize);
    render(page);
  };
}

for (const list of document.querySelectorAll("[data-content-list]")) {
  const nav = list.querySelector("[data-content-pagination]");
  if (nav) createPagination(nav)(list.querySelectorAll("[data-content-list-item]"), new URLSearchParams(location.search).get("page"));
}
