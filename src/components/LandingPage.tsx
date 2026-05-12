import { useState } from "react";
import { Users, Scale, Calculator, Mail, ExternalLink, MapPin, Phone, Globe, MessageSquare, X } from "lucide-react";
import logoUrl from "@/assets/logo-pinho-silva.jpeg";

type SectionKey = "quem-somos" | "servicos" | "simulador" | "contato" | "fale-conosco";

const NAV: { key: SectionKey; label: string; icon: typeof Users }[] = [
  { key: "quem-somos", label: "Quem Somos", icon: Users },
  { key: "servicos", label: "Nossos Serviços", icon: Scale },
  { key: "simulador", label: "Simulador de Aposentadoria", icon: Calculator },
  { key: "contato", label: "Contato", icon: Mail },
  { key: "fale-conosco", label: "Fale Conosco", icon: MessageSquare },
];

const WHATSAPP_NUMBER = "5565992509878";
const WHATSAPP_DISPLAY = "(65) 9.9250-9878";
const EMAIL = "contato@pinhoesilva.adv.br";
const SITE = "www.pinhoesilva.adv.br";
const ADDRESS = "Av. Irineo Souto e Silva, 236, Novo Horizonte, Pontes e Lacerda - MT";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export default function LandingPage() {
  const [active, setActive] = useState<SectionKey>("quem-somos");
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background text-foreground">
      {/* Header fixo */}
      <header className="h-36 shrink-0 bg-white border-b border-border flex items-center justify-center px-6 relative z-20 shadow-soft">
        <Logo />
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 shrink-0 bg-primary text-primary-foreground flex flex-col">
          <nav className="py-8 px-4 space-y-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActive(item.key)}
                  className={[
                    "w-full text-left px-4 py-3 rounded-md flex items-center gap-3 transition-all duration-300 group",
                    isActive
                      ? "bg-gold text-gold-foreground shadow-soft"
                      : "hover:bg-white/5 hover:translate-x-1",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-sm tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex-1 flex items-center justify-center pointer-events-none px-6 py-8 overflow-hidden">
            <img
              src={logoUrl}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="w-full max-w-[180px] opacity-[0.07] mix-blend-luminosity select-none"
            />
          </div>

          <div className="p-4 border-t border-white/10">
            <button
              onClick={() => setContactOpen(true)}
              className="w-full px-4 py-3 rounded-md bg-gold text-gold-foreground font-medium text-sm tracking-wide transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-elegant"
            >
              <MessageSquare className="h-4 w-4" />
              Entrar em Contato Conosco
            </button>
            <p className="mt-4 text-[11px] text-white/50 text-center font-serif italic">
              Ética. Excelência. Tradição.
            </p>
          </div>
        </aside>

        {/* Conteúdo dinâmico */}
        <main className="flex-1 overflow-y-auto">
          <div key={active} className="animate-fade-in-up h-full">
            {active === "quem-somos" && <QuemSomos />}
            {active === "servicos" && <Servicos />}
            {active === "simulador" && <Simulador />}
            {active === "contato" && <Contato />}
            {active === "fale-conosco" && <FaleConosco />}
          </div>
        </main>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-transform"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}

function Logo() {
  return (
    <img
      src={logoUrl}
      alt="Pinho e Silva & Associados"
      className="h-28 md:h-32 w-auto object-contain"
      loading="eager"
      decoding="async"
    />
  );
}

function SectionShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-5xl mx-auto px-10 py-12">
      <p className="text-xs uppercase tracking-[0.4em] text-gold font-medium mb-3">{eyebrow}</p>
      <h1 className="text-4xl md:text-5xl text-coffee mb-8">{title}</h1>
      <div className="h-px w-24 bg-gold mb-10" />
      {children}
    </div>
  );
}

function QuemSomos() {
  return (
    <SectionShell eyebrow="O Escritório" title="Quem Somos">
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3 space-y-5 text-base leading-relaxed text-foreground/80">
          <p className="text-lg font-serif italic text-coffee">
            "Pinho e Silva & Associados é um escritório pautado pela ética e excelência técnica."
          </p>
          <p>
            Com anos de experiência na defesa dos direitos dos cidadãos e servidores públicos, atuamos com
            seriedade, transparência e compromisso com cada cliente. Cada caso é tratado com a profundidade
            técnica que merece e a sensibilidade humana que exige.
          </p>
          <p>
            Nossa atuação é guiada por princípios sólidos: <span className="text-coffee font-medium">ética</span>,{" "}
            <span className="text-coffee font-medium">discrição</span> e{" "}
            <span className="text-coffee font-medium">resultados consistentes</span>.
          </p>
          <div className="pt-4 border-t border-gold/40">
            <p className="font-serif italic text-coffee text-lg">
              "Se é seu Direito, é nosso dever defendê-lo"
            </p>
          </div>
        </div>
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {[
            { n: "+ 5", l: "Anos de experiência" },
            { n: "RPPS", l: "Especialistas" },
            { n: "100%", l: "Dedicação ao cliente" },
            { n: "MT", l: "e Região Centro-Oeste" },
          ].map((s) => (
            <div key={s.l} className="bg-coffee text-primary-foreground border border-coffee rounded-md p-5 shadow-soft">
              <p className="font-serif text-3xl text-gold">{s.n}</p>
              <p className="text-xs text-white/70 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function Servicos() {
  const items = [
    {
      title: "Direito Previdenciário",
      desc: "Especialistas em Previdência do Servidor Público (RPPS). Planejamento e revisão de benefícios.",
      featured: true,
    },
    { title: "Direito Civil", desc: "Família, sucessões e contratos." },
    { title: "Direito do Trabalho", desc: "Defesa de direitos trabalhistas e relações de emprego." },
    { title: "Direito Administrativo", desc: "Assessoria em processos administrativos e concursos públicos." },
  ];

  return (
    <SectionShell eyebrow="Áreas de atuação" title="Nossos Serviços">
      <div className="grid sm:grid-cols-2 gap-5">
        {items.map((it) => (
          <article
            key={it.title}
            className="rounded-md p-6 border border-coffee bg-coffee text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-serif text-xl text-gold">{it.title}</h3>
              {it.featured && (
                <span className="text-[10px] uppercase tracking-[0.2em] bg-gold text-gold-foreground px-2 py-1 rounded">
                  Destaque
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-white/80">{it.desc}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

function Simulador() {
  return (
    <SectionShell eyebrow="Ferramenta exclusiva" title="Simulador de Aposentadoria">
      <div className="bg-coffee text-primary-foreground border border-coffee rounded-lg p-12 text-center shadow-elegant">
        <Calculator className="h-12 w-12 text-gold mx-auto mb-6" />
        <p className="text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
          Ferramenta exclusiva para simulação em <span className="text-gold font-medium">Regimes Próprios de Previdência</span>{" "}
          (RPPS). Calcule rapidamente cenários de aposentadoria e planeje seu futuro com segurança técnica.
        </p>
        <a
          href="https://www.simulador.pinhoesilva.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gold text-gold-foreground px-8 py-4 rounded-md font-medium tracking-wide hover:bg-gold/90 transition-all hover:scale-[1.02] shadow-elegant"
        >
          Acessar Simulador de Aposentadoria (RPPS)
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </SectionShell>
  );
}

function Contato() {
  const items = [
    { icon: MapPin, label: "Localização", value: ADDRESS, href: MAPS_URL },
    { icon: WhatsAppIcon, label: "WhatsApp", value: WHATSAPP_DISPLAY, href: `https://wa.me/${WHATSAPP_NUMBER}` },
    { icon: Mail, label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Globe, label: "Site", value: SITE, href: `https://${SITE}` },
  ];

  return (
    <SectionShell eyebrow="Fale conosco" title="Contato">
      <div className="grid sm:grid-cols-2 gap-5">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <a
              key={it.label}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-coffee text-primary-foreground border border-coffee rounded-md p-5 flex items-start gap-4 hover:border-gold hover:shadow-elegant transition-all"
            >
              <div className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-gold-foreground transition-colors shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.25em] text-gold/80">{it.label}</p>
                <p className="text-sm text-white mt-1 break-words">{it.value}</p>
              </div>
            </a>
          );
        })}
      </div>
    </SectionShell>
  );
}

function FaleConosco() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", celular: "", mensagem: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Fale Conosco — ${form.nome}`);
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nE-mail: ${form.email}\nCelular/WhatsApp: ${form.celular}\n\nDúvida / Pergunta:\n${form.mensagem}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <SectionShell eyebrow="Envie sua mensagem" title="Fale Conosco">
      {sent ? (
        <div className="bg-coffee text-primary-foreground border border-coffee rounded-lg p-10 text-center shadow-elegant">
          <div className="h-14 w-14 rounded-full bg-gold/20 mx-auto flex items-center justify-center mb-4">
            <Mail className="h-6 w-6 text-gold" />
          </div>
          <h3 className="font-serif text-2xl text-gold mb-3">Mensagem recebida</h3>
          <p className="text-white/80 max-w-md mx-auto leading-relaxed">
            Obrigado, em breve um dos nossos especialistas retornará sua mensagem.
          </p>
          <button
            onClick={() => {
              setSent(false);
              setForm({ nome: "", email: "", celular: "", mensagem: "" });
            }}
            className="mt-6 px-6 py-2 rounded-md bg-gold text-gold-foreground text-sm font-medium hover:scale-[1.02] transition-transform"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-coffee text-primary-foreground border border-coffee rounded-lg p-8 md:p-10 shadow-elegant space-y-5 max-w-2xl">
          <p className="text-sm text-white/70 leading-relaxed">
            Preencha seus dados e descreva sua dúvida. Sua mensagem será encaminhada para{" "}
            <span className="text-gold">{EMAIL}</span> e responderemos com brevidade.
          </p>

          {([
            { key: "nome", label: "Nome completo", type: "text", max: 100 },
            { key: "email", label: "E-mail", type: "email", max: 255 },
            { key: "celular", label: "Celular / WhatsApp", type: "text", max: 30 },
          ] as const).map((field) => (
            <div key={field.key}>
              <label className="block text-[11px] uppercase tracking-[0.25em] text-gold/80 mb-2">
                {field.label}
              </label>
              <input
                required
                type={field.type}
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                maxLength={field.max}
                className="w-full px-3 py-2 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm"
              />
            </div>
          ))}

          <div>
            <label className="block text-[11px] uppercase tracking-[0.25em] text-gold/80 mb-2">
              Sua dúvida ou pergunta
            </label>
            <textarea
              required
              rows={5}
              value={form.mensagem}
              onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
              maxLength={1000}
              className="w-full px-3 py-2 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold text-gold-foreground py-3 rounded-md font-medium tracking-wide hover:scale-[1.01] transition-transform shadow-soft"
          >
            Enviar mensagem
          </button>
        </form>
      )}
    </SectionShell>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", celular: "", mensagem: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Contato site — ${form.nome}`);
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nE-mail: ${form.email}\nCelular: ${form.celular}\n\nMensagem:\n${form.mensagem}`,
    );
    // Abre cliente de e-mail do usuário enviando para o escritório
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-40 bg-coffee/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-up">
      <div className="bg-white rounded-lg shadow-elegant w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 h-8 w-8 rounded-full hover:bg-secondary flex items-center justify-center text-coffee"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        {sent ? (
          <div className="p-10 text-center">
            <div className="h-14 w-14 rounded-full bg-gold/20 mx-auto flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-coffee" />
            </div>
            <h3 className="font-serif text-2xl text-coffee mb-2">Mensagem enviada</h3>
            <p className="text-sm text-muted-foreground">Sua mensagem foi enviada, em breve retornaremos.</p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2 rounded-md bg-coffee text-primary-foreground text-sm"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-1">Fale conosco</p>
              <h3 className="font-serif text-2xl text-coffee">Entrar em Contato</h3>
            </div>

            {(["nome", "email", "celular"] as const).map((field) => (
              <div key={field}>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  {field === "nome" ? "Nome" : field === "email" ? "E-mail" : "Celular"}
                </label>
                <input
                  required
                  type={field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  maxLength={field === "email" ? 255 : 100}
                  className="w-full px-3 py-2 rounded-md border border-border bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">
                Mensagem (Demanda / Serviço)
              </label>
              <textarea
                required
                rows={4}
                value={form.mensagem}
                onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                maxLength={1000}
                className="w-full px-3 py-2 rounded-md border border-border bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-coffee text-primary-foreground py-3 rounded-md font-medium tracking-wide hover:bg-coffee/90 transition-colors shadow-soft"
            >
              Enviar sua mensagem
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l.6.953-1.005 3.668 3.384-.88zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.296-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.371-.025-.52-.074-.149-.668-1.612-.916-2.207-.241-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
    </svg>
  );
}
