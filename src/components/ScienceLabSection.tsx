import React from 'react';
import { CloudRain, Leaf, Zap } from 'lucide-react';
import { ElectricCircuitSim } from './simulations/ElectricCircuitSim';
import { PhotosynthesisSim } from './simulations/PhotosynthesisSim';
import { WaterCycleSim } from './simulations/WaterCycleSim';

import { getLowerPlayerName } from '../utils/playerName';

export type SimTab = 'water-cycle' | 'circuit' | 'photosynthesis';

interface ScienceLabSectionProps {
  activeSim: SimTab;
  onSelectSim: (tab: SimTab) => void;
  playerName?: string;
}

export const ScienceLabSection: React.FC<ScienceLabSectionProps> = ({
  activeSim,
  onSelectSim,
  playerName,
}) => {
  return (
    <section
      id="phong-thi-nghiem"
      className="bg-gradient-to-b from-sky-50/90 via-cyan-50/45 to-white border-y border-sky-200/80 py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-sky-700 mb-2">
              Phòng thí nghiệm trực quan · Ba trụ cột {getLowerPlayerName(playerName)} từng bối rối
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
              Hình dung từng mô hình, thí nghiệm và quá trình tự nhiên
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Thay vì học thuộc lòng câu chữ, hãy tự tay điều chỉnh nhiệt độ, hiệu điện thế hay ánh sáng để thấy quy luật tự nhiên vận hành ngay trước mắt.
            </p>
          </div>

          {/* Segmented Simulation Switcher */}
          <div
            role="tablist"
            aria-label="Chọn mô phỏng Khoa học tự nhiên"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-white rounded-lg border border-sky-200 shadow-xs self-start lg:self-auto"
          >
            <button
              role="tab"
              aria-selected={activeSim === 'water-cycle'}
              type="button"
              onClick={() => onSelectSim('water-cycle')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSim === 'water-cycle'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-sky-50'
              }`}
            >
              <CloudRain className="w-4 h-4" />
              <span>Quá trình: Tuần hoàn nước</span>
            </button>

            <button
              role="tab"
              aria-selected={activeSim === 'circuit'}
              type="button"
              onClick={() => onSelectSim('circuit')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSim === 'circuit'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-sky-50'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Thí nghiệm: Mạch điện</span>
            </button>

            <button
              role="tab"
              aria-selected={activeSim === 'photosynthesis'}
              type="button"
              onClick={() => onSelectSim('photosynthesis')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSim === 'photosynthesis'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-sky-50'
              }`}
            >
              <Leaf className="w-4 h-4" />
              <span>Mô hình: Quang hợp</span>
            </button>
          </div>
        </div>

        {activeSim === 'water-cycle' && <WaterCycleSim />}
        {activeSim === 'circuit' && <ElectricCircuitSim />}
        {activeSim === 'photosynthesis' && <PhotosynthesisSim />}
      </div>
    </section>
  );
};
