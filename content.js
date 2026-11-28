// Hides rather than removes: Reverb is a React app, and deleting nodes it owns
// breaks its re-renders (sorting, paging, filtering).
(() => {
  const ATTR = "data-reverb-bump";

  const isBump = (item) => {
    const eyebrow = item.querySelector(".rc-listing-card__eyebrow");
    return !!eyebrow && /reverb\s*bump/i.test(eyebrow.textContent);
  };

  const scan = () => {
    for (const item of document.querySelectorAll("li.rc-listing-grid__item")) {
      // Re-evaluated every pass because React reuses <li> nodes across pages.
      if (isBump(item)) {
        if (!item.hasAttribute(ATTR)) item.setAttribute(ATTR, "1");
      } else if (item.hasAttribute(ATTR)) {
        item.removeAttribute(ATTR);
      }
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  };

  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  scan();
})();
