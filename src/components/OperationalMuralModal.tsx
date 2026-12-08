import React from 'react';
import { X, ShieldCheck, Zap } from 'lucide-react';
import { SafraPortfolioConfig } from '../data/safraPortfolios';

interface OperationalMuralModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickSearch: (term: string) => void;
  activePortfolio: SafraPortfolioConfig;
}

export const OperationalMuralModal: React.FC<OperationalMuralModalProps> = ({
  isOpen,
  onClose,
  onQuickSearch,
  activePortfolio
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040a18]/65 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#d6c289] dark:border-[#d4af37]/50 p-6 sm:p-7 relative text-slate-900">
        <div className="flex items-start justify-between pb-4 mb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">📢</span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0a1f44] dark:text-[#f3cf65] tracking-tight">
                Mural Operacional · {activePortfolio.fullName}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Banco Safra & Bulgarelli Advogados · Diretrizes Críticas da Carteira Selecionada
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            title="Fechar mural (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Atalhos Rápidos da Carteira Ativa */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            <Zap className="w-3.5 h-3.5 text-[#b88b1e] dark:text-[#f3cf65]" />
            <span>Atalhos Rápidos — {activePortfolio.shortName}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activePortfolio.quickSearchTerms.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onQuickSearch(item.query);
                  onClose();
                }}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#fdf8e7] dark:bg-[#132754] hover:bg-[#faf0cf] text-[#8a6200] dark:text-[#f3cf65] border border-[#e7cf86] dark:border-[#244582] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Destaques Operacionais */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0e2a5c] dark:text-[#f3cf65]" />
            <span>Orientações de Conformidade & Monitoria</span>
          </div>

          <div className="rounded-xl p-3.5 bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2.5 leading-relaxed">
            <div>
              <strong className="text-[#0a1f44] dark:text-[#f3cf65]">1. Confirmação Positiva ({activePortfolio.shortName}):</strong>{' '}
              {activePortfolio.positiveConfirmation}
            </div>
            <div>
              <strong className="text-[#0a1f44] dark:text-[#f3cf65]">2. Política Antifraude Oficial:</strong>{' '}
              Não aceitamos pagamentos via <strong>PIX ou transferência bancária</strong>; e-mail remetente{' '}
              <strong className="font-mono">bulgarellisf.com.br</strong>; beneficiário{' '}
              <strong>Banco Safra S.A</strong> (código <strong className="font-mono">422-7</strong>) e início do código de barras{' '}
              <strong className="font-mono">{activePortfolio.barcodePrefix}</strong>.
            </div>
            <div>
              <strong className="text-[#0a1f44] dark:text-[#f3cf65]">3. Meta de Monitoria & Experiência:</strong>{' '}
              Mínimo de <strong>3 contatos avaliados/mês</strong> com média mínima de <strong>85%</strong>. No 1º mês (experiência) é acompanhamento; a partir do 2º mês, média &lt; 85%, falta de Antifraude ou qualquer <strong>NCG (-100 pts)</strong> gera desconto em comissão.
            </div>
            <div>
              <strong className="text-[#0a1f44] dark:text-[#f3cf65]">4. Ordem de Oferta ({activePortfolio.shortName}):</strong>{' '}
              {activePortfolio.offerOrder}
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 bg-[#0e2a5c] hover:bg-[#163b7d] dark:bg-[#d4af37] dark:hover:bg-[#e5bd4b] text-[#f3cf65] dark:text-[#081533] font-bold rounded-xl text-sm transition-colors shadow-sm cursor-pointer border border-[#c59b27]"
        >
          Entendido, Continuar na Carteira {activePortfolio.shortName}
        </button>
      </div>
    </div>
  );
};
