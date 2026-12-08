import React, { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Barcode,
  Info,
  AlertTriangle,
  CheckCircle2,
  Layers
} from 'lucide-react';
import {
  SAFRA_PORTFOLIOS,
  SafraPortfolioConfig,
  SafraPortfolioId
} from '../data/safraPortfolios';

interface PortfolioSelectorBarProps {
  selectedId: SafraPortfolioId;
  onSelect: (id: SafraPortfolioId) => void;
}

export const PortfolioSelectorBar: React.FC<PortfolioSelectorBarProps> = ({
  selectedId,
  onSelect
}) => {
  // Recolhido por padrão para evitar poluição visual na tela de atendimento
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const active: SafraPortfolioConfig =
    SAFRA_PORTFOLIOS.find(p => p.id === selectedId) ?? SAFRA_PORTFOLIOS[0];

  return (
    <section
      aria-label="Seleção de Carteira Safra"
      className="bg-white/95 dark:bg-[#0d1d40] border border-[#d6c289] dark:border-[#d4af37]/40 rounded-xl mb-4 shadow-xs overflow-hidden transition-all"
    >
      {/* Linha Superior: Identificação clara do segmento + Seletor compacto em pílulas */}
      <div className="px-3.5 py-2.5 sm:px-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 bg-gradient-to-r from-[#f5f8fd] via-white to-[#fdf8e7] dark:from-[#0a1938] dark:via-[#0d1d40] dark:to-[#182848] border-b border-slate-200/80 dark:border-[#1f3c73]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0e2a5c] dark:bg-[#d4af37] text-[#f3cf65] dark:text-[#081533] flex items-center justify-center shrink-0 shadow-2xs">
            <Briefcase className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#fef6dc] dark:bg-[#332508] text-[#8a6200] dark:text-[#f3cf65] border border-[#e7cf86] dark:border-[#b48617]">
                Carteira Ativa
              </span>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0a1f44] dark:text-white tracking-tight truncate">
                {active.fullName}
              </h2>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-300 hidden sm:inline">
                · {active.segmentTag}
              </span>
            </div>
          </div>
        </div>

        {/* Pílulas de troca rápida (1 clique) */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <div
            role="tablist"
            aria-label="Carteiras do Banco Safra"
            className="flex items-center gap-1 flex-wrap"
          >
            {SAFRA_PORTFOLIOS.map(portfolio => {
              const isSelected = portfolio.id === selectedId;
              return (
                <button
                  key={portfolio.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelect(portfolio.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0e2a5c] text-[#f3cf65] border-[#c59b27] dark:bg-[#d4af37] dark:text-[#081533] dark:border-[#f3cf65] shadow-2xs'
                      : 'bg-white/90 text-slate-600 border-slate-200 hover:border-[#c59b27]/70 hover:text-[#0e2a5c] dark:bg-[#132754] dark:text-slate-200 dark:border-[#244582] dark:hover:border-[#d4af37]/70 dark:hover:text-[#f3cf65]'
                  }`}
                >
                  {portfolio.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Faixa Inferior Compacta: Chips essenciais + Botão para expandir/recolher ficha completa */}
      <div className="px-3.5 py-2 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-[#0d1d40]">
        <div className="flex items-center gap-2 flex-wrap text-[11px]">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#132754] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#244582] font-medium">
            <Barcode className="w-3 h-3 text-[#9a6f08] dark:text-[#f3cf65]" />
            Boleto: <strong className="font-mono text-[#0a1f44] dark:text-[#f3cf65]">{active.barcodePrefix}</strong>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#132754] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#244582] font-medium">
            <Layers className="w-3 h-3 text-[#12326b] dark:text-[#f3cf65]" />
            {active.systems}
          </span>
          <span className="hidden md:inline text-slate-500 dark:text-slate-300 truncate max-w-md">
            {active.tagline}
          </span>
        </div>

        <button
          onClick={() => setIsDetailsOpen(!isDetailsOpen)}
          className="self-start sm:self-auto shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-[#d6c289] dark:border-[#b48617] bg-[#fdf8e7] dark:bg-[#332508] text-[#8a6200] dark:text-[#f3cf65] hover:bg-[#faf0cf] dark:hover:bg-[#44310b] transition-colors flex items-center gap-1 cursor-pointer"
          aria-expanded={isDetailsOpen}
        >
          <Info className="w-3 h-3" />
          <span>{isDetailsOpen ? 'Ocultar Ficha da Carteira' : 'Ver Ficha da Carteira'}</span>
          {isDetailsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Gaveta Expansível sob demanda: Características específicas sem poluir o atendimento */}
      {isDetailsOpen && (
        <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-[#1f3c73] bg-slate-50/70 dark:bg-[#091633] grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          {/* Coluna 1: O que é este Safra */}
          <div className="bg-white dark:bg-[#0d1d40] border border-slate-200 dark:border-[#1f3c73] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 font-extrabold text-[#0a1f44] dark:text-[#f3cf65] uppercase tracking-wider text-[11px]">
              <Info className="w-3.5 h-3.5 text-[#b88b1e] dark:text-[#f3cf65]" />
              <span>Qual Safra é este segmento?</span>
            </div>
            <p className="text-slate-600 dark:text-slate-200 leading-relaxed">
              {active.scopeSummary}
            </p>
            <div className="pt-2 border-t border-slate-100 dark:border-[#1f3c73] space-y-1 text-[11px]">
              <div>
                <strong className="text-[#0a1f44] dark:text-white">Confirmação Positiva:</strong>{' '}
                <span className="text-slate-600 dark:text-slate-200">{active.positiveConfirmation}</span>
              </div>
              <div>
                <strong className="text-[#0a1f44] dark:text-white">Central / Canal:</strong>{' '}
                <span className="text-slate-600 dark:text-slate-200">{active.centralAtendimento}</span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Características & Regras */}
          <div className="bg-white dark:bg-[#0d1d40] border border-slate-200 dark:border-[#1f3c73] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 font-extrabold text-[#0a1f44] dark:text-[#f3cf65] uppercase tracking-wider text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#12326b] dark:text-[#f3cf65]" />
              <span>Características da Carteira</span>
            </div>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-200 leading-relaxed">
              {active.characteristics.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#b88b1e] dark:text-[#f3cf65] font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Oferta & Alertas Críticos */}
          <div className="bg-white dark:bg-[#0d1d40] border border-slate-200 dark:border-[#1f3c73] rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 font-extrabold text-[#0a1f44] dark:text-[#f3cf65] uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#b88b1e] dark:text-[#f3cf65]" />
              <span>Oferta & Conformidade</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#f4f7fc] dark:bg-[#132754] border border-[#d6c289] dark:border-[#244582] text-[11px]">
              <strong className="block text-[#0a1f44] dark:text-[#f3cf65] mb-0.5">Ordem de Oferta:</strong>
              <span className="text-slate-700 dark:text-slate-200">{active.offerOrder}</span>
            </div>
            <div className="space-y-1.5">
              {active.criticalAlerts.map((alert, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-lg bg-amber-50/70 dark:bg-[#332508] border border-amber-200 dark:border-[#b48617] text-[11px] text-amber-950 dark:text-amber-100 flex items-start gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>{alert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
