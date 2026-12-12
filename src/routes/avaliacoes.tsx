import { createFileRoute } from '@tanstack/react-router';
import { Star, ArrowUpRight } from 'lucide-react';
import { SiteShell } from '@/components/site/site-shell';
import { PageHeading } from '@/components/site/page-heading';
import { Button } from '@/components/ui/button';
import { business, pageHead } from '@/lib/business';
export const Route = createFileRoute('/avaliacoes')({ head: () => pageHead('Avaliações', 'O Duplo Cheeze - Laranjeiro tem uma avaliação de 5,0/5 em 12 avaliações Google. Leia as opiniões na ficha do restaurante.'), component: Reviews });
function Reviews() { return <SiteShell><PageHeading eyebrow="A confiança de quem nos visita" title={<>À MESA, A OPINIÃO<br /><em>É TUA.</em></>}>Consulta as avaliações reais na nossa ficha Google.</PageHeading><section className="section"><div className="review-score"><strong>5,0</strong><div><span className="stars text-primary" aria-label="5 estrelas">{[1,2,3,4,5].map(s => <Star key={s} />)}</span><h3>12 avaliações no Google Maps</h3><p>Avaliação confirmada na ficha pública do restaurante.</p></div></div><Button variant="brand" className="mt-8" asChild><a href={business.maps} target="_blank" rel="noreferrer">Ler avaliações no Google<ArrowUpRight /></a></Button><p className="source-note">Não reproduzimos nomes ou citações de clientes sem autorização. Autorização para publicar testemunhos [A CONFIRMAR].</p></section></SiteShell>; }
