import React from 'react';
import { SimTab } from './ScienceLabSection';
import { getLowerPlayerName } from '../utils/playerName';

interface LearningMethodSectionProps {
  onOpenSim: (tab: SimTab) => void;
  playerName?: string;
}

export const LearningMethodSection: React.FC<LearningMethodSectionProps> = ({
  onOpenSim,
  playerName,
}) => {
  const pillars: {
    step: string;
    title: string;
    painPoint: string;
    solution: string;
    simTab: SimTab;
    actionLabel: string;
  }[] = [
    {
      step: '01',
      title: 'Quá trình trong tự nhiên',
      painPoint: 'Đọc sách chỉ thấy mũi tên tĩnh trên giấy',
      solution:
        'Quan sát chuyển động liên tục từ mặt biển bốc hơi, mây ngưng tụ đến mưa rơi và mạch nước ngầm.',
      simTab: 'water-cycle',
      actionLabel: 'Xem Vòng tuần hoàn nước',
    },
    {
      step: '02',
      title: 'Thí nghiệm Vật lý',
      painPoint: 'Khó nhớ công thức khi chưa thấy dòng điện chạy',
      solution:
        'Tự đóng mở công tắc, đổi cách mắc nối tiếp hay song song để thấy độ sáng bóng đèn thay đổi tức thì.',
      simTab: 'circuit',
      actionLabel: 'Thử nghiệm Mạch điện',
    },
    {
      step: '03',
      title: 'Mô hình Sinh học',
      painPoint: 'Không hình dung được bên trong lá cây xảy ra gì',
      solution:
        'Nhìn xuyên vào mạch gỗ, mạch rây, khí khổng và lục lạp khi thay đổi ánh sáng, CO₂ và độ ẩm đất.',
      simTab: 'photosynthesis',
      actionLabel: 'Khám phá Quang hợp',
    },
  ];

  return (
    <section
      id="phuong-phap"
      className="border-t border-sky-200/80 bg-gradient-to-b from-white via-emerald-50/35 to-amber-50/45 py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl pb-8 border-b border-sky-200/70">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Phương pháp học phù hợp · Giải pháp cho {getLowerPlayerName(playerName)}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            Học Khoa học tự nhiên bằng cách nhìn thấy sự vận hành
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-xl border border-sky-200/80 bg-white shadow-sm flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-sky-700 mb-2">
                  {item.step}. {item.title}
                </p>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.painPoint}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.solution}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-sky-100">
                <button
                  type="button"
                  onClick={() => onOpenSim(item.simTab)}
                  className="text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer"
                >
                  {item.actionLabel} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
