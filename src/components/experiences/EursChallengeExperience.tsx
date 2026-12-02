import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const EursChallengeExperience: React.FC = () => {
  const { unlockSecret } = usePortfolio();
  const [activeTrack, setActiveTrack] = useState<'track1' | 'track2'>('track1');

  const handleTrackChange = (track: 'track1' | 'track2') => {
    setActiveTrack(track);
    unlockSecret('eurs_macvi_2027');
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-[#f43f8e]/35 bg-white p-6 sm:p-8 shadow-sm hover:border-[#f43f8e] transition-all gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-mono font-medium text-slate-500">
            Computer Vision &amp; Edge AI · MaCVi @ WACV 2027 · Team SAT (MIT Bengaluru)
          </p>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
            EURS Challenge: Underwater Restoration &amp; Segmentation
          </h3>
          <p className="text-slate-600 text-sm mt-1 max-w-xl leading-relaxed">
            Finished 6th overall and 5th in Track 2 across 50 teams (599 submissions), clearing independent offline reproduction among 9 verified teams.
          </p>
        </div>

        {/* Track Toggle Controls */}
        <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs font-mono">
          <button
            onClick={() => handleTrackChange('track1')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTrack === 'track1'
                ? 'bg-[#f43f8e] text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-[#f43f8e]'
            }`}
          >
            Track 1: Restoration &amp; Seg
          </button>
          <button
            onClick={() => handleTrackChange('track2')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTrack === 'track2'
                ? 'bg-[#f43f8e] text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-[#f43f8e]'
            }`}
          >
            Track 2: Jetson Edge AI
          </button>
        </div>
      </div>

      {/* Track Details */}
      {activeTrack === 'track1' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-mono text-xs">
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4">
            <div>
              <div className="text-slate-500 text-[11px] uppercase tracking-wider font-semibold mb-3 border-b border-slate-200 pb-2">
                Dual-Stream Architecture Pipeline
              </div>
              <div className="space-y-3 text-[11px] text-slate-700 leading-relaxed">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-900 font-bold mb-0.5">1. Physics-Based Restoration + NAFNet</div>
                  <div>
                    Combined RSUIGM underwater image formation modeling with a NAFNet refinement network to counter light absorption and scattering.
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-900 font-bold mb-0.5">2. DINOv3 + ConvNeXt Dual-Stream Segmentation</div>
                  <div>
                    Fused features from both restored and original degraded images, preserving fine textures needed for rare marine-life classes.
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-900 font-bold mb-0.5">3. Five-Fold Ensemble &amp; Offline Verification</div>
                  <div>
                    Iterated validation splits to eliminate local overfitting and packaged reproducible weights and inference code for organizers.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-[11px]">
              <div className="text-slate-900 font-bold uppercase tracking-wider text-[10px]">
                Track 1 Benchmark Results
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Overall Standing:</span>
                <span className="text-[#f43f8e] font-bold">6th Overall (9 Verified)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Final Evaluation Score:</span>
                <span className="text-slate-900 font-bold">0.6413</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validation Strategy:</span>
                <span className="text-slate-900 font-semibold">5-Fold Cross-Validation</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed">
              <div className="text-slate-900 font-bold mb-1">Key Finding (What Broke):</div>
              Improving visual image quality did not always improve segmentation. Aggressive restoration occasionally erased subtle boundary cues for small marine organisms, making dual-stream fusion essential.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-mono text-xs">
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4">
            <div>
              <div className="text-slate-500 text-[11px] uppercase tracking-wider font-semibold mb-3 border-b border-slate-200 pb-2">
                Edge Hardware Optimization (Jetson AGX Orin)
              </div>
              <div className="space-y-3 text-[11px] text-slate-700 leading-relaxed">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-900 font-bold mb-0.5">1. Compact Multitask Backbone</div>
                  <div>
                    Designed a shared feature extractor feeding lightweight refinement and 5-class segmentation heads under strict 1M param and 12 GFLOPs limits.
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-900 font-bold mb-0.5">2. ONNX &amp; TensorRT Deployment</div>
                  <div>
                    Exported to ONNX and optimized with TensorRT, verifying numerical parity between PyTorch training and embedded Jetson runtime.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Parameters</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">0.884M</div>
                <div className="text-[10px] text-emerald-600">Limit: 1.0M</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Compute</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">9.82 GFLOPs</div>
                <div className="text-[10px] text-emerald-600">Limit: 12.0</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Throughput</div>
                <div className="text-sm font-bold text-[#f43f8e] mt-0.5">172.4 FPS</div>
                <div className="text-[10px] text-slate-500">Jetson Orin</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-[11px]">
              <div className="text-slate-900 font-bold uppercase tracking-wider text-[10px]">
                Track 2 Benchmark Results
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Track 2 Standing:</span>
                <span className="text-[#f43f8e] font-bold">5th Place</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Evaluation Score:</span>
                <span className="text-slate-900 font-bold">0.4070</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Target Hardware:</span>
                <span className="text-slate-900 font-semibold">NVIDIA Jetson AGX Orin</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed">
              <div className="text-slate-900 font-bold mb-1">Training vs. Deployment Parity:</div>
              Fitting under 1M parameters required pruning redundant decoder stages and auditing ONNX/TensorRT operator conversions so edge accuracy matched local validation.
            </div>
          </div>
        </div>
      )}

      {/* Attribution Footer */}
      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
        <span>Team SAT: Arin Pattnaik, Tanmay Das, Shubham Kulkarni</span>
        <span>Mentored by Dr. Chaitra Desai (RSUIGM)</span>
      </div>
    </div>
  );
};
