import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Square,
  X,
  RotateCcw,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { SafraPortfolioId, getPortfolioById } from '../data/safraPortfolios';

export interface ChecklistItem {
  id: string;
  etapa: '1. Abertura' | '2. Sondagem' | '3. Negociação' | '4. Fechamento';
  texto: string;
  peso: string;
  isNCG?: boolean;
}

const CHECKLIST_BY_PORTFOLIO: Record<SafraPortfolioId, ChecklistItem[]> = {
  call_center: [
    { id: 'cc_apres', etapa: '1. Abertura', texto: '1º nome, Bulgarelli Advogados, credor Banco Safra e aviso de gravação no início', peso: '-2 pts cada' },
    { id: 'cc_conf', etapa: '1. Abertura', texto: 'Confirmação Positiva (2 dados): 3 primeiros ou 2 últimos CPF + Nome completo', peso: '-2 pts cada' },
    { id: 'cc_divida', etapa: '2. Sondagem', texto: 'Informar motivo do contato (-2), dias em atraso (-4) e valor atualizado (-4)', peso: '-10 pts total' },
    { id: 'cc_sond', etapa: '2. Sondagem', texto: 'Sondar motivo do atraso (-10), posse do veículo (-7) e responsável (-6)', peso: '-23 pts total' },
    { id: 'cc_oferta', etapa: '3. Negociação', texto: 'Oferta gradativa: 1ª Atualização · 2ª Cartão de crédito (Quita+)', peso: '-10 pts' },
    { id: 'cc_arg', etapa: '3. Negociação', texto: 'Contra-argumentar objeções e frisar juros/multa (-10), ligações (-10) e restrição (-10)', peso: '-30 pts total' },
    { id: 'cc_cad', etapa: '4. Fechamento', texto: 'Atualização cadastral: Tel. DDD + 4 últimos + outro (-6), e-mail (-4), endereço (-3)', peso: '-13 pts total' },
    { id: 'cc_acordo', etapa: '4. Fechamento', texto: 'Ratificar valor, vencimento, importância do pagamento e envio (WhatsApp/e-mail)', peso: 'Obrigatório' },
    { id: 'cc_antifraude', etapa: '4. Fechamento', texto: 'Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), início 42296', peso: 'Obrigatório' },
    { id: 'cc_canais', etapa: '4. Fechamento', texto: 'Informar canais 0800 + dias/horários (-2) e perguntar dúvidas (-2)', peso: '-4 pts total' }
  ],
  consignado: [
    { id: 'co_nome', etapa: '1. Abertura', texto: 'Abordar cliente APENAS pelo 1º nome; apresentar nome + Bulgarelli + Banco Safra + gravação', peso: '-4 / -2 / -2' },
    { id: 'co_conf', etapa: '1. Abertura', texto: 'Confirmação positiva: 3 primeiros ou 2 últimos do CPF (ou data de nascimento se recusar)', peso: '-2 pts' },
    { id: 'co_divida', etapa: '2. Sondagem', texto: 'Informar nº do contrato (4 últimos dígitos), dias em atraso e valor atualizado', peso: '-8 pts' },
    { id: 'co_sond', etapa: '2. Sondagem', texto: 'Sondar motivo do atraso com escuta empática e soluções', peso: '-6 / -10 pts' },
    { id: 'co_oferta', etapa: '3. Negociação', texto: 'Oferta gradativa com valores + senso de urgência mesmo diante de negativa', peso: '-10 / -10 pts' },
    { id: 'co_arg', etapa: '3. Negociação', texto: 'Sucesso E insucesso: objeções (-7), consequências (-7) e vantagens/retirada > 30d (-7)', peso: '-21 pts total' },
    { id: 'co_cad', etapa: '4. Fechamento', texto: 'Atualização cadastral: Telefone (-4), Endereço (-1) e E-mail (-1)', peso: '-6 pts total' },
    { id: 'co_rat', etapa: '4. Fechamento', texto: 'Ratificar valor/vencimento (-8), quebra do acordo (-6) e central 0800 020 1720 (-6)', peso: '-20 pts total' },
    { id: 'co_antifraude', etapa: '4. Fechamento', texto: 'Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), início 42297', peso: 'NCG (-100)', isNCG: true },
    { id: 'co_espera', etapa: '4. Fechamento', texto: 'Não deixar cliente esperando > 30s sem atualização ("dê mais um momento")', peso: 'NCG (-100)', isNCG: true }
  ],
  contencioso: [
    { id: 'ct_apres', etapa: '1. Abertura', texto: '1º nome, Bulgarelli Advogados, credor Banco Safra e aviso de ligação gravada', peso: '-2 pts cada' },
    { id: 'ct_conf', etapa: '1. Abertura', texto: 'Confirmação Positiva: 3 primeiros ou 2 últimos do CPF (-2) + Nome completo (-2)', peso: '-4 pts total' },
    { id: 'ct_divida', etapa: '2. Sondagem', texto: 'Motivo (-2), dias em atraso (-4), valor atualizado (-4) + sondagem posse/responsável', peso: '-33 pts total' },
    { id: 'ct_oferta', etapa: '3. Negociação', texto: 'Oferta gradativa: Atualização → Cartão → Parcial (se não ajuiz.) → Entrega → Reneg. → Contraprop.', peso: '-16 pts' },
    { id: 'ct_arg', etapa: '3. Negociação', texto: 'Argumentar: Juros/multa (-7), Desconto (10), Ajuizamento (-7), Restrição (-6), Ligações (-4)', peso: 'Obrigatório' },
    { id: 'ct_cad', etapa: '4. Fechamento', texto: 'Atualização cadastral: Tel. DDD + 4 últimos + outro (-4), e-mail (-1), endereço (-2)', peso: '-7 pts total' },
    { id: 'ct_acordo', etapa: '4. Fechamento', texto: 'Ratificar valor, vencimento, histórico de quebras (1/2x) e envio do boleto', peso: 'Obrigatório' },
    { id: 'ct_antifraude', etapa: '4. Fechamento', texto: 'Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), início 42296', peso: 'Obrigatório' }
  ],
  saldo_remanescente: [
    { id: 'sr_apres', etapa: '1. Abertura', texto: 'Apresentação completa (Bulgarelli + Banco Safra) e aviso de gravação', peso: '-10 pts' },
    { id: 'sr_conf', etapa: '1. Abertura', texto: 'Nome completo + 1 dado (CPF 3 primeiros/2 últimos, modelo/marca veículo ou endereço)', peso: '-10 pts' },
    { id: 'sr_cad', etapa: '1. Abertura', texto: 'Atualização cadastral completa já na abertura do contato', peso: '-10 pts' },
    { id: 'sr_divida', etapa: '2. Sondagem', texto: 'Informar motivo, dias em atraso e valor atualizado + sondar dificuldades (doença, emprego, etc.)', peso: '-20 pts total' },
    { id: 'sr_oferta', etapa: '3. Negociação', texto: 'Priorizar quitação à vista (desconto só após negativa) + cartão de crédito', peso: '-3 pts' },
    { id: 'sr_bacen', etapa: '3. Negociação', texto: 'Reforçar consequências: ligações diárias, restrição interna no BACEN e perda de descontos', peso: '-10 pts' },
    { id: 'sr_rat', etapa: '4. Fechamento', texto: 'Ratificar valor e vencimento (-10) + telefone escritório/horários (-5) + dúvidas/agradecimento (-5)', peso: '-20 pts total' },
    { id: 'sr_antifraude', etapa: '4. Fechamento', texto: 'Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), início 42296', peso: 'Obrigatório' }
  ],
  ipva_fotovoltaico: [
    { id: 'ip_apres', etapa: '1. Abertura', texto: '1º nome, Bulgarelli Advogados, credor Banco Safra e aviso de ligação gravada', peso: 'Padrão' },
    { id: 'ip_conf', etapa: '1. Abertura', texto: 'Confirmação positiva de titularidade antes de detalhar contrato/placa/projeto', peso: 'NCG (-100)', isNCG: true },
    { id: 'ip_prod', etapa: '2. Sondagem', texto: 'Identificar se o contrato é Reembolso IPVA (Leasing 5 anos) ou Fotovoltaico (CDC Solar / Agro)', peso: 'Obrigatório' },
    { id: 'ip_risco', etapa: '3. Negociação', texto: 'Explicar encargos IPVA (multa até 20%, R$ 293,47 + 7 pts + pátio, dívida ativa) e canais', peso: 'Obrigatório' },
    { id: 'ip_antifraude', etapa: '4. Fechamento', texto: 'Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), boleto oficial', peso: 'Obrigatório' }
  ]
};

