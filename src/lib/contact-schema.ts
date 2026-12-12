import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Indique o seu nome.').max(100),
  email: z.email('Indique um email válido.').max(254),
  message: z.string().trim().min(10, 'Escreva uma mensagem com pelo menos 10 caracteres.').max(3000),
  trap: z.string().max(200).default(''),
  consent: z.literal(true, { error: 'É necessário aceitar o tratamento dos dados para enviar a mensagem.' }),
});
