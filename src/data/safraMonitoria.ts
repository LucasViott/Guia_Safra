import { SafraPortfolioId } from './safraPortfolios';

export interface SafraMonitoriaRow {
  peso: string;
  pesoTipo: 'ncg' | 'high' | 'mid' | 'low';
  item: string;
  criterio: string;
}

export interface SafraMonitoriaBlock {
  id: string;
  portfolioId: SafraPortfolioId;
  titulo: string;
  subtitulo: string;
  isNCG?: boolean;
  rows: SafraMonitoriaRow[];
}

export const SAFRA_MONITORIA_RULES_SUMMARY = [
  'Mínimo de 3 contatos avaliados por mês com acesso do operador à plataforma.',
  'Média mínima exigida de qualidade: 85%.',
  '1º mês de experiência: avaliações servem apenas como acompanhamento (sem desconto em comissão).',
  'A partir do 2º mês: gera desconto em comissão se média < 85%, falta de aplicação da Política Antifraude ou qualquer NCG (-100 pts / zera contato).'
];

export const SAFRA_MONITORIA_BLOCKS: SafraMonitoriaBlock[] = [
  // =========================================================================
  // 1. SAFRA CALL CENTER
  // =========================================================================
  {
    id: 'cc_criterios',
    portfolioId: 'call_center',
    titulo: 'Matriz de Qualidade · Safra Call Center',
    subtitulo: 'Veículos CDC · Pontuação e critérios obrigatórios no contato ativo, receptivo e preventivo.',
    rows: [
      {
        peso: '-2 pts (x3)',
        pesoTipo: 'low',
        item: 'Apresentação Inicial',
        criterio: 'Informar primeiro nome (-2), escritório Bulgarelli Advogados + credor Banco Safra (-2) e avisar que a ligação é gravada no início (-2).'
      },
      {
        peso: '-2 pts (x2)',
        pesoTipo: 'low',
        item: 'Confirmação Positiva (Obrigatória)',
        criterio: 'Exigir 2 confirmações antes de qualquer dado (ativo, receptivo e preventivo): 3 primeiros ou 2 últimos dígitos do CPF (-2) + Nome completo verbalizado (-2).'
      },
      {
        peso: '-2 / -4 / -4',
        pesoTipo: 'mid',
        item: 'Dados da Dívida',
        criterio: 'Informar motivo do contato (-2), dias em atraso (-4) e valor atualizado com juros e multa (-4).'
      },
      {
        peso: '-10 / -7 / -6',
        pesoTipo: 'high',
        item: 'Sondagem Completa',
        criterio: 'Investigar motivo do atraso (-10), posse do veículo (-7) e responsável pelo pagamento (-6).'
      },
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Oferta Gradativa',
        criterio: 'Seguir a ordem: 1ª Oferta: Atualização; 2ª Oferta: Cartão de crédito.'
      },
      {
        peso: '-10 pts (x3)',
        pesoTipo: 'high',
        item: 'Argumentação & Consequências',
        criterio: 'Contra-argumentar objeções e enfatizar consequências: Juros e multa (-10), Ligações diárias (-10) e Restrição (-10).'
      },
      {
        peso: 'Obrigatório',
        pesoTipo: 'mid',
        item: 'Dados do Acordo',
        criterio: 'Ratificar valor, vencimento, importância do pagamento e informar modo de envio do boleto (e-mail ou WhatsApp).'
      },
      {
        peso: '-6 / -4 / -3',
        pesoTipo: 'mid',
        item: 'Atualização Cadastral',
        criterio: 'Confirmar telefone c/ DDD + 4 últimos dígitos + perguntar outro (-6), E-mail (-4) e Endereço (-3).'
      },
      {
        peso: '-2 / -2 + Antifraude',
        pesoTipo: 'mid',
        item: 'Encerramento & Antifraude',
        criterio: 'Informar canais 0800 + dias/horários (-2), perguntar dúvidas (-2) e aplicar Política Antifraude: sem PIX/TED, domínio bulgarellisf.com.br, Banco Safra S.A (422-7), código início 42296.'
      }
    ]
  },
  {
    id: 'cc_ncg',
    portfolioId: 'call_center',
    titulo: 'NCGs · Safra Call Center (-100 pts / Zera Contato)',
    subtitulo: 'Falhas críticas que zeram a monitoria e geram desconto em comissão a partir do 2º mês.',
    isNCG: true,
    rows: [
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Quebra de sigilo / Garantias inexistentes',
        criterio: 'Expor dívida a terceiros sem confirmação positiva ou prometer condições/liberações inexistentes.'
      },
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Falta de ética, postura ou atrito',
        criterio: 'Postura inadequada, desrespeito ou operador ocasionar atrito com o cliente.'
      }
    ]
  },

  // =========================================================================
  // 2. SAFRA CONSIGNADO
  // =========================================================================
  {
    id: 'cons_criterios',
    portfolioId: 'consignado',
    titulo: 'Matriz de Qualidade · Safra Consignado',
    subtitulo: 'Reciclagem de Checklist · Obrigatória em contatos de sucesso E insucesso.',
    rows: [
      {
        peso: '-4 / -2 / -2 / -2',
        pesoTipo: 'mid',
        item: 'Abertura & Confirmação Positiva',
        criterio: 'Contato estratégico: abordar cliente apenas pelo 1º nome (-4). Apresentação: nome + Bulgarelli Advogados + Banco Safra (-2). Confirmação: 3 primeiros ou 2 últimos dígitos do CPF — se recusar, pode pedir data de nascimento (-2). Ligação gravada no início (-2).'
      },
      {
        peso: '-8 / -6',
        pesoTipo: 'high',
        item: 'Sondagem & Dados da Dívida',
        criterio: 'Informar nº do contrato (4 últimos números), dias em atraso e valor atualizado (-8). Sondar motivo do atraso (-6).'
      },
      {
        peso: '-10 pts (x3)',
        pesoTipo: 'high',
        item: 'Negociação & Empatia',
        criterio: 'Oferta gradativa sempre com valores: Atualização, Quitação (ou pagamento parcial/parcelado conforme condição) (-10); Urgência de pagamento mesmo com negativa (-10); Ouvir de forma empática e apresentar soluções (-10).'
      },
      {
        peso: '-7 pts (x3)',
        pesoTipo: 'high',
        item: 'Argumentação (Sucesso E Insucesso)',
        criterio: 'Contornar objeções (-7); Informar consequências: juros/multas diários, ligações diárias e nome em restrição (-7); Informar vantagens: paralisação de juros/multas/ligações e retirada de restrição acima de 30 dias (-7).'
      },
      {
        peso: '-4 / -1 / -1',
        pesoTipo: 'low',
        item: 'Atualização Cadastral',
        criterio: 'Atualizar Telefone (-4), Endereço (-1) e E-mail (-1).'
      },
      {
        peso: '-6 / -8 / -6',
        pesoTipo: 'high',
        item: 'Canais, Ratificação & Quebra',
        criterio: 'Informar central 0800 020 1720 (Seg–Sex 08h–20h | Sáb 08h–14h) (-6); Ratificar valor e vencimento do acordo (-8); Informar consequências da quebra (perderá condições ofertadas) (-6).'
      }
    ]
  },
  {
    id: 'cons_ncg',
    portfolioId: 'consignado',
    titulo: 'NCGs · Safra Consignado (-100 pts / Zera Contato)',
    subtitulo: 'Inclui Política Antifraude (início 42297) e limite de espera > 30s.',
    isNCG: true,
    rows: [
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Política Antifraude (Consignado)',
        criterio: 'Deixar de informar: sem PIX/transferência, e-mail bulgarellisf.com.br, beneficiário Banco Safra S.A (422-7) e código de barras iniciando em 42297.'
      },
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Espera > 30s sem atualização',
        criterio: 'Deixar o cliente aguardando por mais de 30 segundos sem atualização ("dê mais um momento").'
      },
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Sigilo, Garantias, Ética & Atrito',
        criterio: 'Quebra de sigilo, garantias inexistentes, atrito com cliente ou falta de ética/postura (preservar imagem do Safra e do cliente).'
      }
    ]
  },

  // =========================================================================
  // 3. SAFRA CONTENCIOSO
  // =========================================================================
  {
    id: 'cont_criterios',
    portfolioId: 'contencioso',
    titulo: 'Matriz de Qualidade · Safra Contencioso',
    subtitulo: 'Ajuizados, Leasing e Mandados · 6 degraus de oferta gradativa.',
    rows: [
      {
        peso: '-2 pts (x3)',
        pesoTipo: 'low',
        item: 'Apresentação Inicial',
        criterio: 'Primeiro nome (-2), Bulgarelli Advogados + Banco Safra (-2) e aviso de ligação gravada no início (-2).'
      },
      {
        peso: '-2 pts (x2)',
        pesoTipo: 'low',
        item: 'Confirmação Positiva',
        criterio: '3 primeiros ou 2 últimos dígitos do CPF (-2) + Nome completo verbalizado (-2).'
      },
      {
        peso: '-2 / -4 / -4',
        pesoTipo: 'mid',
        item: 'Dados da Dívida',
        criterio: 'Motivo do contato (-2), dias em atraso (-4) e valor atualizado (-4).'
      },
      {
        peso: '-10 / -7 / -6',
        pesoTipo: 'high',
        item: 'Sondagem',
        criterio: 'Motivo do atraso (-10), posse do veículo (-7) e responsável pelo pagamento (-6).'
      },
      {
        peso: '-16 pts',
        pesoTipo: 'high',
        item: 'Oferta Gradativa (6 Degraus)',
        criterio: '1ª Atualização; 2ª Cartão de crédito; 3ª Pagamento parcial (mín. 1 parcela, se não ajuizado); 4ª Entrega Amigável; 5ª Renegociação; 6ª Contraproposta.'
      },
      {
        peso: '-7 / 10 / -7 / -6 / -4',
        pesoTipo: 'high',
        item: 'Argumentação & Consequências',
        criterio: 'Argumentação: Juros e multa (-7), Desconto (10), Ajuizamento (-7), Restrição (-6). Consequência: Ligações contínuas (-4).'
      },
      {
        peso: 'Obrigatório',
        pesoTipo: 'mid',
        item: 'Dados do Acordo',
        criterio: 'Ratificar valor, vencimento, importância do pagamento e envio do boleto (e-mail ou WhatsApp).'
      },
      {
        peso: '-4 / -1 / -2',
        pesoTipo: 'low',
        item: 'Atualização Cadastral',
        criterio: 'Telefone DDD + 4 últimos + outro (-4), E-mail (-1) e Endereço (-2).'
      },
      {
        peso: '-2 / -2 + Antifraude',
        pesoTipo: 'mid',
        item: 'Encerramento & Antifraude',
        criterio: '0800 + horários (-2), Dúvidas (-2) e Política Antifraude: sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A (422-7), código início 42296.'
      }
    ]
  },
  {
    id: 'cont_ncg',
    portfolioId: 'contencioso',
    titulo: 'NCGs · Safra Contencioso (-100 pts / Zera Contato)',
    subtitulo: 'Falhas eliminatórias no atendimento contencioso.',
    isNCG: true,
    rows: [
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Quebra de sigilo / Garantias inexistentes',
        criterio: 'Informar dados a terceiros sem validação ou garantir suspensão de mandado/processo fora das regras.'
      },
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Falta de ética, postura ou atrito',
        criterio: 'Postura inadequada ou operador ocasionou atrito durante a negociação.'
      }
    ]
  },

  // =========================================================================
  // 4. SAFRA SALDO REMANESCENTE
  // =========================================================================
  {
    id: 'sr_criterios',
    portfolioId: 'saldo_remanescente',
    titulo: 'Matriz de Qualidade · Safra Saldo Remanescente',
    subtitulo: 'Pós-leilão · Foco em quitação à vista, atualização cadastral completa e alerta BACEN.',
    rows: [
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Apresentação & Gravação',
        criterio: 'Apresentação completa (operador + Bulgarelli + Banco Safra) e aviso de ligação gravada (-10).'
      },
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Confirmação Positiva',
        criterio: 'Nome completo + 1 dado: 3 primeiros ou 2 últimos do CPF, dados do veículo (modelo/marca) ou endereço (-10).'
      },
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Atualização Cadastral Completa',
        criterio: 'Realizar atualização cadastral completa já na abertura (-10).'
      },
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Exposição da Dívida',
        criterio: 'Informar motivo do contato, dias em atraso e valor atualizado (-10).'
      },
      {
        peso: '-10 pts',
        pesoTipo: 'high',
        item: 'Sondagem de Dificuldades',
        criterio: 'Investigar motivos/dificuldades financeiras (doenças, desemprego, atraso ou redução salarial) (-10).'
      },
      {
        peso: '-3 pts',
        pesoTipo: 'mid',
        item: 'Oferta & Argumentação',
        criterio: 'Priorizar à vista (desconto apenas após negativa) + cartão de crédito (-3). Argumentar com ligações contínuas, juros/multas diárias, descontos gradativos e restrição interna no BACEN.'
      },
      {
        peso: '-10 / -10',
        pesoTipo: 'high',
        item: 'Consequências & Ratificação',
        criterio: 'Reforçar consequências: ligações diárias, restrição interna no BACEN (Banco Central) e perda dos descontos se não pagar (-10); Ratificar valor e vencimento (-10).'
      },
      {
        peso: '-5 / -5 + Antifraude',
        pesoTipo: 'mid',
        item: 'Encerramento & Antifraude',
        criterio: 'Informar telefone do escritório + dias/horários (-5), esclarecer dúvidas + agradecimento Bulgarelli (-5) e aplicar Antifraude (sem PIX/TED, bulgarellisf.com.br, Banco Safra S.A 422-7, código início 42296).'
      }
    ]
  },
  {
    id: 'sr_ncg',
    portfolioId: 'saldo_remanescente',
    titulo: 'NCGs · Safra Saldo Remanescente (-100 pts / Zera Contato)',
    subtitulo: 'Falhas críticas que zeram o contato avaliado.',
    isNCG: true,
    rows: [
      {
        peso: 'NCG (-100)',
        pesoTipo: 'ncg',
        item: 'Quebra de sigilo, garantias, ética, postura ou atrito',
        criterio: 'Qualquer exposição indevida, promessa sem base, falta de ética/postura ou atrito com o cliente.'
      }
    ]
  },

  // =========================================================================
  // 5. SAFRA IPVA & FOTOVOLTAICO
  // =========================================================================
  {
    id: 'ipva_criterios',
    portfolioId: 'ipva_fotovoltaico',
    titulo: 'Diretrizes de Qualidade · IPVA & Fotovoltaico',
    subtitulo: 'Sem matriz de pesos exclusiva nos arquivos enviados; seguem regras padrão Safra + particularidades do produto.',
    rows: [
      {
        peso: 'Padrão Safra',
        pesoTipo: 'mid',
        item: 'Apresentação & Confirmação Positiva',
        criterio: 'Identificar-se com 1º nome, Bulgarelli Advogados e credor Banco Safra; avisar gravação e confirmar titularidade antes de expor débitos.'
      },
      {
        peso: 'Reembolso IPVA',
        pesoTipo: 'high',
        item: 'Orientação sobre IPVA no Leasing',
        criterio: 'Explicar cobrança válida por 5 anos, riscos do não pagamento (multa até 20% = 0,33%/dia + Selic, multa R$ 293,47 + 7 pts + pátio, dívida ativa 30–90 dias) e 3 canais (boleto avulso, débito REPASSE IPVA/TAXAS ou DEB LEASING, Portal Safra Empresas).'
      },
      {
        peso: 'Solar / Agro',
        pesoTipo: 'mid',
        item: 'Diferenciação CDC Solar vs. Agro',
        criterio: 'CDC Solar possui alienação fiduciária do sistema fotovoltaico; Plano Safra / BNDES Finame Agro é linha subsidiada rural com garantia real agropecuária.'
      },
      {
        peso: 'Antifraude',
        pesoTipo: 'ncg',
        item: 'Política Antifraude & Ética',
        criterio: 'Não aceita PIX/TED; domínio oficial bulgarellisf.com.br; Banco Safra S.A (422-7). Manter sigilo, ética e zero atrito.'
      }
    ]
  }
];