interface FloatingChecklistProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  selectedPortfolio: SafraPortfolioId;
}

export const FloatingChecklist: React.FC<FloatingChecklistProps> = ({
  isOpen,
  onToggle,
  onClose,
  selectedPortfolio
}) => {
  const storageKey = `safra_checklist_${selectedPortfolio}`;
  const activePortfolio = getPortfolioById(selectedPortfolio);
  const itemsForPortfolio = CHECKLIST_BY_PORTFOLIO[selectedPortfolio];

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {};
      }
    }
    return {};
  });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setCheckedItems(JSON.parse(saved));
        return;
      } catch {
        setCheckedItems({});
        return;
      }
    }
    setCheckedItems({});
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checkedItems));
  }, [checkedItems, storageKey]);

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleReset = () => {
    setCheckedItems({});
  };

  const total = itemsForPortfolio.length;
  const completed = itemsForPortfolio.filter(item => checkedItems[item.id]).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const etapas: Array<'1. Abertura' | '2. Sondagem' | '3. Negociação' | '4. Fechamento'> = [
    '1. Abertura',
    '2. Sondagem',
    '3. Negociação',
    '4. Fechamento'
  ];

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`px-3 py-1.5 rounded-lg border font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shadow-2xs ${
          isOpen
            ? 'bg-[#0e2a5c] text-[#f3cf65] border-[#c59b27] dark:bg-[#d4af37] dark:text-[#081533] shadow-xs ring-2 ring-[#d4af37]/30'
            : completed === total
            ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/70 dark:border-emerald-600 dark:text-emerald-300'
            : 'bg-white/95 hover:bg-[#fdf8e7] border-slate-300/90 text-slate-700 hover:text-[#0e2a5c] dark:bg-[#132754] dark:border-[#244582] dark:text-white dark:hover:bg-[#193269]'
        }`}
        title={`Checklist de Monitoria (${activePortfolio.shortName})`}
      >
        <div className="relative flex items-center justify-center">
          <CheckSquare className="w-4 h-4 text-[#b88b1e] dark:text-[#f3cf65]" />
          {completed > 0 && completed < total && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#d4af37]" />
          )}
        </div>
        <span className="hidden sm:inline">Checklist</span>
        <span
          className={`font-mono text-[11px] font-bold px-1.5 py-0.2 rounded ${
            isOpen
              ? 'bg-[#0a1f44] text-[#f3cf65] dark:bg-[#081533] dark:text-[#f3cf65]'
              : completed === total
              ? 'bg-emerald-200 text-emerald-900 dark:bg-emerald-700 dark:text-white'
              : 'bg-slate-100 text-slate-700 dark:bg-[#0d1d40] dark:text-[#f3cf65]'
          }`}
        >
          {completed}/{total}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-11 mt-1 w-88 sm:w-96 max-h-[82vh] bg-white/98 backdrop-blur-2xl rounded-2xl border border-[#d6c289] dark:border-[#d4af37]/50 shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 text-slate-900">
          <div className="p-3.5 bg-gradient-to-r from-[#f4f7fc] to-[#fdf8e7] dark:from-[#0a1938] dark:to-[#182848] border-b border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#0e2a5c] dark:bg-[#d4af37] text-[#f3cf65] dark:text-[#081533] flex items-center justify-center font-bold text-xs shadow-2xs">
                <CheckSquare className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">
                  Checklist · {activePortfolio.fullName}
                </h4>
                <p className="text-[10px] text-slate-500">
                  Itens adaptados à carteira selecionada
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                title="Limpar marcações"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                title="Fechar checklist"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-3 text-xs">
            <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  percentage === 100
                    ? 'bg-emerald-500'
                    : percentage > 60
                    ? 'bg-[#0e2a5c] dark:bg-[#d4af37]'
                    : 'bg-[#b88b1e]'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="font-mono font-bold text-[11px] text-slate-600 shrink-0">
              {percentage}% Concluído
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3.5 text-xs">
            {etapas.map(etapa => {
              const items = itemsForPortfolio.filter(it => it.etapa === etapa);
              if (items.length === 0) return null;

              return (
                <div key={etapa} className="space-y-1.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0a1f44] dark:text-[#f3cf65] bg-[#f4f7fc] dark:bg-[#132754] px-2 py-0.5 rounded border border-[#d6c289]/60 dark:border-[#244582]">
                    {etapa}
                  </div>
                  <div className="space-y-1 pl-1">
                    {items.map(item => {
                      const isChecked = !!checkedItems[item.id];

                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleItem(item.id)}
                          className={`p-2 rounded-lg border transition-all cursor-pointer flex items-start gap-2.5 ${
                            isChecked
                              ? 'bg-emerald-50/50 border-emerald-200 text-slate-700'
                              : item.isNCG
                              ? 'bg-red-50/20 border-red-200/80 hover:bg-red-50/40 text-slate-900'
                              : 'bg-white border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-slate-800'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {isChecked ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-300" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-xs leading-snug ${
                                isChecked ? 'line-through text-slate-400' : 'font-medium'
                              }`}
                            >
                              {item.texto}
                            </p>
                            <div className="mt-1 flex items-center gap-1.5">
                              {item.isNCG ? (
                                <span className="text-[10px] font-bold text-red-700 bg-red-100 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                                  <ShieldAlert className="w-3 h-3" />
                                  <span>{item.peso}</span>
                                </span>
                              ) : (
                                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                                  {item.peso}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
            <span>Salvo por carteira ({activePortfolio.shortName})</span>
            <button
              onClick={handleReset}
              className="text-[#8a6200] dark:text-[#f3cf65] hover:underline font-semibold cursor-pointer"
            >
              Zerar Itens
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
