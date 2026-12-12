import { describe, expect, it } from 'vitest';
import { openingStatus } from '@/lib/business';
import { contactSchema } from '@/lib/contact-schema';
describe('Confirmed opening hours in Lisbon', () => {
 it('opens Monday–Saturday at 10:00 and closes at 22:00', () => {
  for (const day of ['07','08','09','10','11','12']) {
   expect(openingStatus(new Date(`2026-12-${day}T09:59:00Z`)).open).toBe(false);
   expect(openingStatus(new Date(`2026-12-${day}T10:00:00Z`)).open).toBe(true);
   expect(openingStatus(new Date(`2026-12-${day}T21:59:00Z`)).open).toBe(true);
   expect(openingStatus(new Date(`2026-12-${day}T22:00:00Z`)).open).toBe(false);
  }
 });
 it('opens Sunday at 16:30 and closes at 22:00', () => {
  expect(openingStatus(new Date('2026-12-13T16:29:00Z')).open).toBe(false);
  expect(openingStatus(new Date('2026-12-13T16:30:00Z')).open).toBe(true);
  expect(openingStatus(new Date('2026-12-13T22:00:00Z')).open).toBe(false);
 });
 it('uses Lisbon daylight-saving time, not browser time', () => {
  expect(openingStatus(new Date('2026-07-06T09:00:00Z')).open).toBe(true);
  expect(openingStatus(new Date('2026-07-06T21:00:00Z')).open).toBe(false);
 });
});
describe('Contact validation', () => {
 const valid = { name:'Teste Website',email:'teste@example.com',message:'Mensagem de contacto de teste.',trap:'',consent:true };
 it('requires consent before accepting personal information', () => {
  expect(contactSchema.safeParse({...valid,consent:false}).success).toBe(false);
  expect(contactSchema.safeParse(valid).success).toBe(true);
 });
 it('rejects an invalid reply email', () => {
  expect(contactSchema.safeParse({...valid,email:'invalido'}).success).toBe(false);
 });
});
