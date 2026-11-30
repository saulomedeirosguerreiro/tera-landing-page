import { SITE } from '../config/site'
import type { Lang } from './types'

/**
 * Textos legais (LGPD). ATENÇÃO: rascunho técnico que descreve o tratamento
 * de dados realmente feito pelo site. Deve passar por revisão jurídica antes
 * da publicação (Documento Mestre, seção 12).
 */
export interface LegalDoc {
  title: string
  updated: string
  intro: string
  sections: { heading: string; body?: string[]; list?: string[] }[]
}

export type LegalKind = 'privacy' | 'cookies'

const email = SITE.email

export const legal: Record<Lang, Record<LegalKind, LegalDoc>> = {
  pt: {
    privacy: {
      title: 'Política de Privacidade',
      updated: '30 de novembro de 2026',
      intro:
        'Esta política explica como a TERA trata dados pessoais neste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).',
      sections: [
        {
          heading: '1. Quem é o controlador',
          body: [
            `A TERA é a controladora dos dados pessoais tratados neste site. Para qualquer assunto relacionado a privacidade, escreva para ${email}.`,
          ],
        },
        {
          heading: '2. Quais dados coletamos',
          list: [
            'Dados que você informa no formulário de agendamento: nome completo, empresa, e-mail corporativo, telefone/WhatsApp, áreas de interesse, descrição da necessidade e informações adicionais.',
            'Dados de navegação, somente se você consentir com cookies de análise: páginas e seções visualizadas, cliques em botões, origem do acesso, tipo de dispositivo e localização aproximada.',
            'Preferências técnicas guardadas no seu navegador: escolha de cookies e registro de que a abertura do site já foi exibida.',
          ],
        },
        {
          heading: '3. Para que usamos os dados',
          list: [
            'Responder à sua solicitação e organizar uma apresentação comercial (base legal: procedimentos preliminares a contrato, a pedido do titular, e consentimento).',
            'Entender, de forma agregada, como o site é utilizado e melhorá-lo (base legal: consentimento).',
            'Proteger o site contra spam e uso abusivo (base legal: legítimo interesse).',
          ],
        },
        {
          heading: '4. Com quem compartilhamos',
          body: ['Não vendemos dados pessoais. Utilizamos os seguintes operadores para o funcionamento do site:'],
          list: [
            'Google (Google Forms / Google Workspace): recebe e armazena as solicitações enviadas pelo formulário, na conta institucional da TERA.',
            'Google Analytics 4: métricas de uso, apenas com o seu consentimento.',
            'Vercel: hospedagem do site e da função que encaminha o formulário.',
          ],
        },
        {
          heading: '5. Transferência internacional',
          body: [
            'Os operadores acima podem processar dados em servidores localizados fora do Brasil, adotando as salvaguardas previstas na LGPD.',
          ],
        },
        {
          heading: '6. Por quanto tempo guardamos',
          body: [
            'Os dados do formulário são mantidos pelo tempo necessário para atender à sua solicitação e ao relacionamento comercial decorrente dela, e eliminados quando deixarem de ser necessários ou quando você solicitar, ressalvadas obrigações legais.',
          ],
        },
        {
          heading: '7. Seus direitos',
          body: ['Como titular, você pode solicitar a qualquer momento:'],
          list: [
            'Confirmação da existência de tratamento e acesso aos dados.',
            'Correção de dados incompletos, inexatos ou desatualizados.',
            'Anonimização, bloqueio ou eliminação de dados desnecessários.',
            'Portabilidade, informação sobre compartilhamentos e revogação do consentimento.',
          ],
        },
        {
          heading: '8. Canal para solicitações',
          body: [
            `Envie sua solicitação para ${email} com o assunto “Privacidade”. Responderemos nos prazos previstos na LGPD. Você também pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).`,
          ],
        },
        {
          heading: '9. Segurança',
          body: [
            'O site utiliza conexão criptografada (HTTPS), validação dos dados no navegador e no servidor e mecanismos contra envios automatizados. Nenhum dado do formulário é gravado em banco de dados próprio do site.',
          ],
        },
        {
          heading: '10. Alterações',
          body: ['Esta política pode ser atualizada. A data da última atualização aparece no topo desta página.'],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      updated: '30 de novembro de 2026',
      intro:
        'Esta política descreve os cookies e tecnologias de armazenamento local utilizados neste site e como você pode gerenciá-los.',
      sections: [
        {
          heading: '1. O que são cookies',
          body: [
            'Cookies e tecnologias semelhantes (como o armazenamento local do navegador) são pequenos registros guardados no seu dispositivo para lembrar preferências ou medir o uso de um site.',
          ],
        },
        {
          heading: '2. Estritamente necessários',
          body: ['São indispensáveis ao funcionamento do site e não dependem de consentimento:'],
          list: [
            'tera-consent (armazenamento local): guarda a sua escolha sobre cookies. Duração: 12 meses.',
            'tera-intro (armazenamento de sessão): registra que a abertura do site já foi exibida. Duração: até fechar a aba.',
          ],
        },
        {
          heading: '3. Cookies de análise (opcionais)',
          body: ['Só são ativados se você aceitar. Utilizamos o Google Analytics 4:'],
          list: [
            '_ga: distingue visitantes de forma pseudonimizada. Duração: até 2 anos.',
            '_ga_<ID>: mantém o estado da sessão. Duração: até 2 anos.',
          ],
        },
        {
          heading: '4. Como gerenciar',
          body: [
            'Você pode aceitar, rejeitar ou personalizar os cookies opcionais no aviso exibido na primeira visita e, depois, a qualquer momento, pelo link “Preferências de cookies” no rodapé. Também é possível apagar cookies nas configurações do seu navegador.',
          ],
        },
        {
          heading: '5. Contato',
          body: [`Dúvidas sobre esta política: ${email}.`],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: 'Privacy Policy',
      updated: 'November 30, 2026',
      intro:
        'This policy explains how TERA handles personal data on this website, in accordance with Brazil’s General Data Protection Law (Law No. 13,709/2018 — LGPD).',
      sections: [
        {
          heading: '1. Who is the controller',
          body: [
            `TERA is the controller of the personal data processed on this website. For any privacy-related matter, write to ${email}.`,
          ],
        },
        {
          heading: '2. What data we collect',
          list: [
            'Data you provide in the booking form: full name, company, work email, phone/WhatsApp, areas of interest, description of your need and additional information.',
            'Browsing data, only if you consent to analytics cookies: pages and sections viewed, button clicks, traffic source, device type and approximate location.',
            'Technical preferences stored in your browser: your cookie choice and a record that the site intro has already been shown.',
          ],
        },
        {
          heading: '3. Why we use the data',
          list: [
            'To reply to your request and arrange a commercial presentation (legal basis: preliminary steps to a contract at the data subject’s request, and consent).',
            'To understand, in aggregate, how the site is used and to improve it (legal basis: consent).',
            'To protect the site against spam and abuse (legal basis: legitimate interest).',
          ],
        },
        {
          heading: '4. Who we share it with',
          body: ['We do not sell personal data. We use the following processors to operate the site:'],
          list: [
            'Google (Google Forms / Google Workspace): receives and stores requests sent through the form, in TERA’s institutional account.',
            'Google Analytics 4: usage metrics, only with your consent.',
            'Vercel: hosting of the site and of the function that forwards the form.',
          ],
        },
        {
          heading: '5. International transfers',
          body: [
            'The processors above may process data on servers located outside Brazil, adopting the safeguards provided for in the LGPD.',
          ],
        },
        {
          heading: '6. How long we keep it',
          body: [
            'Form data is kept for as long as necessary to handle your request and the resulting business relationship, and deleted when no longer needed or when you request it, subject to legal obligations.',
          ],
        },
        {
          heading: '7. Your rights',
          body: ['As a data subject, you may request at any time:'],
          list: [
            'Confirmation that processing exists and access to your data.',
            'Correction of incomplete, inaccurate or outdated data.',
            'Anonymization, blocking or deletion of unnecessary data.',
            'Portability, information about sharing, and withdrawal of consent.',
          ],
        },
        {
          heading: '8. How to make a request',
          body: [
            `Send your request to ${email} with the subject “Privacy”. We will respond within the time limits set by the LGPD. You may also contact Brazil’s National Data Protection Authority (ANPD).`,
          ],
        },
        {
          heading: '9. Security',
          body: [
            'The site uses an encrypted connection (HTTPS), data validation in the browser and on the server, and mechanisms against automated submissions. No form data is written to a database owned by the site.',
          ],
        },
        {
          heading: '10. Changes',
          body: ['This policy may be updated. The date of the last update appears at the top of this page.'],
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      updated: 'November 30, 2026',
      intro:
        'This policy describes the cookies and local storage technologies used on this website and how you can manage them.',
      sections: [
        {
          heading: '1. What cookies are',
          body: [
            'Cookies and similar technologies (such as browser local storage) are small records kept on your device to remember preferences or measure how a site is used.',
          ],
        },
        {
          heading: '2. Strictly necessary',
          body: ['These are essential for the site to work and do not depend on consent:'],
          list: [
            'tera-consent (local storage): stores your cookie choice. Duration: 12 months.',
            'tera-intro (session storage): records that the site intro has already been shown. Duration: until the tab is closed.',
          ],
        },
        {
          heading: '3. Analytics cookies (optional)',
          body: ['Only activated if you accept. We use Google Analytics 4:'],
          list: [
            '_ga: distinguishes visitors in a pseudonymized way. Duration: up to 2 years.',
            '_ga_<ID>: keeps session state. Duration: up to 2 years.',
          ],
        },
        {
          heading: '4. How to manage them',
          body: [
            'You can accept, reject or customize optional cookies in the notice shown on your first visit and, later, at any time through the “Cookie preferences” link in the footer. You can also delete cookies in your browser settings.',
          ],
        },
        {
          heading: '5. Contact',
          body: [`Questions about this policy: ${email}.`],
        },
      ],
    },
  },
}
