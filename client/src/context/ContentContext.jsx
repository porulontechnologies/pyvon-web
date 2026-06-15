import { createContext, useContext, useState, useCallback } from 'react';
import { contentApi } from '../lib/api';
import { defaultContent } from '../lib/defaultContent';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [cache, setCache] = useState({});

  const getPageContent = useCallback(async (pageName) => {
    if (cache[pageName]) return cache[pageName];

    try {
      const data = await contentApi.getPage(pageName);
      // Merge fetched data over defaults
      const merged = { ...defaultContent[pageName], ...data };
      setCache(prev => ({ ...prev, [pageName]: merged }));
      return merged;
    } catch {
      // Fall back to defaults if API is unreachable
      const fallback = defaultContent[pageName] || {};
      setCache(prev => ({ ...prev, [pageName]: fallback }));
      return fallback;
    }
  }, [cache]);

  const updatePageContent = useCallback(async (pageName, sections) => {
    const data = await contentApi.updatePage(pageName, sections);
    // Invalidate cache so next fetch is fresh
    setCache(prev => {
      const next = { ...prev };
      delete next[pageName];
      return next;
    });
    return data;
  }, []);

  return (
    <ContentContext.Provider value={{ getPageContent, updatePageContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export const useContent = () => useContext(ContentContext);
