import { useEffect, useState } from 'react';
import architectConfig from '@/data/architect-config.json';
import lawyerConfig from '@/data/lawyer-config.json';
import photographerConfig from '@/data/photographer-config.json';

// Importar otros configs si existen...

export const useAppData = () => {
  const [data] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const demoType = params.get('demo');

    // Mantenemos la lógica de carga por parámetro URL
    if (demoType === 'arquitecto') return architectConfig;
    if (demoType === 'abogado') return lawyerConfig;
    if (demoType === 'fotografo') return photographerConfig;

    return architectConfig; // Default por ahora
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