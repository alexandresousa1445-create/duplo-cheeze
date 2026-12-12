import { createFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { SiteShell } from '@/components/site/site-shell';
import { PageHeading } from '@/components/site/page-heading';
import { Reveal } from '@/components/site/reveal';
import { Button } from '@/components/ui/button';
import { business, menu, pageHead } from '@/lib/business';

type CartLine = { name: string; price: string; quantity: number };
const euro = (value: string) => Number(value.replace('€', '').replace(',', '.').trim());

export const Route = createFileRoute('/menu')({
  head: () => pageHead('O menu', 'Conheça hambúrgueres e especialidades do Duplo Cheeze no Laranjeiro. Menu e preços publicados na Uber Eats; confirme a oferta no restaurante.'),
  component: MenuPage,
});

function MenuPage() {
  const [filter, setFilter] = useState('Tudo');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = useMemo(() => cart.reduce((sum, item) => sum + euro(item.price) * item.quantity, 0), [cart]);
  const add = (item: typeof menu[number]) => {
    setCart(current => {
      const found = current.find(line => line.name === item.name);
      return found
        ? current.map(line => line.name === item.name ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { name: item.name, price: item.price, quantity: 1 }];
    });
    setCartOpen(true);
  };
  const changeQuantity = (name: string, delta: number) => setCart(current => current
    .map(item => item.name === name ? { ...item, quantity: item.quantity + delta } : item)
    .filter(item => item.quantity > 0));
  const whatsappText = [
    'Olá, Duplo Cheeze! Gostaria de fazer este pedido:',
    ...cart.map(item => `• ${item.quantity} × ${item.name} — ${(euro(item.price) * item.quantity).toFixed(2).replace('.', ',')} €`),
    `Total indicativo: ${total.toFixed(2).replace('.', ',')} €`,
    '',
    'Podem confirmar a disponibilidade e o valor final? Obrigado!'
  ].join('\n');
  const whatsappUrl = `https://wa.me/351920279110?text=${encodeURIComponent(whatsappText)}`;

  return <SiteShell>
    <PageHeading eyebrow="À mesa no Laranjeiro" title={<>O TEU PRÓXIMO<br /><em>FAVORITO.</em></>}>Hambúrgueres e especialidades. A escolha é tua.</PageHeading>
    <section className="section menu-order-section">
      <div className="menu-toolbar">
        <div className="menu-tabs" role="group" aria-label="Categorias do menu">{['Tudo','Hambúrgueres','Especialidades'].map(c => <Button key={c} variant={filter === c ? 'brand' : 'outline'} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</Button>)}</div>
        <Button variant="outline" className="cart-toggle" onClick={() => setCartOpen(!cartOpen)} aria-expanded={cartOpen} aria-controls="order-cart"><ShoppingBag /> Carrinho <span className="cart-count">{totalItems}</span></Button>
      </div>
      <div className="menu-list">{menu.filter(m => filter === 'Tudo' || m.category === filter).map(m => <Reveal key={m.name} className="menu-item"><div className="menu-item-title"><h3>{m.name}</h3><span>{m.price}</span></div><p>{m.description}</p><Button variant="outline" size="sm" className="add-to-cart" onClick={() => add(m)}><Plus size={16}/> Adicionar</Button></Reveal>)}</div>
      <p className="source-note">Fonte: <a href={business.order} target="_blank" rel="noreferrer">menu público do Duplo Cheeze na Uber Eats</a>. Preços da plataforma, que podem diferir dos praticados no restaurante. Oferta atual, alergénios e preços no local [A CONFIRMAR].</p>
      {cartOpen && <Reveal className="cart-reveal"><aside id="order-cart" className="order-cart" aria-label="O teu carrinho">
        <div className="cart-heading"><div><span className="eyebrow">O teu pedido</span><h2>CARRINHO <span>({totalItems})</span></h2></div><Button variant="ghost" size="icon" aria-label="Fechar carrinho" onClick={() => setCartOpen(false)}>×</Button></div>
        {cart.length === 0 ? <p className="cart-empty">Ainda não adicionaste produtos. Escolhe os teus favoritos no menu.</p> : <>
          <ul className="cart-lines">{cart.map(item => <li className="cart-line" key={item.name}>
            <div className="cart-line-info"><strong>{item.name}</strong><span>{item.price} / unidade</span></div>
            <div className="cart-quantity"><Button variant="outline" size="icon" aria-label={`Retirar uma unidade de ${item.name}`} onClick={() => changeQuantity(item.name, -1)}><Minus size={14}/></Button><span>{item.quantity}</span><Button variant="outline" size="icon" aria-label={`Adicionar uma unidade de ${item.name}`} onClick={() => changeQuantity(item.name, 1)}><Plus size={14}/></Button><Button variant="ghost" size="icon" aria-label={`Remover ${item.name}`} onClick={() => setCart(current => current.filter(line => line.name !== item.name))}><Trash2 size={15}/></Button></div>
          </li>)}</ul>
          <div className="cart-total"><span>Total indicativo</span><strong>{total.toFixed(2).replace('.', ',')} €</strong></div>
          <p className="cart-disclaimer">O valor final, disponibilidade, entrega e pagamento serão confirmados pelo restaurante no WhatsApp.</p>
          <Button variant="brand" className="whatsapp-order" asChild><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle/> Enviar pedido por WhatsApp <ArrowUpRight/></a></Button>
          <Button variant="ghost" className="clear-cart" onClick={() => setCart([])}>Limpar carrinho</Button>
        </>}
      </aside></Reveal>}
      <Button variant="brand" asChild><a href={business.order} target="_blank" rel="noreferrer">Consultar menu na Uber Eats<ArrowUpRight /></a></Button>
    </section>
    <section className="cta-band"><div><h2>QUAL VAI SER A TUA ESCOLHA?</h2><p>Para saber mais sobre os pratos ou alergénios, fala connosco.</p></div><Button variant="brand" asChild><a href={`tel:${business.phone}`}>Ligar agora<ArrowUpRight /></a></Button></section>
  </SiteShell>;
}
