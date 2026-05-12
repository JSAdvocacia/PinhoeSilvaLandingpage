## Objetivo

Adicionar um novo item no menu lateral chamado **"Fale Conosco"** que abre uma seção com formulário. Ao enviar, a mensagem é encaminhada para `contato@pinhoesilva.adv.br` e o usuário vê a confirmação: *"Obrigado, em breve um dos nossos especialistas retornará sua mensagem"*.

## Mudanças

### 1. Novo item no menu lateral (`src/components/LandingPage.tsx`)
Adicionar ao array `NAV`, logo após "Contato":
- `{ key: "fale-conosco", label: "Fale Conosco", icon: MessageSquare }`

### 2. Nova seção `FaleConosco`
Renderizada quando `active === "fale-conosco"`. Conteúdo:
- Título "Fale Conosco" com o mesmo padrão visual (`SectionShell`).
- Formulário com os campos:
  - **Nome** (obrigatório)
  - **E-mail** (obrigatório)
  - **Celular / WhatsApp** (obrigatório)
  - **Dúvida / Pergunta** (textarea, obrigatório)
- Validação client-side com `zod` (limites de tamanho, formato de e-mail).
- Botão "Enviar mensagem".
- Após envio bem-sucedido, substituir o formulário pela mensagem:
  *"Obrigado, em breve um dos nossos especialistas retornará sua mensagem."*

### 3. Envio do e-mail — duas opções

**Opção A — Lovable Cloud + Lovable Email (recomendado):**
- Habilita Lovable Cloud.
- Configura domínio de e-mail.
- Cria server route pública `/api/public/contact` que recebe o formulário, valida, e envia o e-mail para `contato@pinhoesilva.adv.br` usando a infraestrutura de e-mail integrada (com fila/retry).
- Vantagens: e-mail sai automaticamente, sem depender do cliente do usuário, com boa entregabilidade.
- Requer: aprovação para ativar Lovable Cloud + configuração de domínio de envio (subdomínio delegado às nameservers da Lovable).

**Opção B — `mailto:` (sem backend):**
- Igual ao `ContactModal` atual: monta um link `mailto:` e abre o cliente de e-mail do visitante.
- Não envia de fato pelo servidor — depende do visitante ter um app de e-mail configurado e clicar em "enviar".
- Sem custo de configuração, mas menos confiável.

## Pergunta antes de implementar

Antes de codificar, preciso saber qual opção prefere para o envio (A ou B). A opção A é mais robusta, mas exige ativar Lovable Cloud e configurar um subdomínio de e-mail.
