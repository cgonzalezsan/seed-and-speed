import { useEffect, useRef } from "react";
import { dispatchEvent } from "hyam-core/utils/eventTarget";

/**
 * Global window.onscroll hook. Dispatches "on-scroll-window" event on window scroll.
 * NOTE: Adding a global event for window scroll events makes it easier to
 * listen to this event anywhere without accidentally overriding
 * window.onscroll handler
 */
export const useOnScrollWindow = () => {
  const scrollTopPrev = useRef(0);

  useEffect(() => {
    window.onscroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollTopDiff = scrollTopPrev.current - scrollTop;
      scrollTopPrev.current = scrollTop;
      const direction = scrollTopDiff < 0 ? "down" : "up";

      dispatchEvent({
        name: "on_scroll_window",
        detail: {
          scrollTop,
          direction,
        },
      });
    };
  }, []);
};
