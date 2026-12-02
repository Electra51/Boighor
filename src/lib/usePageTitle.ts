import { useEffect } from 'react';

const SITE_NAME = 'Boighor';
const DEFAULT_TITLE = `${SITE_NAME} — Discover your next favourite book`;

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  }, [title]);
}
