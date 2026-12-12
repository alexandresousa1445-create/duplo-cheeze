import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, CheckCircle, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { submitContact } from '@/lib/contact.functions';
import { contactSchema } from '@/lib/contact-schema';
export function ContactForm() {
  const submit = useServerFn(submitContact);
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (state === 'sending') return;
    const form = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({ name: form.get('name'), email: form.get('email'), message: form.get('message'), trap: form.get('website'), consent: form.get('consent') === 'on' });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Verifique os campos.'); setState('error'); return; }
    setState('sending'); setError('');
    try { const result = await submit({ data: parsed.data }); if (result.ok) setState('success'); else { setError('Não foi possível guardar a mensagem. Tente novamente ou ligue-nos.'); setState('error'); } } catch { setError('Não foi possível enviar. Tente novamente ou ligue-nos.'); setState('error'); }
  }
  if (state === 'success') return <div className="form-success" role="status"><CheckCircle size={40} /><h3>Mensagem recebida.</h3><p>Obrigado pelo seu contacto com o Duplo Cheeze.</p><Button variant="outline" onClick={() => setState('idle')}>Enviar outra mensagem<ArrowUpRight /></Button></div>;
  return <form onSubmit={send} className="contact-form"><h2>Vamos conversar?</h2><div className="form-row"><label>O seu nome<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Nome" /></label><label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="O seu email" /></label></div><label>Mensagem<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="O que gostaria de saber?" /></label><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div><label className="consent"><input type="checkbox" name="consent" required /><span>Aceito o tratamento dos meus dados para responder a esta mensagem. <Link to="/privacidade">Política de privacidade</Link>.</span></label>{error && <p className="form-error" role="alert">{error}</p>}<Button variant="brand" size="lg" type="submit" disabled={state === 'sending'}>{state === 'sending' ? <><LoaderCircle className="animate-spin" />A enviar…</> : <>Enviar mensagem<ArrowUpRight /></>}</Button></form>;
}
