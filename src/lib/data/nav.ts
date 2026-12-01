import { IMD_SITE_URL } from "./imd"

export const NAV_ITEMS = [
  { label: "Início", href: "#hero" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Produtos", href: "#produtos" },
  { label: "IMD", href: IMD_SITE_URL },
  { label: "Jornada", href: "#jornada" },
  { label: "Serviços", href: "#servicos" },
  { label: "Médicos", href: "#medicos" },
  { label: "FAQ", href: "#faq" },
] as const

export const NAV_CTA = {
  label: "Falar com Atendimento",
  href: "https://wa.me/5531971511855?text=Ol%C3%A1%21%20Vim%20pelo%20site%20do%20Hospital%20S%C3%A3o%20Rafael%20e%20gostaria%20de%20falar%20com%20a%20equipe%20de%20atendimento%20do%20IMD.",
} as const
