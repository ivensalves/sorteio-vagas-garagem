#  Sistema de sorteio de vagas de garagem

Aplicação web moderna para realizar sorteios de vagas de garagem em condomínios de forma **transparente, simples e segura**.

##  Descrição

**Sistema de sorteio de vagas de garagem** é uma solução desenvolvida em React que permite aos administradores e síndicos de condomínios realizar sorteios justos e documentados de vagas de garagem. A aplicação oferece uma interface intuitiva, totalmente baseada em navegador, sem necessidade de instalação complexa.

### Principais Características

-  **Sorteio Transparente**: Cada sorteio é realizado em tempo real com visualização clara do resultado
-  **Histórico Completo**: Mantém registro de todos os sorteios com data, hora e participantes
-  **Fácil de Usar**: Interface intuitiva e responsiva, acessível a qualquer pessoa
-  **Dados Persistentes**: Todos os dados são salvos automaticamente no navegador (localStorage)
-  **Vagas Flexíveis**: Suporta vagas simples e duplas/compartilhadas
-  **Logs Detalhados**: Registro completo de todas as ações realizadas
-  **Segurança**: Sem necessidade de banco de dados externo, dados locais
-  **Timestamps**: Cada sorteio inclui data e hora precisa (fuso horário Brasil)
-  **Ordenação Flexível**: Tabela de resultados com ordenação customizável por coluna

##  Funcionalidades

### 1. Gerenciamento de Unidades
- Cadastro de unidades (apartamentos/casas) do condomínio
- Entrada simples: uma unidade por linha
- Validação automática e limpeza de dados

### 2. Gerenciamento de Vagas
- Cadastro de vagas de garagem
- Suporte para vagas simples (ex: 10)
- Suporte para vagas duplas (ex: 10 Dupla 15)
- Interpretação inteligente de diferentes formatos

### 3. Sorteio de Unidade
- Sorteio aleatório de uma unidade participante
- Exibição clara do resultado
- Registro em log da ação

### 4. Sorteio de Vaga
- Sorteio aleatório de uma vaga disponível
- Tratamento automático de vagas duplas (com vaga secundária)
- Registro em log da ação

### 5. Histórico de Sorteios
- Tabela com todos os sorteios realizados
- Colunas: Unidade, Vaga, Sorteio (resultado/ID), Horário
- Ordenação clicável por qualquer coluna (crescente/decrescente)
- Remoção individual de sorteios com confirmação
- Timestamps precisos com fuso horário

### 6. Registro de Operações
- Log em tempo real de todas as ações
- Timestamps de cada operação
- Rastreabilidade completa do processo

##  Como Usar

### 1. Preparação Inicial
1. Abra a aplicação no navegador
2. Preencha o campo **"Sorteio"** com um identificador/nome para o sorteio (opcional)
3. Insira as unidades do condomínio no campo **"Unidades"** (uma por linha):
   `
   101
   102
   103
   104
   205
   `

4. Insira as vagas disponíveis no campo **"Vagas"**:
   `
   10
   11 Dupla 12
   15
   20 Dupla 21
   `

### 2. Realizando um Sorteio
1. Clique em **"Sortear Unidade"** para selecionar uma unidade aleatória
2. Clique em **"Sortear Vaga"** para selecionar uma vaga aleatória
3. Clique em **"Registrar Sorteio"** para confirmar a alocação
4. O resultado aparecerá na tabela com timestamp automático

### 3. Visualizando Resultados
- A tabela exibe todos os sorteios realizados
- Clique nos cabeçalhos da tabela para ordenar por coluna
- Clique no "" para remover um sorteio (se necessário)

### 4. Gerenciando Dados
- **Os dados são salvos automaticamente** no armazenamento local do navegador
- Você pode fechar o navegador e os dados persistem
- Use o log para rastrear todas as operações realizadas

##  Armazenamento de Dados

A aplicação utiliza **localStorage do navegador** para persistência de dados, incluindo:
- Lista de unidades
- Lista de vagas
- Todos os sorteios realizados
- Histórico completo de logs
- Nome/ID do sorteio

**Segurança**: Os dados ficam armazenados localmente no dispositivo, sem transmissão para servidores externos.

##  Instalação e Configuração

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone ou baixe o repositório:
`bash
git clone <seu-repositorio>
cd sorteio-vagas-garagem
`

2. Instale as dependências:
`bash
npm install
`

3. Inicie a aplicação em modo desenvolvimento:
`bash
npm start
`

A aplicação abrirá automaticamente em http://localhost:3000

## Lint (ESLint + Prettier)

Instruções rápidas para rodar o lint e a formatação no projeto.

- Rodar correções automáticas e formatação:
```npm run lint:fix
npm run format
```

- Verificar problemas restantes (lista de erros/warnings):
```powershell
npm run lint
```

##  Segurança e Privacidade

-  Nenhum dado é enviado para servidores externos
-  Todos os dados permanecem no dispositivo do usuário
-  Sorteios baseados em algoritmo Math.random()
-  Histórico completo auditável

##  Licença

Este projeto é fornecido como está, para uso interno de condomínios.

**Desenvolvido para garantir transparência e justiça nos sorteios de vagas de garagem.**

*Última atualização: Novembro 2025*
