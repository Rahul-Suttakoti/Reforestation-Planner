import React from 'react';
import type { OptimizationResult, BaselineResult } from '../types';
import { Trees, Leaf, TrendingUp, Sparkles, BarChart3, CheckCircle2, FileText } from 'lucide-react';

interface MetricsDashboardProps {
  result: OptimizationResult | null;
  baseline: BaselineResult | null;
  yearsHorizon?: number;
  onExportPdf?: () => void;
}

export const MetricsDashboard: React.FC<MetricsDashboardProps> = ({
  result,
  baseline,
  onExportPdf,
}) => {
  const effectiveBaseline = result?.baseline || baseline;
  const metrics = result?.metrics;
  const comparison = result?.comparison;

  return (
    <div className="space-y-4">
      {/* 4 Stat Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {/* Card 1: Naive vs Optimal Carbon */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Carbon (Naive vs Optimal)</span>
            <Leaf className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {metrics ? `${metrics.annual_carbon_kg.toLocaleString()} kg/yr` : effectiveBaseline ? `${effectiveBaseline.annual_carbon_kg.toLocaleString()} kg/yr` : '—'}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-xs">
            {comparison ? (
              <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                +{comparison.carbon_increase_pct}% vs. Naive ({effectiveBaseline?.annual_carbon_kg.toLocaleString()} kg/yr)
              </span>
            ) : (
              <span className="text-slate-400">Run annealing to compare</span>
            )}
          </div>
        </div>

        {/* Card 2: Trees Planted */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Trees Planted</span>
            <Trees className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {metrics ? `${metrics.trees_planted} trees` : effectiveBaseline ? `${effectiveBaseline.trees_planted} trees` : '0'}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {metrics && effectiveBaseline ? (
              <span className="text-emerald-700 font-medium">
                Optimal: {metrics.trees_planted} vs. Naive: {effectiveBaseline.trees_planted}
              </span>
            ) : effectiveBaseline ? (
              <span>Naive baseline: {effectiveBaseline.trees_planted} trees</span>
            ) : (
              <span>Awaiting simulation</span>
            )}
          </div>
        </div>

        {/* Card 3: Species Diversity & Shannon Index */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Species Diversity</span>
            <Sparkles className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {metrics ? `${metrics.species_diversity_count} Species` : '1 Species'}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {metrics ? (
              <span className="font-mono text-orange-600 font-semibold">Optimal Shannon: {metrics.shannon_diversity_index} (vs Naive 0.0)</span>
            ) : (
              <span>Naive monoculture: 0.0</span>
            )}
          </div>
        </div>

        {/* Card 4: Canopy Coverage */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Canopy Coverage</span>
            <BarChart3 className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {metrics ? `${metrics.canopy_coverage_pct}%` : '—'}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {metrics ? (
              <span>{metrics.canopy_coverage_m2.toLocaleString()} m² shaded</span>
            ) : (
              <span>Spacing constrained</span>
            )}
          </div>
        </div>
      </div>

      {/* Head-to-Head Comparative Card: Naive vs Optimal */}
      {result && effectiveBaseline && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Performance Evaluation: Naive vs. Optimal
              </h3>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                +{result.comparison.carbon_increase_pct}% Optimal Gain over Naive
              </span>
              {onExportPdf && (
                <button
                  onClick={onExportPdf}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-semibold transition-all shadow-sm active:scale-95"
                  title="Export this plan and performance report as PDF"
                >
                  <FileText className="w-3.5 h-3.5 text-orange-600" />
                  <span>Export PDF Plan</span>
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Strategy</th>
                  <th className="py-2.5 px-3">Trees Planted</th>
                  <th className="py-2.5 px-3">Diversity & Shannon</th>
                  <th className="py-2.5 px-3">Annual Carbon</th>
                  <th className="py-2.5 px-3">Canopy Coverage</th>
                  <th className="py-2.5 px-3 text-right">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                <tr className="text-slate-600">
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-800">Naive Monoculture Baseline</span>
                    <span className="block text-[11px] text-slate-400 italic">
                      Uniform planting of {effectiveBaseline.chosen_species_common}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono">{effectiveBaseline.trees_planted}</td>
                  <td className="py-3 px-3 font-mono">1 species (H'=0.0)</td>
                  <td className="py-3 px-3 font-mono">{effectiveBaseline.annual_carbon_kg.toLocaleString()} kg/yr</td>
                  <td className="py-3 px-3 font-mono text-slate-500">Regular grid</td>
                  <td className="py-3 px-3 text-right text-slate-400 font-mono">Naive Baseline (0%)</td>
                </tr>

                <tr className="text-emerald-800 bg-emerald-50/60">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                      Optimal (Simulated Annealing)
                    </span>
                    <span className="block text-[11px] text-emerald-700">
                      Physics circle-packing with biodiversity bonus
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">{metrics?.trees_planted}</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">
                    {metrics?.species_diversity_count} species (H'={metrics?.shannon_diversity_index})
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">{metrics?.annual_carbon_kg.toLocaleString()} kg/yr</td>
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">
                    {metrics?.canopy_coverage_pct}% ({metrics?.canopy_coverage_m2.toLocaleString()} m²)
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-black text-emerald-600 text-sm">
                    +{result.comparison.carbon_increase_pct}% Optimal
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Species Distribution Breakdown */}
      {metrics && Object.keys(metrics.species_distribution).length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
            Optimal Canopy Species Distribution
          </h3>

          <div className="space-y-3">
            {Object.entries(metrics.species_distribution).map(([name, dist]) => (
              <div key={name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dist.color }} />
                    <span className="font-semibold text-slate-900">{dist.common_name}</span>
                    <span className="text-[11px] text-slate-400 italic font-normal">({name})</span>
                  </div>
                  <div className="font-mono text-slate-600">
                    <strong className="text-slate-900">{dist.count} trees</strong> ({dist.percentage}%) &bull;{' '}
                    <span className="text-emerald-600 font-semibold">{dist.annual_carbon_kg.toLocaleString()} kg/yr CO₂</span>
                  </div>
                </div>
                {/* Visual bar */}
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/60">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${dist.percentage}%`,
                      backgroundColor: dist.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
