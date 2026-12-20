import services from '../data/services.json';
import original from '../data/original-content.json';
import { forms } from '../../cms/forms.mjs';

export const groups = [
  { id: 'personas', title: 'Personas y hogar', icon: 'M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7', slugs: [
    'seguro-medico', 'seguro-de-vida', 'seguro-de-hogar', 'cuidado-de-personas',
  ] },
  { id: 'empresas', title: 'Empresas', icon: 'M3 21h18M5 21V4l9-2v19M14 9h5v12M9 7v1m0 3v1m0 3v1', slugs: [
    'paquetes-empresariales-y-pymes', 'beneficios-para-empleados', 'danos', 'obra-civil',
    'equipo-de-contratistas', 'transporte-de-mercancias', 'aeronaves-embarcaciones-o-drones-2',
  ] },
  { id: 'autos', title: 'Autos y flotillas', icon: 'M3 11l2-6h14l2 6v8H3zM3 11h18M6 15h2m8 0h2M5 19v2m14-2v2', slugs: [
    'car-insurance', 'automoviles', 'flotillas-vehiculares',
  ] },
  { id: 'finanzas', title: 'Líneas financieras', icon: 'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6zM8 12l3 3 5-6', slugs: [
    'lineas-financieras', 'protector-de-capital-privado', 'responsabilidad-civil-2',
  ] },
];

export function serviceBySlug(slug: string) {
  const service = services.find(s => s.slug === slug);
  if (!service) throw new Error('Unknown service ' + slug);
  return service;
}

export function servicePhoto(slug: string) {
  const widgets = original.pages[`/service/${slug}/`].widgets;
  return widgets.find(w => w.id === '37617846').images[0].src;
}

export function quote(variant: keyof typeof forms, choice?: string) {
  const form = forms[variant];
  if (!choice) return form.path;
  if (!form.choices.some(item => item.value === choice)) throw new Error('Unknown quote option ' + choice);
  return form.path + '?tipo=' + choice;
}
