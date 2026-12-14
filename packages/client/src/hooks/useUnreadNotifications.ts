import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { getUnreadNotificationCount } from "../api/notifications.api";

/**
 * Unread badge for the navbar. Refreshes on navigation and once a minute, so
 * the count is never more than a minute stale without polling hard.
 */
export function useUnreadNotifications(enabled: boolean) {
  const [count, setCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    if (!enabled) {
      setCount(0);
      return;
    }

    let cancelled = false;

    const load = () => {
      getUnreadNotificationCount()
        .then((unread) => {
          if (!cancelled) setCount(unread);
        })
        .catch(() => {
          /* A badge is not worth an error state. */
        });
    };

    load();
    const timer = window.setInterval(load, 60000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [enabled, location.pathname]);

  return count;
}
