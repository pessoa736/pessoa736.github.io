// Ways to support Davi's work, listed on /apoiar and linked from the footer.
// To switch a new option on: fill in `href` and set `ativo: true`. Order = order on the page.

export interface OpcaoApoio {
  id: string;
  nome: string;
  descricao: string; // one line: who the option is for
  href: string;
  ativo: boolean;
}

export const opcoesApoio: OpcaoApoio[] = [
  {
    id: "github-sponsors",
    nome: "GitHub Sponsors",
    descricao: "apoio mensal ou único pelo GitHub, com cartão. funciona de qualquer país.",
    href: "https://github.com/sponsors/pessoa736",
    ativo: true,
  },
  // next ones, once created. Pix: use a random key, never CPF, phone or e-mail.
  { id: "pix", nome: "Pix", descricao: "qualquer valor, na hora, sem taxa.", href: "", ativo: false },
  { id: "ko-fi", nome: "Ko-fi", descricao: "um café avulso, sem criar conta.", href: "", ativo: false },
];
