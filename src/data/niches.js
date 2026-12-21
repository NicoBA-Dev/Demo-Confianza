// Cada clave es el valor de ?demo= en el enlace. La usan la página y middleware.js
import architect from './architect-config.json';
import lawyer from './lawyer-config.json';
import photographer from './photographer-config.json';

export const niches = {
  arquitecto: architect,
  abogado: lawyer,
  fotografo: photographer,
};

export const defaultNiche = 'arquitecto';
