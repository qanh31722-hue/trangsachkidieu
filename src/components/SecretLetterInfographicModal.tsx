import React, { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  Film,
  Flame,
  FlaskConical,
  Image as ImageIcon,
  Lightbulb,
  ScrollText,
  ShieldAlert,
  Sparkles,
  TestTube2,
} from 'lucide-react';
import { SecretLetterMotionPreview } from './SecretLetterMotionPreview';
import { SecretLetterIndex } from '../utils/secretLetterCanvas';

export type InfographicLetterId = 'letter-1' | 'letter-2' | 'letter-3' | 'letter-4' | 'letter-5';

export interface SecretLetterCardData {
  id: InfographicLetterId;
  number: string;
  title: string;
  hidingSpot: string;
  paperStyle: string;
  imageSrc: string;
  quote: string;
  points: string[];
  formulas?: string[];
}

export type HintFocusKey =
  | 'kettle-caco3'
  | 'stomach-hcl'
  | 'acid-dilution'
  | 'litmus-indicator'
  | 'metal-acid';

export const getHintFocusForChallenge = (
  challengeId: string
): HintFocusKey | undefined => {
  if (challengeId === 'mt-1') return 'kettle-caco3';
  if (challengeId === 'mt-2') return 'litmus-indicator';
  if (challengeId === 'mt-3') return 'metal-acid';
  if (challengeId === 'mt-4') return 'acid-dilution';
  return undefined;
};

interface SecretLetterInfographicModalProps {
  letter: SecretLetterCardData;
  visualMode: 'video' | 'image';
  onChangeVisualMode: (mode: 'video' | 'image') => void;
  justUnlocked?: boolean;
  unlockedIds: InfographicLetterId[];
  onNavigateLetter: (id: InfographicLetterId) => void;
  onClose: () => void;
  reviewReason?: string;
  hintFocus?: HintFocusKey;
  closeButtonLabel?: string;
}

