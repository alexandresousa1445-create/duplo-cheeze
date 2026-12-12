import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { SiteShell } from '@/components/site/site-shell';
import { PageHeading } from '@/components/site/page-heading';
import { Gallery } from '@/components/site/gallery';
import { Button } from '@/components/ui/button';
import { business, pageHead } from '@/lib/business';
export const Route = createFileRoute('/galeria')({ head: () => pageHead('Galeria', 'Veja o espaço e uma imagem de hambúrguer publicados na ficha Google Maps do Duplo Cheeze - Laranjeiro.'), component: GalleryPage });
function GalleryPage() { return <SiteShell><PageHeading eyebrow="O espaço e os sabores" title={<>UM OLHAR.<br /><em>DUPLO APETITE.</em></>}>Uma pequena seleção de imagens da nossa ficha Google Maps.</PageHeading><section className="section"><Gallery /><Button className="mt-8" variant="brand" asChild><a href={business.maps} target="_blank" rel="noreferrer">Mais fotografias no Google<ArrowUpRight /></a></Button></section></SiteShell>; }
