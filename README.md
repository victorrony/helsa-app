# HELSA - Software de Gestão de Turnos

Sistema web para gestão de escalas e cálculo de remuneração de profissionais de saúde, desenvolvido com tecnologias modernas para alta performance e usabilidade.

![Status do Projeto](https://img.shields.io/badge/status-concluído-success)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Prisma](https://img.shields.io/badge/Prisma-6-blue)
![SQLite](https://img.shields.io/badge/SQLite-DB-blue)

## 🚀 Funcionalidades

### 📅 Gestão de Escalas
- **Visualização de Calendário**: Interface intuitiva para visualizar e selecionar turnos.
- **Regra de 48 horas**: Agendamentos permitidos apenas com 48h de antecedência.
- **Seleção Exclusiva**: Bloqueio automático de horários já preenchidos.

### 💰 Cálculo de Remuneração Automático
O sistema calcula o valor do turno baseando-se na categoria profissional e tipo de turno:
- **Diurno**: Valor base.
- **Noturno**: Acréscimo de **15%**.
- **Feriado**: Acréscimo de **200%**.
- **Feriado Noturno**: Acréscimo de **220%**.

### 🔒 Segurança & Controle
- **Autenticação**: Acesso via Código Pessoal (Access Code).
- **Regra de 24 horas**: Modificações/Cancelamentos travados com menos de 24h para o turno.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [Next.js 16](https://nextjs.org/) (App Router), React, Vanilla CSS (Premium UI).
- **Backend**: Next.js Server Components e API Routes.
- **Banco de Dados**: SQLite (via [Prisma ORM](https://www.prisma.io/)).
- **Linguagem**: TypeScript.

---

## ⚙️ Instalação e Execução

### Pré-requisitos
- Node.js (v18+)
- NPM

### Passo a Passo

1. **Clone o repositório**
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd helsa-app
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure o Banco de Dados**
   O projeto usa SQLite, então não é necessário configurar servidor externo. Apenas inicialize o banco:
   ```bash
   npx prisma db push
   ```

4. **Popule o Banco (Seed)**
   Cria categorias (Enfermeiro, Técnico, etc.) e um usuário padrão:
   ```bash
   npx tsx prisma/seed.ts
   ```

5. **Inicie o Servidor**
   ```bash
   npm run dev
   ```
   Acesse [http://localhost:3000](http://localhost:3000).

---

## 🔑 Acesso Padrão

O seed cria um usuário padrão para testes:
- **Nome**: Victor Rony
- **Código de Acesso**: `123456`

---

## 🎨 Legenda do Calendário

- 🟢 **Verde**: Turnos agendados para você.
- 🔴 **Vermelho**: Turnos ocupados por outros profissionais (ou bloqueados).
- ⚫ **Vazio/Transparente**: Horários disponíveis.

---

## 📂 Estrutura do Projeto

- `/app`: Páginas e Rotas da API.
- `/components`: Componentes UI (Calendário, Modais).
- `/lib`: Lógica de negócios (Cálculos, Cliente Prisma).
- `/prisma`: Schema do banco de dados e script de seed.
- `/styles`: Estilos globais CSS.

---

Desenvolvido por **Antigravity** com Next.js.
