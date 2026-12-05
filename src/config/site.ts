export type SocialIcon = 'instagram' | 'tiktok' | 'whatsapp'

/** Dados institucionais centralizados. Altere aqui quando os contatos definitivos mudarem. */
export const SITE = {
  name: 'TERA',
  origin: 'https://www.terahubs.com.br',
  /** Canal institucional prioritário (Documento Mestre, seção 8). */
  email: 'teralabb@gmail.com',
  /** WhatsApp comercial. `url` usa wa.me (abre a conversa no app ou no WhatsApp Web). */
  whatsapp: { display: '(85) 99104-1549', url: 'https://wa.me/5585991041549' },
  /** Redes sociais oficiais, exibidas como ícones no rodapé e na seção de contato. */
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/teralab.br/', icon: 'instagram' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@tera38031', icon: 'tiktok' },
    { label: 'WhatsApp', url: 'https://wa.me/5585991041549', icon: 'whatsapp' },
  ] as { label: string; url: string; icon: SocialIcon }[],
  gaId: import.meta.env.VITE_GA_ID ?? '',
}
