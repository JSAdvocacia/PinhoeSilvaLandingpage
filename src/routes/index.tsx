import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pinho e Silva & Associados — Advocacia Especializada" },
      {
        name: "description",
        content:
          "Pinho e Silva & Associados: ética e excelência em Direito Previdenciário (RPPS), Civil, Trabalho e Administrativo em Pontes e Lacerda - MT.",
      },
      { property: "og:title", content: "Pinho e Silva & Associados — Advocacia Especializada" },
      {
        property: "og:description",
        content:
          "Especialistas em Previdência do Servidor Público (RPPS). Planejamento, revisão de benefícios e simulador online.",
      },
      { property: "og:image", content: "/favicon.png" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPage,
});
