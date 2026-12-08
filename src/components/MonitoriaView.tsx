import React, { useState } from 'react';
import { ShieldAlert, Scale, CheckCircle, Filter, Info } from 'lucide-react';
import { SafraPortfolioId, getPortfolioById } from '../data/safraPortfolios';
import {
  SAFRA_MONITORIA_BLOCKS,
  SAFRA_MONITORIA_RULES_SUMMARY
} from '../data/safraMonitoria';

interface MonitoriaViewProps {
  selectedPortfolio: SafraPortfolioId;
}

export const MonitoriaView: React.FC<MonitoriaViewProps> = ({ selectedPortfolio }) => {
  const [showAllPortfolios, setShowAllPortfolios] = useState(false);
  const activePortfolio = getPortfolioById(selectedPortfolio);

  const visibleBlocks = showAllPortfolios
    ? SAFRA_MONITORIA_BLOCKS
    : SAFRA_MONITORIA_BLOCKS.filter(block => block.portfolioId === selectedPortfolio);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#9a6f08] dark:text-[#f3cf65] uppercase tracking-wider mb-1">
              <Scale className="w-4 h-4" />
              <span>Matriz de Qualidade & Monitoria · {activePortfolio.fullName}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Critérios de Pontuação e Regras de NCG
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Exibindo {showAllPortfolios ? 'todas as carteiras Safra' : `apenas a carteira selecionada (${activePortfolio.shortName})`} para manter a tela limpa.
            </p>
          </div>

          <button
            onClick={() => setShowAllPortfolios(!showAllPortfolios)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              showAllPortfolios
                ? 'bg-[#0e2a5c] text-[#f3cf65] border-[#c59b27] dark:bg-[#d4af37] dark:text-[#081533]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#c59b27]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>{showAllPortfolios ? 'Filtrar só Carteira Ativa' : 'Comparar Todas as Carteiras'}</span>
          </button>
        </div>

        {/* Regras Gerais de Monitoria (compactas) */}
        <div className="mt-4 p-3.5 rounded-xl bg-[#f4f7fc] border border-[#d6c289] text-xs text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SAFRA_MONITORIA_RULES_SUMMARY.map((rule, idx) => (
            <div key={idx} className="flex items-start gap-1.5 leading-relaxed">
              <Info className="w-3.5 h-3.5 text-[#9a6f08] dark:text-[#f3cf65] shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {visibleBlocks.map(block => (
        <div
          key={block.id}
          className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-shadow ${
            block.isNCG ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200'
          }`}
        >
          <div
            className={`p-4 sm:px-6 flex items-center justify-between border-b ${
              block.isNCG
                ? 'bg-red-50/80 border-red-200'
                : 'bg-slate-50/80 border-slate-200'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                {block.isNCG ? (
                  <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-[#0e2a5c] dark:text-[#f3cf65] shrink-0" />
                )}
                <h3
                  className={`text-sm sm:text-base font-bold ${
                    block.isNCG ? 'text-red-950' : 'text-slate-900'
                  }`}
                >
                  {block.titulo}
                </h3>
              </div>
              <p
                className={`text-xs mt-0.5 ${
                  block.isNCG ? 'text-red-700' : 'text-slate-500'
                }`}
              >
                {block.subtitulo}
              </p>
            </div>
            {block.isNCG && (
              <span className="text-[11px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-red-600 text-white shadow-xs shrink-0">
                Falha Crítica (-100)
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-4 w-32">Peso</th>
                  <th className="py-2.5 px-4 w-60">Item Avaliado</th>
                  <th className="py-2.5 px-4">Critério de Qualidade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {block.rows.map((row, idx) => {
                  const isNCG = row.pesoTipo === 'ncg';
                  const isHigh = row.pesoTipo === 'high';
                  const isMid = row.pesoTipo === 'mid';

                  return (
                    <tr
                      key={idx}
                      className={`hover:bg-slate-50/70 transition-colors ${
                        isNCG ? 'bg-red-50/30' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-bold align-top">
                        {isNCG ? (
                          <span className="inline-block px-2 py-0.5 rounded font-mono font-extrabold text-[11px] bg-red-700 text-white">
                            {row.peso}
                          </span>
                        ) : isHigh ? (
                          <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-red-100 text-red-800">
                            {row.peso}
                          </span>
                        ) : isMid ? (
                          <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-amber-100 text-amber-800">
                            {row.peso}
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-slate-100 text-slate-700">
                            {row.peso}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 align-top font-bold text-slate-800">
                        {row.item}
                      </td>
                      <td className="py-3 px-4 align-top text-slate-600 leading-relaxed">
                        {row.criterio}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
