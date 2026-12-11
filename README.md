
# 💧 FlowState Water

Sistema web de monitoramento operacional, gestão de alertas e controle de passagem de turno para estações de tratamento de água e esgoto.

> **Status do Projeto:** 🚧 Em Desenvolvimento (2 de 8 etapas concluídas — Protótipo visual inicial ativo).

---

## 📋 Sobre o Projeto

O **FlowState Water** está sendo desenvolvido para digitalizar, centralizar e trazer rastreabilidade às rotinas operacionais de quatro áreas críticas da estação:
* **CAC**
* **ETA / ECA1**
* **ECA2 / ETE**
* **Ecas e ECA3**

**Princípio fundamental:** *Não basta o código funcionar na tela. Cada funcionalidade deve ser compreendida, testada e validada para representar corretamente a operação real da estação.*

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React + Vite
* **Estilização:** CSS / Design Responsivo (Mobile-First para acesso em campo)
* **Backend & Banco de Dados (Planejado):** Supabase (PostgreSQL, Auth e Row Level Security)

---

## 🗺️ Roadmap e Status de Desenvolvimento

O desenvolvimento segue um roteiro estruturado em 8 etapas:

### ✅ 1. Preparação do Ambiente (Concluída)
- [x] Configuração do ambiente Node.js, npm e VS Code.
- [x] Inicialização do projeto React com Vite e organização da estrutura de pastas.

### ✅ 2. Estrutura Visual do Sistema (Concluída - Versão Inicial)
- [x] Componente `Header` responsivo com identidade visual e logotipo.
- [x] Componente `Sidebar` com navegação e seleção dinâmica de áreas (`useState`).
- [x] `Dashboard` com títulos dinâmicos, indicadores operacionais e alertas filtrados por área.
- [x] Diferenciação visual de prioridades por cores.
*(Nota: Os dados exibidos atualmente são fictícios para validação de interface).*

### 🔄 3. Funcionalidades Operacionais do Dashboard (Próxima Etapa / Foco Atual)
- [ ] Cadastro e mapeamento dos **41 equipamentos** distribuídos entre as 4 áreas.
- [ ] Identificação detalhada dos estados operacionais de cada equipamento.
- [ ] Detalhamento de alertas, ocorrências, justificativas de falhas e alterações de parâmetros.
- [ ] Histórico de ocorrências e visão consolidada para líderes e supervisores.

### ⏳ 4. Passagem de Turno (Pendente)
- [ ] Fluxo de registro com identificação e confirmação independente (operador que entrega vs. operador que recebe) com data e hora.
- [ ] Bloqueio do painel operacional enquanto o recebimento estiver pendente (mantendo alertas críticos visíveis).
- [ ] Campo para ressalvas/observações no recebimento e acompanhamento por área.

### ⏳ 5. Banco de Dados e Autenticação (Pendente)
- [ ] Configuração do projeto no Supabase e autenticação de usuários.
- [ ] Modelagem das tabelas: perfis, áreas, equipamentos, passagens de turno, alertas, ocorrências, confirmações e permissões.

### ⏳ 6. Controle de Acesso e Segurança (Pendente)
- [ ] Definição de perfis (`Operador`, `Líder` e `Supervisor`).
- [ ] Gestão de acesso permanente a múltiplas áreas e acesso temporário com expiração automática (registrando autorizador, motivo e vigência).
- [ ] Implementação de **Row Level Security (RLS)** garantindo validação de permissões diretamente no banco de dados.

### ⏳ 7. Integração e Testes (Pendente)
- [ ] Substituição dos dados fictícios pela integração real com o Supabase.
- [ ] Testes de ponta a ponta (login, permissões, passagem de turno, histórico, responsividade mobile e tratamento de falhas/indisponibilidade).

### ⏳ 8. Publicação e Documentação (Pendente)
- [ ] Configuração de variáveis de ambiente e deploy da aplicação.
- [ ] Documentação técnica de arquitetura, manual de uso operacional e procedimentos de recuperação de dados.

---

## ⚙️ Metodologia de Trabalho

Cada entrega deste repositório segue rigorosamente 5 passos antes de avançar:
1. **Explicar:** Compreender o objetivo operacional antes de escrever código.
2. **Inspecionar:** Analisar os arquivos existentes antes de realizar modificações.
3. **Executar:** Desenvolver uma tarefa por vez de forma limpa.
4. **Testar:** Validar o comportamento na prática e corrigir desvios.
5. **Atualizar:** Marcar a etapa como concluída apenas após validação completa.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
* [Node.js](https://nodejs.org/) instalado (versão LTS recomendada)
* Gerenciador de pacotes `npm`

### Instalação e Execução

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/flowstate-water.git
```

2. Acesse a pasta do projeto:
```bash
cd flowstate-water
```

3. Instale as dependências:
```bash
npm install
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse a aplicação no navegador através do endereço indicado no terminal (geralmente `http://localhost:5173`).
