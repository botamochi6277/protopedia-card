import * as React from "react";

import {
  PAGE_GAP,
  PAGE_HEIGHT,
  PAGE_MARGIN,
  PAGE_UNIT_SELECTOR,
} from "./PrintStyles";

const SPACER_CLASS = "pb-spacer";
const PAGE_BREAK_CLASS = "page-break"; // "---" of the story: the next block is on a new page

const measure = (parent: HTMLElement, css: string) => {
  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;width:0;height:${css}`;
  parent.appendChild(probe);
  const px = probe.getBoundingClientRect().height;
  probe.remove();
  return px;
};

// Lay the content out page by page for the on-screen preview.
// Emulates `break-inside: avoid`: a block crossing a page boundary is moved to
// the next page by a spacer put before it. Between two pages the spacer also
// skips the page margins and the gap drawn between the papers.
// The real print uses the browser's own fragmentation (spacers are hidden).
// Returns the number of pages.
const paginate = (content: HTMLElement): number => {
  content.querySelectorAll(`.${SPACER_CLASS}`).forEach((e) => e.remove());

  const pageHeight = measure(content, PAGE_HEIGHT);
  // end of a page content -> start of the next page content
  const extra = measure(content, `calc(${PAGE_MARGIN} * 2 + ${PAGE_GAP})`);
  if (pageHeight <= 0) {
    return 1;
  }
  const period = pageHeight + extra;
  const contentTop = content.getBoundingClientRect().top;

  // outermost visible blocks
  const units = Array.from(
    content.querySelectorAll<HTMLElement>(
      `${PAGE_UNIT_SELECTOR}, .${PAGE_BREAK_CLASS}`,
    ),
  ).filter(
    (el) =>
      !el.parentElement?.closest(PAGE_UNIT_SELECTOR) &&
      !el.closest(".tweet-embed") &&
      el.getBoundingClientRect().height > 0,
  );
  const rects = units.map((el) => {
    const r = el.getBoundingClientRect();
    return { top: r.top - contentTop, bottom: r.bottom - contentTop };
  });

  const addSpacer = (
    height: number,
    where?: { before?: HTMLElement; after?: HTMLElement },
  ) => {
    const spacer = document.createElement("div");
    spacer.className = SPACER_CLASS;
    spacer.style.height = `${height}px`;
    if (where?.before) {
      where.before.before(spacer);
    } else if (where?.after) {
      where.after.after(spacer);
    } else {
      content.appendChild(spacer);
    }
  };

  let shift = 0;
  units.forEach((el, i) => {
    const top = rects[i].top + shift;
    let bottom = rects[i].bottom + shift;
    if (el.classList.contains(PAGE_BREAK_CLASS)) {
      // nothing after the last marker: the print makes no empty page for it either
      const hasNext = units
        .slice(i + 1)
        .some((u) => !u.classList.contains(PAGE_BREAK_CLASS));
      if (!hasNext) {
        return;
      }
      // everything after the marker starts at the top of the next page
      const gap = (Math.floor(top / period) + 1) * period - bottom;
      addSpacer(gap, { after: el });
      shift += gap;
      return;
    }
    // keep a heading together with the block after it
    if (/^H[1-6]$/.test(el.tagName) && rects[i + 1]) {
      bottom = Math.max(bottom, rects[i + 1].bottom + shift);
    }
    if (bottom - top > pageHeight) {
      return; // does not fit in one page: let it split
    }
    const page = Math.floor(top / period);
    const pageEnd = page * period + pageHeight;
    if (bottom > pageEnd + 0.5) {
      // +1px: keep the block off the boundary against sub-pixel rounding
      const gap = (page + 1) * period - top + 1;
      addSpacer(gap, { before: el });
      shift += gap;
    }
  });

  // extend the content to the end of its last page
  const height = content.getBoundingClientRect().height;
  const pages = Math.max(1, Math.ceil((height + extra) / period - 1e-3));
  const rest = pages * period - extra - height;
  if (rest > 0) {
    addSpacer(rest);
  }
  return pages;
};

export const usePageBreaks = (
  ref: React.RefObject<HTMLElement>,
  deps: React.DependencyList,
  onPages: (pages: number) => void,
) => {
  React.useEffect(() => {
    const content = ref.current;
    if (!content) {
      return;
    }

    let frame = 0;
    const observer = new MutationObserver(() => schedule());
    const observe = () =>
      observer.observe(content, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    const run = () => {
      observer.disconnect(); // spacers are not a content change
      onPages(paginate(content));
      observe();
    };
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(run);
    }

    observe();
    content.addEventListener("load", schedule, true); // images
    document.fonts?.ready.then(schedule);
    // web fonts are loaded in pieces as the letters appear: lay out again after each one
    document.fonts?.addEventListener("loadingdone", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      content.removeEventListener("load", schedule, true);
      document.fonts?.removeEventListener("loadingdone", schedule);
      content.querySelectorAll(`.${SPACER_CLASS}`).forEach((e) => e.remove());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
