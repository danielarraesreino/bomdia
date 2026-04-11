# IPH - Gov Challenge SP: Monitoramento Remoto e Reinserção Social

🚀 **Visão Geral**
Este projeto é uma solução tecnológica desenvolvida para o Gov Challenge SP (FAPESP/PRODESP) em parceria com o Instituto Padre Haroldo (IPH). O objetivo central é o acompanhamento remoto digitalizado de ex-residentes (egressos) de Comunidades Terapêuticas, focando na prevenção de recaídas e na mensuração da eficácia da reinserção social através de dados de telemetria e instrumentos clínicos validados.

## 🛠️ Stack Tecnológica
A arquitetura foi projetada com foco em alta performance e acessibilidade para usuários com conectividade limitada:
* **Backend:** Node.js
* **Build/Performance:** Turbopack
* **Persistência Local (Offline-First):** PouchDB, garantindo que o egresso possa registrar dados mesmo sem internet.
* **Sincronização:** Node.js + CouchDB para integração de dados quando houver rede.
* **Interface:** Progressive Web App (PWA) de alta responsividade.

## 📊 Funcionalidades do MVP

### 1. Telemetria e Monitoramento Emocional
* **Integração EDA:** Consumo de dados de sensores de Atividade Eletrodérmica via Bluetooth para identificar picos de estresse e gatilhos fisiológicos de fissura (craving).
* **Check-in EMA:** Registro diário simplificado de humor e desejo de uso através de Avaliação Momentânea Ecológica.

### 2. Digitalização de Instrumentos Clínicos
O sistema automatiza a aplicação de escalas fundamentais para o sucesso do pós-tratamento:
* **QAEX (Questionário de Avaliação Externa):** Aplicado aos 3, 6, 9 e 12 meses pós-alta para medir moradia, emprego e vínculos.
* **ACSP (Comportamentos e Sensações):** Identificação precoce de risco de abandono do processo de recuperação.
* **Beck & IDATE:** Monitoramento mensal de sintomas de depressão e ansiedade.

### 3. Comunidade Digital de Recuperação (Gestão Participativa 4G)
* **Módulo CC&I e Feed Dialético:** O egresso atua como parceiro igualitário, combatendo o "tokenismo". O canal digital (Feed) o incentiva a postar suas Reivindicações, Preocupações e Questões via "Cards de Perspectiva", ativando um círculo hermenêutico-dialético assíncrono entre a equipe e usuários.
* **Mecanismo de Indicação por Contraste (Follow Oposto):** Fortalecendo o Critério de Justiça, o aplicativo instiga a validação coletiva sugerindo a interação com usuários de visões divergentes. O conflito construtivo gera Autenticidade Educativa.
* **Dashboards Compartilhados e Fóruns Transparentes:** Permite a visualização agregada de indicadores e o livre debate para a manutenção da "Comunidade como Método" dentro do ambiente digital, assegurando que negociações de valores e de regras ocorrem "em plena vista".

## 📉 Indicadores de Sucesso (KPIs)
O projeto utiliza o modelo de Pagamento Baseado em Valor (VBP), focando no Capital de Recuperação:
* Taxa de engajamento no app nos primeiros 90 dias.
* Redução de readmissões hospitalares e novos acolhimentos.
* Índice de reinserção produtiva (trabalho e renda).

## ⚖️ Governança e Ética
* **Execução:** Instituto Padre Haroldo Rahm (IPH)
* **Responsável Legal:** Lúcia Decot Sdoia
* **Coordenação Técnica:** Matheus Leite Praça
* **Supervisão Clínica:** Roberta Brait Nogueira Araújo
* **Privacidade:** Todos os dados são protegidos por criptografia e seguem o Termo de Consentimento Livre e Esclarecido (TCLE) aprovado.

---

## 🛠️ Como executar (Desenvolvimento)
1. Clone o repositório.
2. Instale as dependências: `npm install`
3. Inicie o ambiente com Turbopack: `npm run dev`
4. Sincronize o PouchDB local com o servidor (Configurar varáveis de ambiente no `.env` para apontar para o CouchDB/Node backend).

---

## Próximos Passos
* [x] Implementação da interface visual institucional (Base)
* [ ] Implementação de Telas de Login e Autenticação
* [ ] Interface de assinatura digital para o Termo de Consentimento (TCLE).
* [ ] Implementação da lógica de alertas baseada em picos de EDA (Node.js).
* [ ] Dashboard de Capital de Recuperação para gestores do IPH.

> **Instituto Padre Haroldo:** Prevenção, Cuidado e Educação.
