import { useEffect } from "react";

const SITE_NAME = "KinFeast";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    // Some pages carry the site name themselves (KinFeast Business · Brands);
    // do not stack a second KinFeast in front of those.
    document.title = title.startsWith(SITE_NAME)
      ? title
      : `${SITE_NAME} - ${title}`;
  }, [title]);
}