import { useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { photos, business } from '@/lib/business';
export function Gallery() {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];
  return <><Dialog><div className="gallery-grid">{photos.map((p, i) => <DialogTrigger key={p.url} asChild><Button variant="photo" className={`gallery-image gallery-image-${i}`} onClick={() => setSelected(i)} aria-label={`Ampliar: ${p.label}`}><img src={p.url} alt={p.alt} loading="lazy" width="1200" height="900" /><span className="gallery-caption"><span>{p.type}</span><Expand /></span></Button></DialogTrigger>)}</div><DialogContent className="lightbox"><DialogTitle>{photo?.label}</DialogTitle><DialogDescription>Fotografia da ficha Google Maps · autorização de publicação [A CONFIRMAR]</DialogDescription><img src={photo?.url} alt={photo?.alt} /><div className="lightbox-controls"><Button variant="outline" size="icon" aria-label="Fotografia anterior" onClick={() => setSelected((selected + photos.length - 1) % photos.length)}><ArrowLeft /></Button><span>{selected + 1} / {photos.length}</span><Button variant="outline" size="icon" aria-label="Fotografia seguinte" onClick={() => setSelected((selected + 1) % photos.length)}><ArrowRight /></Button></div></DialogContent></Dialog><p className="photo-credit">Fotografias: <a href={business.maps} target="_blank" rel="noreferrer">ficha Google Maps</a> · direitos de publicação [A CONFIRMAR]</p></>;
}
