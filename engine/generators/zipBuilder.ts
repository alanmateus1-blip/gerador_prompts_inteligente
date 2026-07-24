import JSZip from "jszip";
import { saveAs } from "file-saver";
import {
  ProjectInput,
  generateClaudeMd,
  generateFableMethod,
  generateFableLoop,
  generateFableDomain,
  generateFableJudge,
} from "./skillTemplates";

export async function buildAndDownloadZip(input: ProjectInput): Promise<void> {
  const zip = new JSZip();

  // 1. Arquivo Mestre da Raiz (CLAUDE.md)
  zip.file("CLAUDE.md", generateClaudeMd(input));

  // 2. Pasta Mestre das Skills
  const skillsFolder = zip.folder(".claude/skills");

  if (skillsFolder) {
    // Skill: fable-method (Regras & Referências)
    const methodFolder = skillsFolder.folder("fable-method");
    methodFolder?.file("SKILL.md", generateFableMethod(input));
    const referencesFolder = methodFolder?.folder("references");
    referencesFolder?.file(
      "regras_base.md",
      `# Regras Gerais do Nicho: ${input.niche}\n\n- Adicione aqui as políticas e documentos específicos do projeto.`,
    );

    // Skill: fable-loop (Orquestrador)
    const loopFolder = skillsFolder.folder("fable-loop");
    loopFolder?.file("SKILL.md", generateFableLoop());

    // Skill: fable-domain (Código & Funções)
    const domainFolder = skillsFolder.folder("fable-domain");
    domainFolder?.file("SKILL.md", generateFableDomain(input));

    // Skill: fable-judge (Auditor & Guardrails)
    const judgeFolder = skillsFolder.folder("fable-judge");
    judgeFolder?.file("SKILL.md", generateFableJudge(input));
  }

  // 3. Gera o arquivo final e inicia o download
  const content = await zip.generateAsync({ type: "blob" });
  const fileName = `${input.projectName.toLowerCase().replace(/\s+/g, "-")}-architecture.zip`;
  saveAs(content, fileName);
}
