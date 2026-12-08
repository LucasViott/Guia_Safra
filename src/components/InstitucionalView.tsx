import React from 'react';
import { Building2, Info, Briefcase } from 'lucide-react';
import { SafraPortfolioId, getPortfolioById } from '../data/safraPortfolios';

interface InstitucionalViewProps {
  selectedPortfolio: SafraPortfolioId;
}

export const InstitucionalView: React.FC<InstitucionalViewProps> = ({ selectedPortfolio }) => {
  const activePortfolio = getPortfolioById(selectedPortfolio);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-[#9a6f08] dark:text-[#f3cf65] uppercase tracking-wider mb-1">
          <Building2 className="w-4 h-4" />
          <span>Institucional & Governança</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Banco Safra & Bulgarelli Advogados
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          História, valores e conformidade operacional no atendimento às carteiras do Banco Safra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-[#0a1f44] border border-[#d4af37] text-[#f3cf65] font-extrabold flex items-center justify-center text-sm shadow-xs">
              S
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Banco Safra</h3>
              <p className="text-xs text-slate-500">Banco Safra S.A · Código Bancário 422-7</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Instituição financeira fundada pela família <strong>Safra</strong> (origem libanesa), com atuação no Brasil desde a década de <strong>1950</strong> e trajetória consolidada sob a liderança de <strong>Joseph Safra</strong>. Opera com soluções de crédito automotivo (CDC/Leasing), consignado, energia solar/agro e recuperação pós-leilão.
          </p>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg text-xs text-slate-600 space-y-1">
            <div>• Beneficiário Oficial: Banco Safra S.A / Banco Safra SA</div>
            <div>• Código do Banco: <strong className="font-mono">422-7</strong></div>
            <div>• Pagamentos: Exclusivamente por boleto/canais autorizados (nunca via PIX ou TED)</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-[#b88b1e] dark:bg-[#d4af37] text-white dark:text-[#081533] font-extrabold flex items-center justify-center text-sm shadow-xs">
              BA
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Bulgarelli Advogados</h3>
              <p className="text-xs text-slate-500">Recuperação & Inovação</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Escritório especializado na recuperação amigável e judicial das carteiras do Banco Safra. Lema operacional: <em>&ldquo;Conduta consultiva gera acordos sustentáveis.&rdquo;</em>
          </p>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg text-xs text-slate-600 space-y-1">
            <div>• Valores: Ética em cada atitude · Foco no cliente sempre · Excelência em resultados</div>
            <div>• Domínio oficial de e-mail: <strong className="font-mono">bulgarellisf.com.br</strong></div>
            <div>• Central Consignado: <strong className="font-mono">0800 020 1720</strong> (Seg–Sex 08h–20h | Sáb 08h–14h)</div>
          </div>
        </div>
      </div>

      {/* Card da Carteira Ativa */}
      <div className="bg-white border border-[#d6c289] dark:border-[#d4af37]/50 rounded-xl p-5 shadow-xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8a6200] dark:text-[#f3cf65]">
          <Briefcase className="w-4 h-4" />
          <span>Segmento Selecionado no Momento: {activePortfolio.fullName}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {activePortfolio.scopeSummary}
        </p>
      </div>

      <div className="bg-[#f4f7fc] border border-[#d6c289] rounded-xl p-4 sm:p-5 text-xs text-blue-950 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#9a6f08] dark:text-[#f3cf65] shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block text-sm font-bold text-blue-900 mb-0.5">
            Regra Fundamental de Apresentação & Ética:
          </strong>
          O operador deve se apresentar informando seu primeiro nome, em nome da <strong>Bulgarelli Advogados</strong> representando o credor <strong>Banco Safra</strong>, avisar que a ligação é gravada logo no início e preservar sempre a imagem do Banco Safra e do cliente.
        </div>
      </div>
    </div>
  );
};
