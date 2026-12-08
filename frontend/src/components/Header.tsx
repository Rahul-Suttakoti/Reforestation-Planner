import React, { useState } from 'react';
import { Trees, Activity, RefreshCw, Globe, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import type { OptimizationResult, OptimizeRequest, Species, PlantedTree } from '../types';
import { exportReforestationPlanPdf } from '../services/pdfExporter';

interface HeaderProps {
  isStreaming: boolean;
  iteration: number;
  totalIterations: number;
  hasResult: boolean;
  result: OptimizationResult | null;
  activeTab: 'satellite' | 'annealing' | 'comparison';
  setActiveTab: (tab: 'satellite' | 'annealing' | 'comparison') => void;
  onReset: () => void;
  request: OptimizeRequest;
  speciesList: Species[];
  locationName: string;
  trees?: PlantedTree[];
}

export const Header: React.FC<HeaderProps> = ({
  isStreaming,
  iteration,
  totalIterations,
  hasResult,
  result,
  activeTab,
  setActiveTab,
  onReset,
  request,
  speciesList,
  locationName,
  trees = [],
}) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const activeTrees = trees.length > 0 ? trees : (result?.trees || []);
      await exportReforestationPlanPdf({
        result,
        request,
        speciesList,
        locationName,
        trees: activeTrees,
      });
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2500);
    } catch (err) {
      console.error('Failed to export PDF report:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
          <Trees className="w-6 h-6 stroke-[2.2]" />
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-lg font-bold tracking-tight text-slate-900">Algorithmic Reforestation Planner</h1>
          </div>
        </div>
      </div>

      {/* Center Tab Navigation (Inorder: 1. 3D Globe & Satellite -> 2. Live Annealing -> 3. Naive vs Optimal) */}
      <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
        <button
          onClick={() => setActiveTab('satellite')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'satellite'
              ? 'bg-white text-emerald-700 font-semibold shadow-sm border border-emerald-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          title="3D Globe and High-Resolution Satellite Map"
        >
          <Globe className={`w-3.5 h-3.5 ${activeTab === 'satellite' ? 'text-emerald-600' : 'text-slate-500'}`} />
          <span>3D Globe & Satellite</span>
        </button>
        <button
          onClick={() => setActiveTab('annealing')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'annealing'
              ? 'bg-white text-orange-600 font-semibold shadow-sm border border-orange-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Activity className={`w-3.5 h-3.5 ${activeTab === 'annealing' ? 'text-orange-500' : 'text-slate-500'}`} />
          <span>Live Annealing</span>
        </button>
        <button
          onClick={() => setActiveTab('comparison')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'comparison'
              ? 'bg-white text-emerald-700 font-semibold shadow-sm border border-emerald-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Trees className={`w-3.5 h-3.5 ${activeTab === 'comparison' ? 'text-emerald-600' : 'text-slate-500'}`} />
          <span>Naive vs Optimal</span>
        </button>
      </div>

      {/* Right Action Bar & Status */}
      <div className="flex items-center gap-3">
        {/* Status Pill (shown only during active annealing or when layout is ready) */}
        {isStreaming ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200 text-orange-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span>
              Annealing: {iteration} / {totalIterations}
            </span>
          </div>
        ) : hasResult ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Optimal Layout Ready</span>
          </div>
        ) : null}

        {(hasResult || trees.length > 0) && (
          <button
            onClick={handleExport}
            disabled={isExporting}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border shadow-sm active:scale-95 ${
              exportSuccess
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200'
            }`}
            title="Export high-resolution reforestation plan, species inventory, and metrics report as PDF"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-600" />
                <span>Generating PDF...</span>
              </>
            ) : exportSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                <span>PDF Downloaded!</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5 text-orange-600" />
                <span>Export PDF Plan</span>
              </>
            )}
          </button>
        )}

        <button
          onClick={onReset}
          className="p-1.5 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 rounded-lg transition-colors border border-slate-200 shadow-sm"
          title="Reset to default settings"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
