import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X, Phone, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { business, openingStatus } from '@/lib/business';
const links = [{ to: '/' as const, text: 'Início' }, { to: '/menu' as const, text: 'O menu' }, { to: '/sobre' as const, text: 'Sobre nós' }, { to: '/galeria' as const, text: 'Galeria' }, { to: '/contactos' as const, text: 'Contactos' }];
export function Brand() { return <span className="brand"><span>DUPLO<span className="brand-star">✳</span></span><span>CHEEZE<span className="brand-dot">.</span></span></span>; }
export function OpenStatus() {
  const [status, setStatus] = useState<ReturnType<typeof openingStatus> | null>(null);
  useEffect(() => { const update = () => setStatus(openingStatus(new Date())); update(); const id = setInterval(update, 60000); return () => clearInterval(id); }, []);
  return <span className={`open-status ${status?.open ? 'is-open' : ''}`}><span className="status-dot" />{status ? status.open ? 'Aberto agora · até às 22:00' : `Fechado agora · hoje ${status.hours}` : 'Seg.–sáb. 10:00–22:00'}</span>;
}
export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if (!open) return; const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close); }, [open]);
  return <><a className="skip-link" href="#main">Saltar para o conteúdo</a><header className="site-header"><div className="header-inner"><Link to="/" aria-label="Duplo Cheeze — início"><Brand /></Link><nav className="desktop-nav" aria-label="Navegação principal">{links.map(l => <Link key={l.to} to={l.to} activeProps={{ className: 'nav-active' }} activeOptions={{ exact: true }}>{l.text}</Link>)}</nav><Button asChild variant="brand" className="header-call"><a href={`tel:${business.phone}`}><Phone />Ligar agora<ArrowUpRight /></a></Button><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>{open && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel">{links.map(l => <Link key={l.to} to={l.to}>{l.text}<ArrowUpRight /></Link>)}<a href={`tel:${business.phone}`}><Phone />{business.displayPhone}</a></nav>}</header><main id="main">{children}</main><footer className="site-footer"><div className="footer-top"><Link to="/"><Brand /></Link><p>O teu próximo encontro<br />é no Laranjeiro.</p><Button asChild variant="hero"><a href={business.directions} target="_blank" rel="noreferrer">Vem conhecer-nos<ArrowUpRight /></a></Button></div><div className="footer-details"><span><MapPin size={16} />{business.address}, Laranjeiro</span><a href={`tel:${business.phone}`}><Phone size={16} />{business.displayPhone}</a><a href={business.maps} target="_blank" rel="noreferrer"><Star size={16} />5,0 no Google</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Duplo Cheeze - Laranjeiro</span><div><Link to="/avaliacoes">Avaliações</Link><Link to="/privacidade">Privacidade e cookies</Link></div><span>Feito para dar vontade.</span></div></footer><Button asChild variant="brand" size="icon" className="floating-call"><a href={`tel:${business.phone}`} aria-label="Ligar para Duplo Cheeze"><Phone /></a></Button></>;
}
