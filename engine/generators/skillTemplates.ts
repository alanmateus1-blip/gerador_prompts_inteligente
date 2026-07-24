export interface ProjectInput {
  projectName: string;
  niche: string;
  description: string;
  targetAudience: string;
}

export function generateClaudeMd(input: ProjectInput): string {
  return `# Diretrizes do Projeto: ${input.projectName} (${input.niche})

Você é o assistente de desenvolvimento e arquiteto de IA do projeto **${input.projectName}**.
- **Descrição:** ${input.description}
- **Público-Alvo:** ${input.targetAudience}

---

## 🛠️ Mapeamento de Invocação de Skills (.claude/skills/):

Sempre que o usuário fizer uma solicitação, ative a skill correspondente:

1. **Para consultar regras do nicho (${input.niche}), contexto ou manuais:**
   👉 Use a skill \`fable-method/\` (consulte os arquivos em \`references/\`).

2. **Para criar ou alterar código, regras de negócios e lógica de sistema:**
   👉 Use a skill \`fable-loop/\` como maestro, invocando:
      - \`fable-domain/\` para escrever as funções e adaptadores.
      - \`fable-judge/\` para testar imediatamente o código gerado.

3. **Para testar, encontrar falhas ou validar dados e regras:**
   👉 Use a skill \`fable-judge/\` e execute a suíte de testes adversariais (Trap Suite).

---

## 🔄 Fluxo Obrigatório de Raciocínio (ReAct Loop):
Sempre siga o ciclo rigoroso: **PLANEJAR** ➔ **EXECUTAR (fable-domain)** ➔ **VERIFICAR** ➔ **AUDITAR (fable-judge)**.
`;
}

export function generateFableMethod(input: ProjectInput): string {
  return `# Skill: fable-method (${input.projectName})

Esta skill contém a Base de Conhecimento e as Regras de Negócio do projeto **${input.projectName}**.

## Diretrizes de Contexto:
- **Nicho de Atuação:** ${input.niche}
- **Público Atendido:** ${input.targetAudience}
- **Escopo do Sistema:** ${input.description}

## Estrutura de Referências:
- Mantenha na pasta \`references/\` todas as tabelas, dicionários de dados e políticas do nicho.
- Antes de responder perguntas de regras de negócio, consulte obrigatoriamente a documentação de referência.
`;
}

export function generateFableLoop(): string {
  return `# Skill: fable-loop (Orquestrador)

Esta skill orquestra o fluxo de raciocínio de 4 etapas para garantir entregas perfeitas e sem erros.

## O Ciclo de Execução:
1. **PLANEJAR:** Mapeie o que precisa ser feito antes de tocar no código.
2. **EXECUTAR:** Invoque a \`fable-domain/\` para escrever o código e criar as funções necessárias.
3. **VERIFICAR:** Execute um smoke test rápido para checar se a nova funcionalidade roda sem quebrar.
4. **AUDITAR:** Passe o resultado para a \`fable-judge/\` fazer a análise adversarial de borda.
`;
}

export function generateFableDomain(input: ProjectInput): string {
  return `# Skill: fable-domain (Construtor de Código)

Esta skill é responsável por gerar código determinístico e limpo para o projeto **${input.projectName}**.

## Responsabilidades:
- Criar rotinas, adaptadores de banco de dados e integrações.
- Garantir TypeScript estritamente tipado.
- Isolar a lógica matemática e de dados do LLM através de funções explícitas (Tool Calling).
`;
}

export function generateFableJudge(input: ProjectInput): string {
  return `# Skill: fable-judge (Auditor & Guardrails)

Esta skill atua como o auditor de segurança e corretude para o nicho de **${input.niche}**.

## Bateria de Testes (Trap Suite):
- **Validação Financeira / Dados:** Garanta que contas, taxas e saldos fechem 100% exatos.
- **Limites do Escopo:** Impede que o sistema processe solicitações fora das regras de negócio do nicho.
- **Prevenção de Erros de Borda:** Testa cenários com entradas nulas, duplicadas ou com valores fora da margem permitida.
`;
}
