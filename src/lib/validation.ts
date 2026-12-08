import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama maksimal 100 karakter."),
  email: z
    .string()
    .trim()
    .email("Format alamat email tidak valid.")
    .max(150, "Email maksimal 150 karakter."),
  subject: z
    .string()
    .trim()
    .min(3, "Subjek minimal 3 karakter.")
    .max(150, "Subjek maksimal 150 karakter."),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter.")
    .max(3000, "Pesan maksimal 3000 karakter."),
  // Field honeypot anti-spam: dibaca di /api/contact untuk menyaring bot secara diam-diam
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;