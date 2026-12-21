import { useEffect, useState } from 'react';
import { niches, defaultNiche } from '@/data/niches';

export const useAppData = () => {
  const [data] = useState(() => {
    const demoType = new URLSearchParams(window.location.search).get('demo');
    return Object.hasOwn(niches, demoType) ? niches[demoType] : niches[defaultNiche];
  });

  useEffect(() => {
    const root = document.documentElement;
    const { variables, mode } = data.theme;

    // Inyección de la paleta profesional definida por el usuario
    Object.entries(variables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    mode === 'dark' ? root.classList.add('dark') : root.classList.remove('dark');
    document.title = data.seo.title;
  }, [data]);

  return data;
};
