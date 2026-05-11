// This file is now client-side compatible for static export
import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  subject: z.string().min(5, 'Assunto deve ter pelo menos 5 caracteres'),
  message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export async function sendContactEmail(data: ContactFormData) {
  // Validate data on the server side
  const validated = contactFormSchema.safeParse(data);
  
  if (!validated.success) {
    return { success: false, errors: validated.error.flatten().fieldErrors };
  }

  // Simulate sending an email
  console.log('Sending email to specified address...', validated.data);
  
  // In a real application, you would use a service like Resend or Nodemailer
  // Example with Resend (would require RESEND_API_KEY):
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'Contact Form <onboarding@resend.dev>',
  //   to: 'seu-email-especificado@exemplo.com',
  //   subject: `Novo Contato: ${validated.data.subject}`,
  //   text: `Nome: ${validated.data.name}\nE-mail: ${validated.data.email}\n\nMensagem:\n${validated.data.message}`,
  // });

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true };
}
