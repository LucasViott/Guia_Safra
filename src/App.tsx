import React, { useState, useEffect } from 'react';
import {
  FileText,
  Scale,
  FileCheck,
  BookOpen,
  TrendingUp,
  Tag,
  Building2,
  Search,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  Laptop,
  Phone,
  Moon,
  Sun,
  X
} from 'lucide-react';
import { DynamicVars, initialDynamicVars } from './data/guideData';
import { SafraPortfolioId, getPortfolioById } from './data/safraPortfolios';
import { PortfolioSelectorBar } from './components/PortfolioSelectorBar';
import { DynamicVariablesBar } from './components/DynamicVariablesBar';
import { ScriptLinearView } from './components/ScriptLinearView';
import { MonitoriaView } from './components/MonitoriaView';
import { InformacoesSistemaView } from './components/InformacoesSistemaView';
import { ProcedimentosView } from './components/ProcedimentosView';
import { TermosJuridicosView } from './components/TermosJuridicosView';
import { CanaisAtendimentoView } from './components/CanaisAtendimentoView';
import { DicasView } from './components/DicasView';
import { TabulacoesView } from './components/TabulacoesView';
import { InstitucionalView } from './components/InstitucionalView';
import { OperationalMuralModal } from './components/OperationalMuralModal';
import { SearchResultsView } from './components/SearchResultsView';
import { FloatingChecklist } from './components/FloatingChecklist';

