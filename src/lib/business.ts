import burger from '@/assets/duplo-burger.jpg.asset.json';
import interior from '@/assets/duplo-interior.jpg.asset.json';
export const business = {
  name: 'Duplo Cheeze - Laranjeiro', phone: '+351920279110', displayPhone: '920 279 110',
  address: 'Av. 23 de Julho 363A', locality: '2810-291 Laranjeiro, Portugal',
  lat: 38.6590442, lng: -9.1559632,
  maps: 'https://maps.google.com/?cid=9788809417011912682',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=38.6590442,-9.1559632',
  order: 'https://www.ubereats.com/pt-en/store/duplo-cheeze-restaurant/4yM4LElESEakfK01bz_pTQ',
};
export const photos = [
  { url: burger.url, label: 'Duplo queijo. Duplo apetite.', alt: 'Hambúrguer com duas carnes e queijo, imagem publicada na ficha Google Maps', type: 'À mesa' },
  { url: interior.url, label: 'Um lugar no Laranjeiro.', alt: 'Interior do restaurante, com mesas de madeira e cadeiras, fotografia da ficha Google Maps', type: 'O espaço' },
];
export const menu = [
  { name: 'Cheese Burger', category: 'Hambúrgueres', description: 'Carne de 100 g, queijo, salada, tomate e cebola.', price: '5,75 €' },
  { name: 'Double Cheese', category: 'Hambúrgueres', description: 'Duas carnes de 100 g, queijo, salada, tomate e cebola.', price: '8,50 €' },
  { name: 'Chicken Burger', category: 'Hambúrgueres', description: 'Frango panado, queijo, salada, tomate e cebola.', price: '7,25 €' },
  { name: 'Tower Max', category: 'Hambúrgueres', description: 'Quatro carnes de 100 g, queijo, salada, tomate e cebola.', price: '10,50 €' },
  { name: 'Tikka Masala', category: 'Especialidades', description: 'Pedaços de frango tandoori, acompanhados de arroz.', price: '13,50 €' },
  { name: 'Butter Chicken', category: 'Especialidades', description: 'Frango com molho e arroz.', price: '13,50 €' },
  { name: 'Biryani', category: 'Especialidades', description: 'Peito de frango, arroz e molho biryani.', price: '11,00 €' },
  { name: 'Kebab', category: 'Especialidades', description: 'Kebab de vaca, arroz, batatas e salada.', price: '12,50 €' },
];
export function openingStatus(date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? '';
  const sunday = get('weekday') === 'Sun';
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const opening = sunday ? 990 : 600;
  return { open: minutes >= opening && minutes < 1320, hours: sunday ? '16:30–22:00' : '10:00–22:00' };
}
export function pageHead(title: string, description: string) {
  const fullTitle = `${title} | Duplo Cheeze - Laranjeiro`;
  return { meta: [{ title: fullTitle }, { name: 'description', content: description }, { property: 'og:title', content: fullTitle }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
