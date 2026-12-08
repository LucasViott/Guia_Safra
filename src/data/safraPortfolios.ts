export type SafraPortfolioId =
  | 'call_center'
  | 'consignado'
  | 'contencioso'
  | 'saldo_remanescente'
  | 'ipva_fotovoltaico';

export interface SafraPortfolioConfig {
  id: SafraPortfolioId;
  shortName: string;
  fullName: string;
  segmentTag: string;
  tagline: string;
  barcodePrefix: string;
  systems: string;
  centralAtendimento: string;
  positiveConfirmation: string;
  offerOrder: string;
  scopeSummary: string;
  characteristics: string[];
  criticalAlerts: string[];
  quickSearchTerms: { label: string; query: string }[];
}

export const SAFRA_PORTFOLIOS: SafraPortfolioConfig[] = [
  {
    id: 'call_center',
    shortName: 'Call Center',
    fullName: 'Safra Call Center',
    segmentTag: 'Veículos CDC · Pré-Jurídico',
    tagline: 'Financiamento de carros e motos (CDC), troca de faixa pós-21 dias e prevenção à busca e apreensão.',
    barcodePrefix: '42296',
    systems: 'Painel de Cobrança · Quita+',
    centralAtendimento: 'Informar 0800 da operação + horários (Seg–Sex 08h–20h | Sáb 08h–14h)',
    positiveConfirmation:
      'Obrigatória em ativo, receptivo e preventivo (2 confirmações antes de expor dados): 3 primeiros ou 2 últimos dígitos do CPF + Nome completo verbalizado.',
    offerOrder: '1ª Atualização · 2ª Cartão de crédito (Quita+) · Entrega Amigável (não quita saldo automaticamente).',
    scopeSummary:
      'Atendimento de contratos de financiamento de veículos leves e motos em regime de Alienação Fiduciária (CDC). Após 21 dias de atraso, ocorre troca de faixa para o pré-jurídico com taxas de 2,5% até 10% (com honorários).',
    characteristics: [
      'Troca de faixa após 21 dias em atraso para pré-jurídico (taxas de 2,5% a 10% c/ honorários).',
      'Sondagem obrigatória: motivo do atraso (-10), posse do veículo (-7) e responsável pelo pagamento (-6).',
      'Busca e Apreensão: 5 dias corridos para quitar integral após apreensão e 15 dias úteis para defesa; consolidação pós-5 dias leva a leilão.',
      'Antifraude: não aceita PIX/TED · e-mail bulgarellisf.com.br · Banco Safra S.A (422-7 · código de barras início 42296).'
    ],
    criticalAlerts: [
      'Argumentar sempre contra objeções reforçando juros/multa (-10), ligações diárias (-10) e restrição (-10).',
      'NCG (-100 pts / zera contato): quebra de sigilo, garantias inexistentes, falta de ética/postura ou atrito.'
    ],
    quickSearchTerms: [
      { label: 'Antifraude (42296)', query: 'Antifraude' },
      { label: 'Alienação Fiduciária', query: 'Alienação' },
      { label: 'Busca e Apreensão', query: 'Busca' },
      { label: 'RENAJUD', query: 'Renajud' },
      { label: 'Entrega Amigável', query: 'Entrega' }
    ]
  },
  {
    id: 'consignado',
    shortName: 'Consignado',
    fullName: 'Safra Consignado',
    segmentTag: 'INSS · Público · CTPS · Privado',
    tagline: 'Empréstimo consignado em benefício/folha com distinção entre contratos Averbados e Desaverbados.',
    barcodePrefix: '42297',
    systems: 'Quita+ · Alfa (EPF) · 4 Planilhas',
    centralAtendimento: '0800 020 1720 (Seg–Sex 08h–20h | Sáb 08h–14h)',
    positiveConfirmation:
      'Abordar inicialmente APENAS pelo 1º nome (-4 pts). Confirmar 3 primeiros ou 2 últimos dígitos do CPF — se o cliente recusar CPF, pode pedir data de nascimento (-2 pts).',
    offerOrder:
      'Atualização → Atualização c/ desconto → Quitação → Cartão de crédito → Proposta Exceção (Desaverbado: 2x–18x direto / 19x–48x banco).',
    scopeSummary:
      'Operação segmentada por convênio: INSS (margem 40% | BPC/LOAS 35% | até 108 meses | carência até 120 dias), Público Federal (40% até 108 meses), CTPS/CLT (35% + 10% FGTS saque-rescisão) e Empresa Privada (regras do convênio).',
    characteristics: [
      'Averbado (desconto ativo em folha/benefício) vs. Desaverbado (rescisão, portabilidade ou perda de desconto).',
      'Carnês: compensação em 7 a 10 dias úteis; contato preventivo 1 dia antes; pagamento de valor errado quebra o acordo.',
      'Escritura não paga (desconto em folha sem repasse do RH): solicitar Holerite, Comprovante e Guia detalhada.',
      'Operação usa 4 planilhas (Pagamento, Restritivo SPC/Serasa, Cancelamento no EPF e Campanha) e código de barras início 42297.'
    ],
    criticalAlerts: [
      'Argumentação (objeções, consequências e vantagens/retirada > 30 dias) é obrigatória em sucesso E insucesso (-21 pts no total).',
      'NCG (-100 pts): espera > 30s sem atualização ("dê mais um momento"), omissão da Antifraude, quebra de sigilo ou garantias inexistentes.'
    ],
    quickSearchTerms: [
      { label: 'Antifraude (42297)', query: 'Antifraude' },
      { label: 'Averbado x Desaverbado', query: 'Desaverbado' },
      { label: 'Proposta Exceção', query: 'Exceção' },
      { label: 'Sistema Alfa (EPF)', query: 'Alfa' },
      { label: 'Carnês (7–10 dias)', query: 'Carnê' }
    ]
  },
  {
    id: 'contencioso',
    shortName: 'Contencioso',
    fullName: 'Safra Contencioso',
    segmentTag: 'Ajuizados · Leasing · Mandados',
    tagline: 'Contratos judicializados, ações de Reintegração/Busca, Monitória, Execução e Leasing (PJ/ISS/VRG).',
    barcodePrefix: '42296',
    systems: 'Sistema Jurídico · Acordo Minutado',
    centralAtendimento: 'Informar 0800 da operação + horários (Seg–Sex 08h–20h | Sáb 08h–14h)',
    positiveConfirmation:
      '3 primeiros ou 2 últimos dígitos do CPF + Nome completo verbalizado antes de detalhar processo ou valores.',
    offerOrder:
      '1ª Atualização · 2ª Cartão · 3ª Pagamento parcial (mín. 1 parcela, se não ajuizado) · 4ª Entrega Amigável · 5ª Renegociação · 6ª Contraproposta.',
    scopeSummary:
      'Carteiras com processo judicial em curso ou Leasing (com incidência de ISS e VRG para Pessoa Jurídica). Abrange termos como Purga da Mora, Acordo Minutado, Desentranhamento e Mandado Expedido/Negativo.',
    characteristics: [
      'Diferenciar Ação Pró (banco aciona para recuperar crédito/bem) de Ação Contra (cliente aciona o banco).',
      'Distinguir Ação Monitória vs. Execução, além de Reintegração de Posse (Leasing) e Busca e Apreensão (CDC).',
      'Atenção redobrada ao histórico de quebras (acordos cancelados 1x/2x) na ratificação e ao impacto de custas/despesas.',
      'Antifraude: sem PIX/TED · e-mail bulgarellisf.com.br · Banco Safra S.A (422-7 · código de barras início 42296).'
    ],
    criticalAlerts: [
      'Peso elevado na oferta (-16 pts) e argumentação de ajuizamento, desconto, juros/multa e restrição.',
      'NCG (-100 pts): garantias inexistentes sobre suspensão de mandado/processo, quebra de sigilo ou atrito.'
    ],
    quickSearchTerms: [
      { label: 'Antifraude (42296)', query: 'Antifraude' },
      { label: 'Acordo Minutado', query: 'Minutado' },
      { label: 'Purga da Mora', query: 'Purga' },
      { label: 'Leasing / VRG', query: 'Leasing' },
      { label: 'Mandado', query: 'Mandado' }
    ]
  },
  {
    id: 'saldo_remanescente',
    shortName: 'Saldo Remanescente',
    fullName: 'Safra Saldo Remanescente',
    segmentTag: 'Pós-Leilão · BACEN · À Vista',
    tagline: 'Saldo residual após retomada e venda do veículo em leilão (Art. 1.366 CC), com foco em quitação à vista.',
    barcodePrefix: '42296',
    systems: 'Controle Pós-Leilão · Prestação de Contas',
    centralAtendimento: 'Informar telefone do escritório + dias e horários de atendimento (-5 pts)',
    positiveConfirmation:
      'Nome completo + 1 dado complementar: CPF (3 primeiros ou 2 últimos), dados do veículo (modelo/marca) ou endereço (-10 pts).',
    offerOrder:
      'Priorizar quitação à vista (desconto gradativo liberado apenas após negativa) + Cartão de crédito.',
    scopeSummary:
      'Cobrança do saldo devedor remanescente quando o produto do leilão do bem retomado é inferior ao valor total da dívida (fluxo de 6 etapas até o leilão; prestação de contas nos autos ou autônoma).',
    characteristics: [
      'Atualização cadastral completa já na abertura possui peso específico (-10 pts).',
      'Sondagem investigativa de dificuldades: doenças, desemprego, atraso ou redução salarial (-10 pts).',
      'Consequência característica da carteira: restrição interna no BACEN (Banco Central), juros diários e perda dos descontos.',
      'Antifraude obrigatória no fechamento: sem PIX/TED · bulgarellisf.com.br · Banco Safra S.A (422-7 · início 42296).'
    ],
    criticalAlerts: [
      'Não ofertar o desconto na primeira fala — priorizar à vista e usar descontos gradativos após negativa.',
      'NCG (-100 pts): quebra de sigilo, garantias inexistentes, falta de ética/postura ou atrito com o cliente.'
    ],
    quickSearchTerms: [
      { label: 'Antifraude (42296)', query: 'Antifraude' },
      { label: 'Restrição BACEN', query: 'BACEN' },
      { label: 'Art. 1.366 CC', query: '1.366' },
      { label: 'Prestação de Contas', query: 'Prestação' },
      { label: 'À Vista / Desconto', query: 'Vista' }
    ]
  },
  {
    id: 'ipva_fotovoltaico',
    shortName: 'IPVA & Fotovoltaico',
    fullName: 'Safra IPVA & Fotovoltaico',
    segmentTag: 'Leasing IPVA · CDC Solar · Agro',
    tagline: 'Reembolso de IPVA em contratos de Leasing e financiamento de sistemas fotovoltaicos (CDC Solar / Agro).',
    barcodePrefix: '42296 (Boleto Safra)',
    systems: 'Portal Safra Empresas · Débito Leasing',
    centralAtendimento: 'Orientar pelos 3 canais de pagamento/reembolso e canais oficiais Bulgarelli',
    positiveConfirmation:
      'Confirmar titularidade (Nome completo + CPF/CNPJ parcial e placa ou dados do projeto/contrato) antes de expor débitos.',
    offerOrder:
      'Regularização do reembolso de IPVA/taxas (à vista ou composição) ou regularização conforme modalidade Solar/Agro.',
    scopeSummary:
      'Abrange reembolso de IPVA quitado pelo arrendador no Leasing (cobrança válida por 5 anos) e financiamentos de energia solar via CDC Solar (alienação fiduciária do sistema) ou Plano Safra / BNDES Finame Agro.',
    characteristics: [
      'IPVA em atraso gera multa de até 20% (0,33%/dia + Selic), infração gravíssima (R$ 293,47 + 7 pts + pátio) e dívida ativa (30–90 dias).',
      '3 canais de reembolso IPVA no Leasing: Boleto avulso, Débito automático (REPASSE IPVA/TAXAS ou DEB LEASING) e Portal Safra Empresas.',
      'Fotovoltaico CDC Solar: garantia por alienação fiduciária do próprio kit/sistema fotovoltaico.',
      'Plano Safra / BNDES Finame Agro: linha de crédito rural subsidiada com garantia real agropecuária.'
    ],
    criticalAlerts: [
      'Sempre validar autenticidade pela Política Antifraude: sem PIX/TED, domínio bulgarellisf.com.br e Banco Safra S.A (422-7).',
      'Deixar claro para o cliente de Leasing o risco de retenção em pátio e dívida ativa quando há débitos estaduais pendentes.'
    ],
    quickSearchTerms: [
      { label: 'Reembolso IPVA (5 anos)', query: 'IPVA' },
      { label: 'Portal Safra Empresas', query: 'Empresas' },
      { label: 'REPASSE IPVA/TAXAS', query: 'REPASSE' },
      { label: 'CDC Solar', query: 'Solar' },
      { label: 'Plano Safra / Finame', query: 'Finame' }
    ]
  }
];

export const getPortfolioById = (id: SafraPortfolioId): SafraPortfolioConfig => {
  return SAFRA_PORTFOLIOS.find(p => p.id === id) ?? SAFRA_PORTFOLIOS[0];
};
