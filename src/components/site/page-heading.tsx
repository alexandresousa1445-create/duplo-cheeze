import { type ReactNode } from 'react';
export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) { return <section className="page-heading"><div className="page-heading-inner"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{children && <p>{children}</p>}</div></section>; }