export const SecretLetterVisualBoard: React.FC<{ letterId: InfographicLetterId }> = ({
  letterId,
}) => {
  if (letterId === 'letter-1') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm sm:text-base">
              <Droplets className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Nguồn gốc: "Acidus" (Vị chua)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Bắt nguồn từ tiếng Latinh chỉ vị chua tự nhiên trong đời sống:
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg bg-white border border-emerald-200">
                <p className="font-bold text-xs text-emerald-800">Giấm ăn</p>
                <p className="font-mono text-xs text-slate-800 mt-0.5">Acetic acid</p>
                <p className="font-mono text-xs font-bold text-emerald-700">CH₃COOH</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-amber-200">
                <p className="font-bold text-xs text-amber-800">Quả chanh</p>
                <p className="font-mono text-xs text-slate-800 mt-0.5">Citric acid</p>
                <p className="font-mono text-xs font-bold text-amber-700">C₆H₈O₇</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-amber-300 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm sm:text-base">
              <FlaskConical className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Định nghĩa SGK cốt lõi</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Phân tử gồm nguyên tử <strong>Hydrogen (H)</strong> liên kết với <strong>Gốc acid</strong>. Khi tan trong nước sẽ phân lập ra <strong>cation H⁺</strong>.
            </p>
            <div className="p-2.5 rounded-lg bg-slate-950 text-white flex items-center justify-center gap-2 font-mono text-xs sm:text-sm">
              <span className="text-amber-300 font-bold">HₙA</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <span className="px-2 py-0.5 rounded bg-emerald-500/25 border border-emerald-400 text-emerald-300 font-bold">
                nH⁺
              </span>
              <span>+</span>
              <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400 text-sky-200">
                Aⁿ⁻ (gốc acid)
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (letterId === 'letter-2') {
    const acids = [
      {
        name: 'Hydrochloric acid',
        formula: 'HCl',
        cation: 'H⁺',
        anion: 'Cl⁻',
        theme: 'border-sky-300 bg-sky-50',
        badge: 'text-sky-900',
      },
      {
        name: 'Nitric acid',
        formula: 'HNO₃',
        cation: 'H⁺',
        anion: 'NO₃⁻',
        theme: 'border-indigo-300 bg-indigo-50',
        badge: 'text-indigo-900',
      },
      {
        name: 'Sulfuric acid',
        formula: 'H₂SO₄',
        cation: '2H⁺',
        anion: 'SO₄²⁻',
        theme: 'border-emerald-300 bg-emerald-50',
        badge: 'text-emerald-900',
      },
    ];

    return (
      <div className="space-y-4">
        <div className="p-3.5 rounded-xl bg-white border border-amber-300 text-sm text-slate-800 leading-relaxed">
          Công thức gồm <strong>1 hay nhiều nguyên tử Hydrogen</strong> liên kết với gốc acid. Khi hòa tan vào nước, các phân tử giải phóng ion <strong>H⁺</strong> và anion gốc acid:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {acids.map((a) => (
            <div key={a.formula} className={`p-4 rounded-xl border ${a.theme} space-y-2.5`}>
              <p className={`text-xs font-bold ${a.badge}`}>{a.name}</p>
              <p className="font-mono text-xl font-bold text-slate-900">{a.formula}</p>
              <div className="flex items-center gap-1.5 font-mono text-xs pt-1">
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="px-2 py-1 rounded bg-emerald-600 text-white font-bold">
                  {a.cation}
                </span>
                <span className="text-slate-600 font-bold">+</span>
                <span className="px-2 py-1 rounded bg-slate-900 text-sky-200 font-bold">
                  {a.anion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (letterId === 'letter-3') {
    return (
      <div className="space-y-4">
        {/* Visual Litmus Test Strip */}
        <div className="p-4 rounded-xl bg-white border border-red-300 space-y-2.5">
          <div className="flex items-center gap-2 text-red-900 font-bold text-sm sm:text-base">
            <TestTube2 className="w-4 h-4 text-red-600 shrink-0" />
            <span>Thí nghiệm 1: Chất chỉ thị màu (Quỳ tím)</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="px-3.5 py-2 rounded bg-purple-700 text-white font-mono text-xs font-bold">
              Giấy quỳ TÍM
            </div>
            <span className="text-slate-600 font-bold">+</span>
            <div className="px-3 py-2 rounded bg-sky-100 border border-sky-300 text-sky-900 font-mono text-xs font-bold">
              1–2 giọt HCl 1M
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500" />
            <div className="px-4 py-2 rounded bg-red-600 text-white font-mono text-xs sm:text-sm font-bold shadow-sm">
              Giấy quỳ hóa ĐỎ
            </div>
          </div>
        </div>

        {/* Visual Metal + Acid Reaction Panel */}
        <div className="p-4 rounded-xl bg-slate-950 text-white border border-amber-400/50 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm sm:text-base text-amber-300">
              Thí nghiệm 2: Tác dụng với Kim loại (Mg, Fe, Zn)
            </span>
            <span className="font-mono text-xs text-emerald-300">Tạo muối + Khí H₂↑</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Nguyên tử kim loại thay thế nguyên tử hydrogen trong acid → tạo dung dịch muối và sủi bọt khí <strong>H₂↑</strong>.
          </p>
          <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:text-sm">
            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between gap-2">
              <span>Mg + 2HCl → MgCl₂ + H₂↑</span>
              <span className="text-emerald-400 text-xs">Sủi bọt mạnh</span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between gap-2">
              <span>Fe + 2HCl → FeCl₂ + H₂↑</span>
              <span className="text-sky-300 text-xs">Sủi bọt đều</span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between gap-2">
              <span>Zn + H₂SO₄ → ZnSO₄ + H₂↑</span>
              <span className="text-amber-300 text-xs">Giải phóng H₂↑</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (letterId === 'letter-4') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2.5">
          <div className="flex items-center gap-2 text-amber-950 font-bold text-sm sm:text-base">
            <Flame className="w-4 h-4 text-amber-600 shrink-0" />
            <span>H₂SO₄ — Vua Hóa Chất</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Chất lỏng không màu, không bay hơi, sánh như dầu ăn, nặng gần gấp đôi nước, tan vô hạn và tỏa rất nhiều nhiệt.
          </p>
          <div className="p-2.5 rounded-lg bg-white border border-amber-200 space-y-1">
            <p className="text-xs font-bold text-amber-900">Ứng dụng công nghiệp lớn:</p>
            <p className="text-xs text-slate-700">
              Phân bón · Chất tẩy rửa · Sơn · Chất dẻo · Giấy · Tơ sợi · Phẩm nhuộm.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-sky-50 border border-sky-300 space-y-2.5">
          <div className="flex items-center gap-2 text-sky-950 font-bold text-sm sm:text-base">
            <FlaskConical className="w-4 h-4 text-sky-600 shrink-0" />
            <span>HCl — Công Nghiệp & Sinh Học</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white border border-sky-200 space-y-1">
            <p className="text-xs font-bold text-sky-900">Công nghiệp:</p>
            <p className="text-xs text-slate-700">
              Dung dịch không màu, tẩy gỉ thép, tổng hợp chất hữu cơ, xử lý pH nước bể bơi.
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
            <p className="text-xs font-bold text-emerald-900">Sinh học (Dạ dày người):</p>
            <p className="text-xs text-slate-700">
              Thúc đẩy tiêu hóa, kích thích enzyme phân giải chất béo, protein và diệt khuẩn có hại.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2">
        <p className="text-sm sm:text-base font-bold text-emerald-950">
          Bí quyết giúp Bác Mice: Acetic acid (CH₃COOH 2–5% trong giấm) & Chanh
        </p>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Tính acid yếu trong giấm ăn hoặc chanh hòa tan hoàn toàn lớp cặn trắng CaCO₃ cứng đầu bám đáy bình đun:
        </p>
        <div className="p-2.5 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm font-bold text-center">
          CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-300 space-y-1.5">
          <p className="text-xs sm:text-sm font-bold text-sky-950">
            Sinh tồn: Dạ dày dư acid (ợ chua)
          </p>
          <p className="text-xs text-slate-700 leading-relaxed">
            Dùng chất kiềm nhẹ như baking soda (NaHCO₃) để trung hòa lượng HCl dư:
          </p>
          <p className="font-mono text-xs font-bold text-sky-900 bg-white px-2 py-1 rounded border border-sky-200">
            NaHCO₃ + HCl → NaCl + H₂O + CO₂↑
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 space-y-1.5">
          <p className="text-xs sm:text-sm font-bold text-red-900 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
            <span>Quy tắc an toàn hóa chất</span>
          </p>
          <p className="text-xs text-slate-800 leading-relaxed">
            • Không tự ý pha loãng H₂SO₄ đặc (luôn rót từ từ acid vào nước).
          </p>
          <p className="text-xs text-slate-800 leading-relaxed">
            • Đeo găng tay bảo hộ khi dùng chất tẩy rửa acid mạnh.
          </p>
        </div>
      </div>
    </div>
  );
};

const HINT_ONLY_CONTENT: Record<
  InfographicLetterId,
  {
    subtitle: string;
    hints: { heading: string; equation?: string; detail: string }[];
    thinkingPrompt: string;
  }
> = {
  'letter-1': {
    subtitle: 'Gợi ý khái niệm & nguồn gốc của Acid',
    hints: [
      {
        heading: 'Gợi ý 1 · Vị đặc trưng tự nhiên',
        detail:
          'Tên gọi "acid" xuất phát từ tiếng Latinh chỉ một vị giác tự nhiên rất quen thuộc trong hoa quả như chanh hoặc gia vị lên men.',
      },
      {
        heading: 'Gợi ý 2 · Cấu tạo phân tử cốt lõi',
        equation: 'Acid (HₙA) → nH⁺ (cation) + Aⁿ⁻ (gốc acid)',
        detail:
          'Trong phân tử acid luôn có nguyên tử đứng đầu liên kết với gốc acid và có thể tách ra thành ion dương đặc trưng khi tan trong nước.',
      },
    ],
    thinkingPrompt:
      'Hãy liên hệ xem vị nào thường gắn với nhóm chất này và loại hạt nào được giải phóng trong dung dịch.',
  },
  'letter-2': {
    subtitle: 'Gợi ý công thức & sự phân li trong nước',
    hints: [
      {
        heading: 'Gợi ý 1 · Thành phần chung trong công thức',
        detail:
          'Mỗi phân tử acid đều chứa một hay nhiều nguyên tử của nguyên tố nhẹ nhất liên kết cùng phần gốc acid.',
      },
      {
        heading: 'Gợi ý 2 · Dạng tồn tại khi hòa tan',
        equation: 'Phân tử Acid + H₂O → H⁺ + Anion gốc acid',
        detail:
          'Khi tan vào nước, phân tử tách thành ion dương đặc trưng của acid và ion âm tương ứng với phần gốc acid.',
      },
    ],
    thinkingPrompt:
      'Thử đếm số nguyên tử H ở đầu công thức phân tử để suy ra lượng ion dương tạo thành khi hòa tan.',
  },
  'letter-3': {
    subtitle: 'Gợi ý phương trình & nhận biết khi gặp Acid',
    hints: [
      {
        heading: 'Gợi ý 1 · Khi Kim loại gặp Acid',
        equation: 'Kim loại (Mg, Fe, Zn) + Acid → Muối + Khí H₂↑',
        detail:
          'Acid tác dụng với một số kim loại sẽ tạo thành muối tan, giải phóng bọt khí nhẹ bay lên và làm mòn bề mặt kim loại.',
      },
      {
        heading: 'Gợi ý 2 · Phản ứng với giấy chỉ thị màu',
        equation: 'Giấy quỳ tím + Dung dịch Acid (H⁺) → Sắc màu nóng đặc trưng',
        detail:
          'Khi nhỏ dung dịch có tính acid lên giấy quỳ tím, giấy chỉ thị sẽ đổi sang gam màu nóng đặc trưng (trái ngược với màu xanh của kiềm).',
      },
    ],
    thinkingPrompt:
      'Dựa vào phương trình sản phẩm sinh ra ở trên để chọn hiện tượng đổi màu và khí thoát ra chính xác nhé!',
  },
  'letter-4': {
    subtitle: 'Gợi ý vai trò trong đời sống & đặc tính pha trộn',
    hints: [
      {
        heading: 'Gợi ý 1 · Ứng dụng công nghiệp & sinh học',
        detail:
          'Acid vừa là nguyên liệu chủ chốt để tẩy gỉ thép, sản xuất phân bón, vừa hiện diện tự nhiên trong dịch vị giúp hỗ trợ tiêu hóa và diệt khuẩn.',
      },
      {
        heading: 'Gợi ý 2 · Hiện tượng nhiệt khi hòa tan',
        equation: 'Acid đậm đặc + H₂O → Dung dịch loãng + Tỏa nhiệt rất mạnh',
        detail:
          'Acid đậm đặc háo nước và tỏa lượng nhiệt rất lớn khi tiếp xúc với nước — cần suy nghĩ thật kỹ về thứ tự pha để tránh sôi bắn nguy hiểm.',
      },
    ],
    thinkingPrompt:
      'Đặt mình vào tình huống an toàn phòng thí nghiệm để cân nhắc vai trò làm mát và phân tán nhiệt của nước.',
  },
  'letter-5': {
    subtitle: 'Gợi ý phương trình phản ứng (Không tiết lộ tên đáp án)',
    hints: [
      {
        heading: 'Phương trình 1 · Khi cặn đá vôi (CaCO₃) gặp Acid',
        equation: 'CaCO₃ (cặn trắng) + Acid (2H⁺) → Muối tan + CO₂↑ (khí sủi bọt) + H₂O',
        detail:
          'Lớp cặn trắng không tan trong nước lọc hay dầu ngọt, nhưng khi gặp dung dịch có tính acid yếu (vị chua tự nhiên dùng trong bếp) sẽ chuyển thành muối tan, nước và sủi bọt khí CO₂↑.',
      },
      {
        heading: 'Phương trình 2 · Khi acid dạ dày dư (HCl) gặp chất kiềm nhẹ',
        equation: 'HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑)',
        detail:
          'Khi dạ dày dư thừa acid gây nóng rát, tránh thêm đồ chua hay nước có gas; cần chọn nguyên liệu hoặc thuốc có tính kiềm nhẹ để trung hòa tạo muối và nước.',
      },
      {
        heading: 'Nguyên tắc 3 · Khi pha loãng Acid đậm đặc',
        equation: 'Acid đậm đặc + H₂O → Tỏa nhiệt mạnh (cần dung môi nhiều hấp thụ nhiệt)',
        detail:
          'Để lượng nước lớn hấp thụ nhiệt tỏa ra an toàn và không bị sôi bắn, cần cho từ từ chất tỏa nhiệt vào dung môi làm mát rồi khuấy đều.',
      },
    ],
    thinkingPrompt:
      'Dựa vào hai phương trình tạo muối, nước và khí trên đây để tự chọn nguyên liệu phù hợp nhất nhé!',
  },
};

const FOCUSED_HINT_CONTENT: Record<
  HintFocusKey,
  {
    subtitle: string;
    hints: { heading: string; equation?: string; detail: string }[];
    thinkingPrompt: string;
  }
> = {
  'kettle-caco3': {
    subtitle: 'Gợi ý riêng cho phần Tẩy cặn bình đun (CaCO₃)',
    hints: [
      {
        heading: 'Phương trình · Khi cặn đá vôi (CaCO₃) gặp Acid',
        equation:
          'CaCO₃ (cặn trắng) + Acid (2H⁺) → Muối tan + CO₂↑ (khí sủi bọt) + H₂O',
        detail:
          'Lớp cặn trắng không tan trong nước lọc hay dầu ngọt, nhưng khi gặp dung dịch có tính acid yếu (vị chua tự nhiên dùng trong bếp) sẽ chuyển thành muối tan, nước và sủi bọt khí CO₂↑.',
      },
    ],
    thinkingPrompt:
      'Dựa vào phương trình cặn CaCO₃ gặp acid tạo muối tan, nước và khí CO₂↑ để chọn đúng nguyên liệu phù hợp nhất nhé!',
  },
  'stomach-hcl': {
    subtitle: 'Gợi ý riêng cho phần Trung hòa acid dạ dày (HCl dư)',
    hints: [
      {
        heading: 'Phương trình · Khi acid dạ dày dư (HCl) gặp chất kiềm nhẹ',
        equation: 'HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑)',
        detail:
          'Khi dạ dày dư thừa acid gây nóng rát, tránh thêm đồ chua hay nước có gas; cần chọn nguyên liệu hoặc thuốc có tính kiềm nhẹ để trung hòa tạo muối và nước.',
      },
    ],
    thinkingPrompt:
      'Dựa vào phương trình trung hòa HCl dư ở trên để chọn đúng chất có tính kiềm nhẹ giúp cô gái dịu cơn đau!',
  },
  'acid-dilution': {
    subtitle: 'Gợi ý riêng cho phần Pha loãng Acid đậm đặc',
    hints: [
      {
        heading: 'Nguyên tắc · Khi pha loãng Acid đậm đặc với nước',
        equation: 'Acid đậm đặc + H₂O → Dung dịch loãng + Tỏa nhiệt rất mạnh',
        detail:
          'Quá trình hòa tan acid đậm đặc tỏa nhiệt rất lớn. Để lượng nước lớn hấp thụ và phân tán nhiệt an toàn, cần cho từ từ chất tỏa nhiệt vào dung môi làm mát rồi khuấy đều.',
      },
    ],
    thinkingPrompt:
      'Hãy nghĩ xem cần rót chất nào vào chất nào để lượng nước nhiều hấp thụ nhiệt, tránh sôi bắn nguy hiểm?',
  },
  'litmus-indicator': {
    subtitle: 'Gợi ý riêng cho phần Giấy quỳ tím gặp Acid',
    hints: [
      {
        heading: 'Phản ứng chỉ thị · Giấy quỳ tím khi gặp dung dịch Acid',
        equation: 'Giấy quỳ tím + Dung dịch Acid (H⁺) → Sắc màu nóng đặc trưng',
        detail:
          'Nước lọc trung tính giữ nguyên màu tím, dung dịch kiềm (như xà phòng) làm quỳ ngả xanh, còn dung dịch chứa acid sẽ đổi giấy quỳ sang gam màu nóng đặc trưng.',
      },
    ],
    thinkingPrompt:
      'Dựa vào phản ứng chỉ thị màu trên để nhận biết chính xác màu sắc của giấy quỳ tím khi gặp dung dịch acid nhé!',
  },
  'metal-acid': {
    subtitle: 'Gợi ý riêng cho phần Kim loại tác dụng với Acid',
    hints: [
      {
        heading: 'Phương trình · Khi Kim loại (Mg, Fe, Zn) gặp Acid',
        equation: 'Kim loại (Mg, Fe, Zn) + Acid → Muối + Khí H₂↑',
        detail:
          'Acid tác dụng với nhiều kim loại sẽ tạo thành muối tan, giải phóng bọt khí hydrogen (H₂↑) bay lên và phá hủy bề mặt kim loại.',
      },
    ],
    thinkingPrompt:
      'Dựa vào phương trình Kim loại + Acid ở trên để giải thích vì sao không nên dùng acid mạnh vệ sinh đồ vật kim loại nhé!',
  },
};

const SecretLetterHintBoard: React.FC<{
  letterId: InfographicLetterId;
  hintFocus?: HintFocusKey;
}> = ({ letterId, hintFocus }) => {
  const hintData = hintFocus
    ? FOCUSED_HINT_CONTENT[hintFocus]
    : HINT_ONLY_CONTENT[letterId];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-amber-900 font-bold text-sm sm:text-base">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
        <span>{hintData.subtitle}</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {hintData.hints.map((item) => (
          <div
            key={item.heading}
            className="p-4 rounded-xl bg-white border-2 border-amber-200 space-y-2 shadow-2xs"
          >
            <p className="text-xs sm:text-sm font-bold text-amber-900 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-sky-600 shrink-0" />
              <span>{item.heading}</span>
            </p>
            {item.equation && (
              <div className="px-3 py-2 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm font-bold">
                {item.equation}
              </div>
            )}
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-2.5 text-xs sm:text-sm text-sky-950">
        <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Câu hỏi dẫn đường:</strong> {hintData.thinkingPrompt}
        </p>
      </div>
    </div>
  );
};

export const SecretLetterInfographicModal: React.FC<SecretLetterInfographicModalProps> = ({
  letter,
  visualMode,
  onChangeVisualMode,
  justUnlocked = false,
  unlockedIds,
  onNavigateLetter,
  onClose,
  reviewReason,
  hintFocus,
  closeButtonLabel,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const isHintMode = Boolean(reviewReason);
  const currentUnlockedIdx = unlockedIds.indexOf(letter.id);
  const prevId = currentUnlockedIdx > 0 ? unlockedIds[currentUnlockedIdx - 1] : null;
  const nextId =
    currentUnlockedIdx >= 0 && currentUnlockedIdx < unlockedIds.length - 1
      ? unlockedIds[currentUnlockedIdx + 1]
      : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-amber-950/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={isHintMode ? `Gợi ý ${letter.number}` : letter.title}
    >
      <div key={letter.id} className={`relative w-full ${isHintMode ? 'max-w-3xl' : 'max-w-6xl'} animate-letter-pop`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-amber-400/55 via-emerald-400/45 to-amber-300/55 blur-xl animate-letter-aura"
        />
        <div className="relative w-full bg-amber-50 border-4 border-amber-400 rounded-2xl shadow-2xl animate-letter-glow overflow-hidden text-slate-900">
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white px-6 sm:px-8 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-bold text-amber-100">
              <span>
                ✦ {isHintMode ? `GỢI Ý ${letter.number.toUpperCase()}` : `${letter.number.toUpperCase()} · ${letter.hidingSpot.toUpperCase()}`}
              </span>
              {!isHintMode && justUnlocked && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-400 text-slate-950 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>MỚI KHÁM PHÁ</span>
                </span>
              )}
            </div>
            <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {isHintMode ? `Gợi ý suy luận · ${letter.number}` : letter.title}
            </h4>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isHintMode && prevId && (
              <button
                type="button"
                onClick={() => onNavigateLetter(prevId)}
                aria-label="Mật thư trước"
                className="p-2 rounded-lg bg-amber-700/80 hover:bg-amber-700 text-white cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {!isHintMode && nextId && (
              <button
                type="button"
                onClick={() => onNavigateLetter(nextId)}
                aria-label="Mật thư tiếp theo"
                className="p-2 rounded-lg bg-amber-700/80 hover:bg-amber-700 text-white cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm sm:text-base font-semibold rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 shadow-xs cursor-pointer shrink-0 transition-colors"
            >
              {closeButtonLabel || 'Thu vào sổ'}
            </button>
          </div>
        </div>

        {reviewReason && (
          <div className="bg-red-50 border-b-2 border-red-200 px-6 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-900">
              <ScrollText className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{reviewReason}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white hover:bg-sky-700 text-xs font-semibold cursor-pointer shrink-0"
            >
              {closeButtonLabel || 'Quay lại sửa đáp án'}
            </button>
          </div>
        )}

        {isHintMode ? (
          <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-4">
            <SecretLetterHintBoard letterId={letter.id} hintFocus={hintFocus} />
          </div>
        ) : (
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start max-h-[82vh] overflow-y-auto">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-1.5 bg-amber-100 p-1 rounded-lg border border-amber-300">
                <button
                  type="button"
                  onClick={() => onChangeVisualMode('video')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md cursor-pointer transition-colors ${
                    visualMode === 'video'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-amber-900 hover:bg-amber-200/70'
                  }`}
                >
                  <Film className="w-4 h-4" />
                  <span>Video minh họa</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeVisualMode('image')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md cursor-pointer transition-colors ${
                    visualMode === 'image'
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-amber-900 hover:bg-amber-200/70'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Tranh pixel</span>
                </button>
              </div>
              <div className="rounded-xl overflow-hidden border-2 border-amber-400 bg-slate-950 shadow-md">
                {visualMode === 'video' ? (
                  <SecretLetterMotionPreview
                    letterIndex={(Number(letter.id.split('-')[1]) - 1) as SecretLetterIndex}
                  />
                ) : (
                  <img
                    src={letter.imageSrc}
                    alt={`Hình minh họa ${letter.number}: ${letter.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                )}
              </div>
              <p className="text-xs sm:text-sm text-amber-900/85 text-center italic">
                {letter.paperStyle}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-base sm:text-xl italic font-semibold text-amber-900 leading-snug">
                  {letter.quote}
                </p>
                <span className="font-mono text-xs text-amber-800 whitespace-nowrap shrink-0">
                  Bảng Tri Thức Trực Quan
                </span>
              </div>

              <SecretLetterVisualBoard letterId={letter.id} />

              {letter.id === 'letter-5' && (
                <div className="p-3 rounded-lg bg-amber-100/90 border border-amber-300 flex items-center gap-2 text-xs sm:text-sm text-amber-950 font-medium">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    Mở đủ 5 mật thư để ra Quầy Pha Chế tìm nguyên liệu phù hợp giúp Bác Mice!
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
