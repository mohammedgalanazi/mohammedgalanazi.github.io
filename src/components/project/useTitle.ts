import { useEffect } from 'react';

/** Same text as <title> in index.html. Put back on leaving, because a prerendered page starts with its own title. */
const HOME_TITLE = 'Mohammed Alanazi: drones, robots and AI';

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title;
    return () => { document.title = HOME_TITLE; };
  }, [title]);
}
