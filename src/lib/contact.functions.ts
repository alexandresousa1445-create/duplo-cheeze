import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('contact_submissions').insert({ id, name: data.name, email: data.email, message: data.message, trap: data.trap });
    if (error) { console.error('Contact submission could not be stored', error.code); return { ok: false }; }
    if (!data.trap) {
      const { notifyOwner } = await import('@lovable.dev/email-js');
      await notifyOwner({ subject: 'Duplo Cheeze — nova mensagem', text: `Nome: ${data.name}\nEmail: ${data.email}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` });
    }
    return { ok: true };
  });
