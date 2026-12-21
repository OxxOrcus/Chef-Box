# ChefBox — MVP de Assinatura de Marmitas Personalizadas

MVP construído em **1 prompt** no **Lovable** como entrega final do desafio da DIO, focado em validar uma tese de negócio real com o mínimo de complexidade técnica e fechamento manual via WhatsApp.

## 1. A dor escolhida
Pessoas que trabalham ou estudam em ritmo intenso perdem horas semanais cozinhando ou gastam demais com delivery caro e pouco nutritivo. O **ChefBox** resolve isso oferecendo marmitas semanais personalizadas com escolha rápida de quantidade, proteína e dia de entrega.

## 2. Tamanho de mercado & Business Model Canvas (Resumo)
- **TAM:** Mercado brasileiro de alimentação pronta e delivery saudável (~bilhões/ano).
- **SAM:** Adultos urbanos de 22 a 45 anos que compram marmitas ou delivery semanalmente.
- **SOM:** 30 a 50 assinantes ativos em um único bairro/região para validação inicial (receita recorrente estimada de R$ 6.000 a R$ 15.000/mês).
- **Proposta de Valor:** Praticidade semanal com personalização rápida e atendimento direto.
- **Canais:** Landing page + fechamento no WhatsApp.
- **Fontes de Receita:** Assinatura semanal recorrente (planos de 5, 10, 14 ou 20 marmitas).
- **Estrutura de Custos:** Insumos, embalagens, cozinha/preparo e logística local.

## 3. Tese do MVP e o que ficou manual de propósito
- **Tese validada:** "Clientes preferem montar um plano semanal rápido e confirmar no WhatsApp do que navegar por um cardápio complexo."
- **Manual de propósito (Fase 1):**
  - Cobrança e envio de link de pagamento via WhatsApp (sem gateway Stripe ainda).
  - Gestão inicial de leads e clientes no painel `/admin` com persistência em `localStorage`.
  - Confirmação de rota de entrega feita diretamente com o cliente.

## 4. Como foi construído
- **Stack:** React, TypeScript, Tailwind CSS, shadcn/ui, `lucide-react`.
- **Execução:** Gerado em um único mega prompt focado em economia de créditos (sem imagens geradas por IA e com seed de dados local para demonstração).
- **Ajustes realizados:** *(descreva aqui caso faça algum ajuste extra no Lovable, ou deixe: "Aplicação validada de ponta a ponta sem necessidade de correções extras.")*

## 5. Aplicação Publicada
- **Link do MVP no ar:** `https://SEU-LINK-AQUI.lovable.app`
- **Repositório:** Código completo e público neste repositório GitHub.

## 6. Telas
*(Adicione aqui 1 print da Landing Page e 1 print do Painel `/admin`)*<img width="1286" height="798" alt="image" src="https://github.com/user-attachments/assets/cdf36542-8706-4555-bb89-997d43852f9d" />