type TabType =
  | 'script'
  | 'monitoria'
  | 'sistema'
  | 'procedimentos'
  | 'termos_judiciais'
  | 'canais'
  | 'dicas'
  | 'tabulacoes'
  | 'institucional';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('script');
  const [activeStage, setActiveStage] = useState<number>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isMuralOpen, setIsMuralOpen] = useState<boolean>(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Carteira / Segmento Safra selecionado
  const [selectedPortfolio, setSelectedPortfolio] = useState<SafraPortfolioId>(() => {
    const saved = localStorage.getItem('safra_selected_portfolio') as SafraPortfolioId | null;
    const validIds: SafraPortfolioId[] = [
      'call_center',
      'consignado',
      'contencioso',
      'saldo_remanescente',
      'ipva_fotovoltaico'
    ];
    if (saved && validIds.includes(saved)) return saved;
    return 'call_center';
  });

  useEffect(() => {
    localStorage.setItem('safra_selected_portfolio', selectedPortfolio);
  }, [selectedPortfolio]);

  const activePortfolio = getPortfolioById(selectedPortfolio);

  // Dark Mode Theme State (Azul Safra & Dourado)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('safra_theme_mode');
    if (saved) return saved === 'dark';
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('safra_theme_mode', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('safra_theme_mode', 'light');
    }
  }, [isDarkMode]);

  // Dynamic values saved in state/localStorage
  const [dynamicVars, setDynamicVars] = useState<DynamicVars>(() => {
    const saved = localStorage.getItem('safra_dynamic_vars');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialDynamicVars;
      }
    }
    return initialDynamicVars;
  });

  useEffect(() => {
    localStorage.setItem('safra_dynamic_vars', JSON.stringify(dynamicVars));
  }, [dynamicVars]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleSelectPortfolio = (id: SafraPortfolioId) => {
    setSelectedPortfolio(id);
    const chosen = getPortfolioById(id);
    showToast(`Carteira ativa: ${chosen.fullName}`);
  };

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('global-search-input');
        if (searchInput) searchInput.focus();
      }
      if (e.key === 'Escape') {
        if (isMuralOpen) setIsMuralOpen(false);
        if (searchQuery) setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMuralOpen, searchQuery]);

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'script', label: 'Script de Atendimento', icon: <FileText className="w-4 h-4 shrink-0" /> },
    { id: 'monitoria', label: 'Monitoria & Qualidade', icon: <Scale className="w-4 h-4 shrink-0" /> },
    { id: 'sistema', label: 'Informações do Sistema', icon: <Laptop className="w-4 h-4 shrink-0" /> },
    { id: 'procedimentos', label: 'Procedimentos', icon: <FileCheck className="w-4 h-4 shrink-0" /> },
    { id: 'termos_judiciais', label: 'Termos Jurídicos', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'canais', label: 'Canais de Atendimento', icon: <Phone className="w-4 h-4 shrink-0" /> },
    { id: 'dicas', label: 'Dicas de Argumentação', icon: <TrendingUp className="w-4 h-4 shrink-0" /> },
    { id: 'tabulacoes', label: 'Tabulações', icon: <Tag className="w-4 h-4 shrink-0" /> },
    { id: 'institucional', label: 'Institucional', icon: <Building2 className="w-4 h-4 shrink-0" /> }
  ];

  return (
    <div
      className={`flex h-screen w-screen overflow-hidden font-sans antialiased relative transition-colors duration-200 ${
        isDarkMode
          ? 'bg-gradient-to-br from-[#040a18] via-[#081533] to-[#0d214a] text-white dark'
          : 'bg-gradient-to-br from-slate-50 via-[#f1f5fb] to-[#fcf7e8] text-slate-900'
      }`}
    >
      {/* Camada Tecnológica de Fundo (Grid + Reflexos Azul Safra & Dourado) */}
      <div className="tech-bg-pattern" />

      {/* SVG Geometric Constellation & Waves (Azul Safra & Dourado) */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-45 overflow-hidden">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 900">
          <defs>
            <linearGradient id="safraLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#12326b" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#d4af37" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="safraWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#12326b" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,180 C320,300 420,120 720,220 C1020,320 1140,160 1440,240 L1440,900 L0,900 Z" fill="url(#safraWaveGrad)" />
          <path d="M0,380 C360,260 540,460 900,340 C1200,240 1340,420 1440,360" fill="none" stroke="url(#safraLineGrad)" strokeWidth="1.5" strokeDasharray="6 8" />
          <path d="M0,520 C280,620 620,440 980,560 C1220,640 1360,500 1440,540" fill="none" stroke="url(#safraLineGrad)" strokeWidth="1" />
          <circle cx="280" cy="270" r="3.5" fill="#d4af37" opacity="0.65" />
          <circle cx="540" cy="460" r="3" fill="#1e40af" opacity="0.55" />
          <circle cx="900" cy="340" r="4" fill="#d4af37" opacity="0.7" />
          <circle cx="1140" cy="210" r="3" fill="#1e40af" opacity="0.55" />
          <line x1="280" y1="270" x2="540" y2="460" stroke="#d4af37" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.35" />
          <line x1="540" y1="460" x2="900" y2="340" stroke="#93c5fd" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.35" />
          <line x1="900" y1="340" x2="1140" y2="210" stroke="#d4af37" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.35" />
        </svg>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0a1f44]/95 backdrop-blur-md text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-150 border border-[#d4af37]/60">
          <CheckCircle2 className="w-4 h-4 text-[#f3cf65]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modal Mural */}
      <OperationalMuralModal
        isOpen={isMuralOpen}
        onClose={() => setIsMuralOpen(false)}
        onQuickSearch={(term) => setSearchQuery(term)}
        activePortfolio={activePortfolio}
      />

      {/* OVERLAY MOBILE QUANDO SIDEBAR ABERTA */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-[#040a18]/65 backdrop-blur-2xs z-30 lg:hidden"
        />
      )}

      {/* BARRA LATERAL (SIDEBAR RETRÁTIL) */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white/95 backdrop-blur-xl border-r border-slate-200/90 flex flex-col shrink-0 transition-all duration-300 ease-in-out shadow-md lg:shadow-none ${
          isSidebarOpen ? 'translate-x-0 lg:w-64 lg:opacity-100' : '-translate-x-full lg:w-0 lg:overflow-hidden lg:opacity-0 lg:border-r-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-200/80 dark:border-[#1f3c73] flex items-center shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0a1f44] to-[#163b7d] border border-[#d4af37] text-[#f3cf65] font-extrabold flex items-center justify-center text-sm tracking-tight shadow-2xs shrink-0">
              S
            </div>
            <div className="leading-tight truncate">
              <span className="block font-extrabold text-xs text-[#0a1f44] dark:text-[#f3cf65] uppercase tracking-wide truncate">
                Guia Banco Safra
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-200 font-medium truncate block">
                Bulgarelli Advogados
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-2 space-y-1 flex-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = activeTab === item.id && !searchQuery;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSearchQuery('');
                  if (window.innerWidth < 1024) {
                    setIsSidebarOpen(false);
                  }
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0e2a5c] text-[#f3cf65] border border-[#c59b27]/70 dark:bg-[#d4af37] dark:text-[#081533] dark:border-[#f3cf65] shadow-xs'
                    : 'text-slate-700 dark:text-white hover:bg-slate-100/80 dark:hover:bg-[#193269] hover:text-[#0e2a5c] dark:hover:text-[#f3cf65]'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer info in sidebar (Contexto da carteira ativa + Antifraude) */}
        <div className="p-3 border-t border-slate-200 dark:border-[#1f3c73] text-[11px] text-slate-500 dark:text-slate-200 bg-slate-50/70 dark:bg-[#081533] shrink-0 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#0a1f44] dark:text-[#f3cf65]">Carteira:</span>
            <span className="font-bold text-slate-700 dark:text-white truncate max-w-[130px]">{activePortfolio.shortName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#0a1f44] dark:text-[#f3cf65]">Boleto Safra:</span>
            <span className="font-mono text-slate-700 dark:text-white">{activePortfolio.barcodePrefix}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#0a1f44] dark:text-[#f3cf65]">Central 0800:</span>
            <span className="font-mono text-slate-700 dark:text-white">
              {selectedPortfolio === 'consignado' ? '0800 020 1720' : '422-7 (Safra)'}
            </span>
          </div>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-14 bg-white/90 backdrop-blur-xl border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4 shrink-0 z-30 shadow-2xs">
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 rounded-lg text-slate-600 dark:text-white hover:text-[#0a1f44] dark:hover:text-[#f3cf65] hover:bg-slate-100/80 dark:hover:bg-[#193269] transition-colors cursor-pointer"
              title={isSidebarOpen ? 'Ocultar menu lateral' : 'Expandir menu lateral'}
            >
              {isSidebarOpen ? (
                <PanelLeftClose className="w-5 h-5" />
              ) : (
                <PanelLeftOpen className="w-5 h-5" />
              )}
            </button>

            {/* Identidade Visual Safra + Bulgarelli */}
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#0a1f44] border border-[#d4af37]/70 shadow-2xs">
              <span className="text-[11px] font-black tracking-widest text-[#f3cf65] uppercase">
                Safra
              </span>
              <span className="text-[#d4af37]/50 text-xs">|</span>
              <span className="text-[11px] font-bold text-white hidden sm:inline">
                Bulgarelli
              </span>
            </div>
          </div>

          {/* Search Box Central */}
          <div className="flex-1 max-w-xl relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-[#f3cf65] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquise no guia Safra: Antifraude, 42296, 42297, Desaverbado, Leasing, BACEN... (Ctrl+K)"
              className="w-full pl-9 pr-8 py-1.5 text-xs rounded-lg border border-slate-300/90 dark:border-[#254685] focus:outline-none focus:border-[#c59b27] focus:ring-2 focus:ring-[#d4af37]/25 bg-white/85 dark:bg-[#071430] focus:bg-white dark:focus:bg-[#0d1d40] text-slate-900 dark:text-white transition-all placeholder:text-slate-400 dark:placeholder:text-slate-300/65 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#f3cf65] hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Ações do Canto Superior Direito (Tema + Mural + Checklist Flutuante) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => {
                const nextMode = !isDarkMode;
                setIsDarkMode(nextMode);
                showToast(
                  nextMode
                    ? '🌙 Modo Escuro Safra ativado (Azul Marinho & Dourado)'
                    : '☀️ Modo Claro Safra ativado (Azul Safra & Dourado)'
                );
              }}
              className="px-2.5 py-1.5 rounded-lg border border-[#d6c289] dark:border-[#b48617] bg-[#fdf8e7] dark:bg-[#132754] text-[#0a1f44] dark:text-[#f3cf65] hover:bg-[#faf0cf] dark:hover:bg-[#193269] transition-all cursor-pointer shadow-2xs flex items-center gap-1.5 text-xs font-bold"
              title={isDarkMode ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro'}
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#f3cf65] shrink-0" />
                  <span className="hidden sm:inline">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#0e2a5c] shrink-0" />
                  <span className="hidden sm:inline">Escuro</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsMuralOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#f4f7fc] hover:bg-[#e8effa] border border-[#d6c289] text-[#0a1f44] dark:text-[#f3cf65] dark:bg-[#132754] dark:border-[#b48617] dark:hover:bg-[#193269] font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
            >
              <Bell className="w-3.5 h-3.5 text-[#b88b1e] dark:text-[#f3cf65]" />
              <span className="hidden sm:inline">Mural & Destaques</span>
            </button>

            <FloatingChecklist
              isOpen={isChecklistOpen}
              onToggle={() => setIsChecklistOpen(!isChecklistOpen)}
              onClose={() => setIsChecklistOpen(false)}
              selectedPortfolio={selectedPortfolio}
            />
          </div>
        </header>

        {/* ÁREA DE ROLAMENTO INTEGRAL */}
        <div className="flex-1 overflow-y-auto relative z-10 w-full scroll-smooth">
          <main className="p-4 sm:p-6 lg:p-8 w-[1159px] max-w-full mx-auto">
            {/* Seletor de Carteira / Segmento Safra (Sem poluição visual) */}
            <PortfolioSelectorBar
              selectedId={selectedPortfolio}
              onSelect={handleSelectPortfolio}
            />

            {/* Barra de Variáveis Dinâmicas da Ligação */}
            <DynamicVariablesBar
              vars={dynamicVars}
              onChange={(updated) => setDynamicVars(updated)}
              selectedPortfolio={selectedPortfolio}
            />

            {searchQuery ? (
              <SearchResultsView
                query={searchQuery}
                onClear={() => setSearchQuery('')}
              />
            ) : (
              <>
                {activeTab === 'script' && (
                  <ScriptLinearView
                    vars={dynamicVars}
                    activeStage={activeStage}
                    onSelectStage={(st) => setActiveStage(st)}
                    onToast={showToast}
                  />
                )}

                {activeTab === 'monitoria' && (
                  <MonitoriaView selectedPortfolio={selectedPortfolio} />
                )}

                {activeTab === 'sistema' && <InformacoesSistemaView />}

                {activeTab === 'procedimentos' && <ProcedimentosView />}

                {activeTab === 'termos_judiciais' && <TermosJuridicosView />}

                {activeTab === 'canais' && <CanaisAtendimentoView />}

                {activeTab === 'dicas' && <DicasView />}

                {activeTab === 'tabulacoes' && <TabulacoesView />}

                {activeTab === 'institucional' && (
                  <InstitucionalView selectedPortfolio={selectedPortfolio} />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
