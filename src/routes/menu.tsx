import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SiteShell } from '@/components/site/site-shell';
import { PageHeading } from '@/components/site/page-heading';
import { Reveal } from '@/components/site/reveal';
import { Button } from '@/components/ui/button';
import { business, menu, pageHead } from '@/lib/business';
export const Route = createFileRoute('/menu')({ head: () => pageHead('O menu', 'Conheça hambúrgueres e especialidades do Duplo Cheeze no Laranjeiro. Menu e preços publicados na Uber Eats; confirme a oferta no restaurante.'), component: MenuPage });
function MenuPage() {
 const [filter, setFilter] = useState('Tudo');
 return <SiteShell><PageHeading eyebrow="À mesa no Laranjeiro" title={<>O TEU PRÓXIMO<br /><em>FAVORITO.</em></>}>Hambúrgueres e especialidades. A escolha é tua.</PageHeading><section className="section"><div className="menu-tabs" role="group" aria-label="Categorias do menu">{['Tudo','Hambúrgueres','Especialidades'].map(c => <Button key={c} variant={filter === c ? 'brand' : 'outline'} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</Button>)}</div><div className="menu-list">{menu.filter(m => filter === 'Tudo' || m.category === filter).map(m => <Reveal key={m.name} className="menu-item"><div className="menu-item-title"><h3>{m.name}</h3><span>{m.price}</span></div><p>{m.description}</p></Reveal>)}</div><p className="source-note">Fonte: <a href={business.order} target="_blank" rel="noreferrer">menu público do Duplo Cheeze na Uber Eats</a>. Preços da plataforma, que podem diferir dos praticados no restaurante. Oferta atual, alergénios e preços no local [A CONFIRMAR].</p><Button variant="brand" asChild><a href={business.order} target="_blank" rel="noreferrer">Consultar menu na Uber Eats<ArrowUpRight /></a></Button></section><section className="cta-band"><div><h2>QUAL VAI SER A TUA ESCOLHA?</h2><p>Para saber mais sobre os pratos ou alergénios, fala connosco.</p></div><Button variant="brand" asChild><a href={`tel:${business.phone}`}><Phone />Ligar agora<ArrowUpRight /></a></Button></section></SiteShell>;
}
