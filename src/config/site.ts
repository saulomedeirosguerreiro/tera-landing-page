/** Dados institucionais centralizados. Altere aqui quando os contatos definitivos mudarem. */
export const SITE = {
  name: 'TERA',
  origin: 'https://www.terahubs.com.br',
  /** Canal institucional prioritário (Documento Mestre, seção 8). */
  email: 'teralabb@gmail.com',
  /** Redes sociais oficiais: preencha quando existirem; o rodapé só exibe as que tiverem URL. */
  social: [] as { label: string; url: string }[],
  gaId: import.meta.env.VITE_GA_ID ?? '',
}
