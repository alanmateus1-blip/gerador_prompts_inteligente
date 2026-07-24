"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Download, Cpu, CheckCircle2 } from "lucide-react";
import { ProjectInput } from "@/engine/generators/skillTemplates";
import { buildAndDownloadZip } from "@/engine/generators/zipBuilder";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState<ProjectInput>({
    projectName: "",
    niche: "",
    description: "",
    targetAudience: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setIsSuccess(false);

    try {
      await buildAndDownloadZip(formData);
      setIsSuccess(true);
    } catch (error) {
      console.error("Erro ao gerar o pacote:", error);
      alert("Houve um erro ao gerar a arquitetura.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            <Cpu className="w-4 h-4" /> Engine de Meta-Engenharia de IA
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Prompt Architect AI
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg">
            Gere arquiteturas limpas e prontas com as 4 habilidades automáticas
            (Método, Loop, Domínio e Juiz) para seus novos projetos.
          </p>
        </div>

        {/* Card do Formulário */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Nome do Projeto
                </label>
                <input
                  type="text"
                  name="projectName"
                  required
                  placeholder="Ex: PanisOps AI"
                  value={formData.projectName}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Nicho de Atuação
                </label>
                <input
                  type="text"
                  name="niche"
                  required
                  placeholder="Ex: Padaria e Panificação"
                  value={formData.niche}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Público-Alvo
              </label>
              <input
                type="text"
                name="targetAudience"
                required
                placeholder="Ex: Padeiros e Gerentes de Produção"
                value={formData.targetAudience}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Descrição & Regras do Sistema
              </label>
              <textarea
                name="description"
                rows={3}
                required
                placeholder="Descreva o que o aplicativo faz e quais os objetivos principais..."
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>Compilando Arquitetura de IA...</span>
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  <span>Baixar Pacote de Arquitetura (.ZIP)</span>
                </span>
              )}
            </button>
          </form>

          {isSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="text-sm font-medium">
                Projeto compilado com sucesso! O download do arquivo .zip foi
                iniciado.
              </span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
