import React, { useEffect, useState } from 'react';
import {
  Award,
  Backpack,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Coins,
  FlaskConical,
  Gem,
  Heart,
  KeyRound,
  ScrollText,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { MAIN_BOY_SPRITE_SRC } from '../utils/pixelSprites';
import { CH2_OUTFIT_PRICE_MAP, PIXEL_BACKDROPS } from '../data/storyData';
import {
  getDisplayPlayerName,
  getLowerPlayerName,
  personalizeAwakenedText,
} from '../utils/playerName';
import type { Ch2OutfitId } from '../utils/gameProgress';

export type BackpackItemIcon =
  | 'book'
  | 'scroll'
  | 'gem'
  | 'shield'
  | 'flask'
  | 'key'
  | 'heart'
  | 'award'
  | 'sparkles';

export type BackpackItemTone = 'amber' | 'emerald' | 'sky' | 'indigo' | 'rose';

export interface BackpackItem {
  id: string;
  name: string;
  category: string;
  description: string;
  source: string;
  quantity?: number;
  icon: BackpackItemIcon;
  tone: BackpackItemTone;
}

interface BoyBackpackModalProps {
  isOpen: boolean;
  onClose: () => void;
  gold: number;
  collectedChapterTitle?: string;
  knowledgePercent?: number;
  items: BackpackItem[];
  contextLabel?: string;
  totalSlots?: number;
  playerName?: string;
  ch2Outfit?: Ch2OutfitId | null;
}

const TONE_CLASSES: Record<
  BackpackItemTone,
  { card: string; iconBg: string; iconColor: string; badge: string }
> = {
  amber: {
    card: 'border-amber-300 bg-amber-50/80 hover:bg-amber-100/70',
    iconBg: 'bg-amber-100 border-amber-300',
    iconColor: 'text-amber-700',
    badge: 'bg-amber-200 text-amber-900',
  },
  emerald: {
    card: 'border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100/70',
    iconBg: 'bg-emerald-100 border-emerald-300',
    iconColor: 'text-emerald-700',
    badge: 'bg-emerald-200 text-emerald-900',
  },
  sky: {
    card: 'border-sky-300 bg-sky-50/80 hover:bg-sky-100/70',
    iconBg: 'bg-sky-100 border-sky-300',
    iconColor: 'text-sky-700',
    badge: 'bg-sky-200 text-sky-900',
  },
  indigo: {
    card: 'border-indigo-300 bg-indigo-50/80 hover:bg-indigo-100/70',
    iconBg: 'bg-indigo-100 border-indigo-300',
    iconColor: 'text-indigo-700',
    badge: 'bg-indigo-200 text-indigo-900',
  },
  rose: {
    card: 'border-rose-300 bg-rose-50/80 hover:bg-rose-100/70',
    iconBg: 'bg-rose-100 border-rose-300',
    iconColor: 'text-rose-700',
    badge: 'bg-rose-200 text-rose-900',
  },
};

function renderItemIcon(icon: BackpackItemIcon, className: string) {
  switch (icon) {
    case 'book':
      return <BookOpen className={className} />;
    case 'scroll':
      return <ScrollText className={className} />;
    case 'gem':
      return <Gem className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'key':
      return <KeyRound className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
  }
}

export const BoyBackpackModal: React.FC<BoyBackpackModalProps> = ({
  isOpen,
  onClose,
  gold,
  collectedChapterTitle = 'Chương mở đầu · Vương Quốc Axit',
  knowledgePercent,
  items,
  contextLabel = 'Hành trình bên trong Trang Sách Kỳ Diệu',
  totalSlots = 12,
  playerName,
  ch2Outfit = null,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showChapterItems, setShowChapterItems] = useState<boolean>(true);

  useEffect(() => {
    if (!isOpen) return;
    setShowChapterItems(true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (items.length > 0 && (!selectedId || !items.some((i) => i.id === selectedId))) {
      setSelectedId(items[0].id);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, items, selectedId, onClose]);

  if (!isOpen) return null;

  const selectedItem = items.find((i) => i.id === selectedId) || items[0] || null;
  const emptySlotCount = Math.max(0, totalSlots - items.length);

  const displayName = getDisplayPlayerName(playerName);
  const lowerName = getLowerPlayerName(playerName);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Balo vật phẩm và tiền vàng của ${lowerName}`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-sky-950/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white border-2 border-sky-400 rounded-xl shadow-2xl overflow-hidden text-slate-900"
      >
        {/* Top RPG Backpack Header */}
        <div className="bg-gradient-to-r from-sky-600 via-teal-500 to-emerald-500 text-white px-5 py-4 flex items-center justify-between gap-4 border-b border-teal-500">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-lg bg-white/25 border border-white/50 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={
                  ch2Outfit === 'ranger'
                    ? PIXEL_BACKDROPS.ch2OutfitRanger
                    : ch2Outfit === 'knight'
                    ? PIXEL_BACKDROPS.ch2OutfitKnight
                    : MAIN_BOY_SPRITE_SRC
                }
                alt={displayName}
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-cover object-top rounded"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Backpack className="w-4 h-4 text-amber-200 shrink-0" />
                <h3 className="font-display text-base sm:text-lg font-bold truncate">
                  Balo của {lowerName}
                </h3>
              </div>
              <p className="text-xs text-sky-50 truncate">{contextLabel}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng balo"
            className="p-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Wallet & Stats Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <Coins className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-amber-800">Tiền vàng hiện có</p>
                  <p className="font-display text-lg font-bold text-amber-950 tabular-nums">
                    {gold} Tiền Vàng
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowChapterItems((prev) => !prev)}
              aria-expanded={showChapterItems}
              className={`p-3.5 rounded-lg bg-sky-50 border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                showChapterItems
                  ? 'border-sky-500 ring-2 ring-sky-200'
                  : 'border-sky-200 hover:bg-sky-100/70'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-sky-800 truncate">
                    Chương đã thu thập
                  </p>
                  <p className="font-display text-base font-bold text-sky-950 tabular-nums truncate">
                    1 chương · {items.length} món
                  </p>
                </div>
              </div>
              {showChapterItems ? (
                <ChevronDown className="w-4 h-4 text-sky-700 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-sky-700 shrink-0" />
              )}
            </button>

            {knowledgePercent !== undefined && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-emerald-800">Điểm tri thức</p>
                  <p className="font-display text-lg font-bold text-emerald-950 tabular-nums">
                    {knowledgePercent}%
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Chương đã thu thập -> Vật phẩm đã thu thập */}
          {showChapterItems ? (
            <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sky-200/70">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                  <p className="text-xs font-bold text-sky-950">
                    Chương đã thu thập: {collectedChapterTitle}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-sky-800">
                  Vật phẩm đã thu thập ({items.length})
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {items.map((item) => {
                  const tone = TONE_CLASSES[item.tone];
                  const active = selectedItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        tone.card
                      } ${active ? 'ring-2 ring-sky-600 shadow-sm' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`w-8 h-8 rounded-md border flex items-center justify-center shrink-0 ${tone.iconBg}`}
                        >
                          {renderItemIcon(item.icon, `w-4 h-4 ${tone.iconColor}`)}
                        </span>
                        {item.quantity && item.quantity > 1 ? (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${tone.badge}`}
                          >
                            x{item.quantity}
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-500">x1</span>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-slate-600 mt-0.5 truncate">
                          {item.category}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {Array.from({ length: emptySlotCount }).map((_, idx) => (
                  <div
                    key={`empty-${idx}`}
                    aria-hidden="true"
                    className="p-3 rounded-lg border border-dashed border-slate-200 bg-white/70 flex flex-col items-center justify-center text-center min-h-[92px]"
                  >
                    <span className="text-[10px] font-mono text-slate-400">Ô trống</span>
                  </div>
                ))}
              </div>

              {/* Selected Item Detail Panel */}
              {selectedItem && (
                <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{selectedItem.name}</p>
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {selectedItem.source}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowChapterItems(true)}
              className="w-full p-3.5 rounded-lg border border-dashed border-sky-300 bg-sky-50/50 text-xs font-medium text-sky-800 hover:bg-sky-50 cursor-pointer"
            >
              Nhấn để mở &quot;Chương đã thu thập&quot; xem {items.length} vật phẩm đã thu thập
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export interface StoryBackpackSnapshot {
  gold: number;
  collectedChapterTitle: string;
  knowledgePercent: number;
  items: BackpackItem[];
}

export function buildStoryProgressBackpack(options: {
  chapterIndex: number;
  beatId?: string;
  solvedBarVinegar?: boolean;
  solvedBarStomach?: boolean;
  solvedMorningCount?: number;
  knowledgePenalty?: number;
  ch2QuizSolved?: boolean[];
  ch2Outfit?: Ch2OutfitId | null;
  ch2PurchasedOutfits?: Ch2OutfitId[];
  playerName?: string;
}): StoryBackpackSnapshot {
  const {
    chapterIndex,
    beatId = '',
    solvedBarVinegar = false,
    solvedBarStomach = false,
    solvedMorningCount = 0,
    knowledgePenalty = 0,
    ch2QuizSolved,
    ch2Outfit = null,
    ch2PurchasedOutfits,
    playerName,
  } = options;

  const items: BackpackItem[] = [
    {
      id: 'starter-book',
      name: 'Sách Cổ Vương Quốc Axit',
      category: 'Vật phẩm khởi đầu',
      source: 'Phần Intro · Tiệm Sách Mộng Mơ',
      description: personalizeAwakenedText(
        'Quyển sách phát sáng đã đưa cậu bé xuyên vào thế giới Khoa học tự nhiên trực quan.',
        playerName
      ),
      icon: 'book',
      tone: 'sky',
    },
  ];

  let gold = 0;
  let knowledgePercent = 20;
  const collectedChapterTitle =
    chapterIndex >= 13
      ? 'Chương 1–2 · Nhà Bà Natri → Khu Rừng Muôn Loài'
      : 'Chương 1 · Lạc vào nhà Bà Natri';

  if (chapterIndex >= 7) {
    items.push({
      id: 'guide-note',
      name: 'Giấy Chỉ Đường',
      category: 'Manh mối',
      source: 'Chương 1 · Quảng trường Vương Quốc Axit',
      description: personalizeAwakenedText(
        'Tờ giấy chỉ đường giúp cậu bé gặp Mèo Dẫn Đường và tìm đến Quán Cà Phê Bà Natri.',
        playerName
      ),
      icon: 'scroll',
      tone: 'amber',
    });
  }

  // Secret letters unlocked progressively in Chapter 10 (or all 5 if chapterIndex > 9)
  const letterDefs = [
    { num: 1, title: 'Mật Thư 1 · Khái niệm Acid', desc: 'Acid có vị chua, tan trong nước phân lập cation H⁺.' },
    { num: 2, title: 'Mật Thư 2 · Phân lập Ion H⁺', desc: 'Công thức HCl, HNO₃, H₂SO₄ khi tan giải phóng H⁺.' },
    { num: 3, title: 'Mật Thư 3 · Quỳ Tím & Kim Loại', desc: 'Acid làm quỳ tím hóa đỏ và phản ứng kim loại tạo muối + H₂↑.' },
    { num: 4, title: 'Mật Thư 4 · Ứng Dụng Thực Tế', desc: 'Vai trò của H₂SO₄ trong công nghiệp và HCl trong tiêu hóa.' },
    { num: 5, title: 'Mật Thư 5 · An Toàn & Trung Hòa', desc: 'Giấm ăn tẩy cặn CaCO₃, NaHCO₃ trung hòa acid dạ dày, pha loãng an toàn.' },
  ];

  let unlockedLetters = 0;
  if (chapterIndex > 9) {
    unlockedLetters = 5;
  } else if (chapterIndex === 9) {
    if (!beatId) {
      unlockedLetters = 5;
    } else if (beatId.endsWith('-b-0')) unlockedLetters = 1;
    else if (beatId.endsWith('-b-1')) unlockedLetters = 2;
    else if (beatId.endsWith('-b-2')) unlockedLetters = 3;
    else if (beatId.endsWith('-b-3')) unlockedLetters = 4;
    else unlockedLetters = 5;
  }

  for (let i = 0; i < unlockedLetters; i++) {
    const def = letterDefs[i];
    items.push({
      id: `story-letter-${def.num}`,
      name: def.title,
      category: 'Mật thư tri thức',
      source: 'Chương 10 · Nhà Kho Bí Ẩn',
      description: def.desc,
      icon: 'scroll',
      tone: 'emerald',
    });
  }

  // Chapter 10 Bác Mice kettle cleaning (Bác Mice does NOT reward Điểm Tri Thức or Tiền Vàng)
  const hasMiceHelp =
    chapterIndex > 9 ||
    (chapterIndex === 9 &&
      (!beatId ||
        beatId.endsWith('-b-8') ||
        beatId.endsWith('-b-9') ||
        beatId.endsWith('-b-10')));

  if (solvedBarVinegar && !hasMiceHelp) {
    items.push({
      id: 'vinegar-bottle',
      name: 'Chai Giấm Ăn (CH₃COOH)',
      category: 'Dung dịch axit yếu',
      source: 'Chương 10 · Quầy Pha Chế',
      description:
        'Chứa axit axetic giúp hòa tan cặn đá vôi CaCO₃ và sủi bọt khí CO₂↑ làm sạch bình đun.',
      icon: 'flask',
      tone: 'emerald',
    });
  }

  if (hasMiceHelp) {
    items.push({
      id: 'safety-gloves',
      name: 'Găng Tay Bảo Hộ',
      category: 'Trang bị phòng thí nghiệm',
      source: 'Chương 10 · Quán Bà Natri',
      description:
        'Trang bị bảo vệ tay khi pha chế sau khi giúp Bác Mice tẩy sạch bình đun bằng giấm ăn (Bác Mice không thưởng điểm tri thức).',
      icon: 'shield',
      tone: 'amber',
    });
  }

  // Chapter 11 bar & girl recovery
  const hasGirlReward =
    chapterIndex > 10 ||
    (chapterIndex === 10 && (!beatId || beatId.endsWith('-b-6')));

  if (solvedBarStomach && !hasGirlReward) {
    items.push({
      id: 'nahco3-pack',
      name: 'Baking Soda (NaHCO₃)',
      category: 'Hợp chất kiềm nhẹ',
      source: 'Chương 11 · Quầy Pha Chế',
      description:
        'Muối kiềm nhẹ dùng để trung hòa lượng axit HCl dư thừa giúp dịu nhanh cơn đau dạ dày.',
      icon: 'flask',
      tone: 'sky',
    });
  }

  if (hasGirlReward) {
    items.push({
      id: 'customer-thank-card',
      name: 'Thiệp Cảm Ơn Vị Khách',
      category: 'Kỷ vật quán cà phê',
      source: 'Chương 11 · Cô gái trẻ',
      description:
        'Món quà kỷ niệm sau khi dùng NaHCO₃ trung hòa axit dư giúp cô gái khỏi hẳn đau dạ dày.',
      icon: 'heart',
      tone: 'rose',
    });
  }

  // Apply wrong-answer deductions first (floored at 0%), then add +5 điểm tri thức on top
  knowledgePercent = Math.max(0, knowledgePercent - knowledgePenalty);

  // Chapter 13 ending: Rainbow Key + 10 đồng vàng + 5 điểm tri thức cộng dồn
  const hasRainbowKey =
    chapterIndex >= 13 ||
    solvedMorningCount >= 4 ||
    (chapterIndex === 12 &&
      (!beatId ||
        beatId.endsWith('-b-7') ||
        beatId.endsWith('-b-8') ||
        beatId.endsWith('-b-9')));

  if (hasRainbowKey) {
    gold += 10;
    const beforeGiftKnowledge = knowledgePercent;
    knowledgePercent = Math.min(100, knowledgePercent + 5);
    items.push({
      id: 'rainbow-key',
      name: 'Chìa Khóa Cầu Vồng',
      category: 'Bảo vật mở khóa kĩ năng',
      source: 'Chương 13 · Bà Natri trao tặng',
      description: `Kết tinh từ 4 mật thư buổi sáng cùng phần quà 5 điểm tri thức (cộng dồn từ ${beforeGiftKnowledge}% lên ${knowledgePercent}%) và 10 đồng vàng.`,
      icon: 'key',
      tone: 'indigo',
    });
  }

  if (chapterIndex >= 14) {
    items.push({
      id: 'forest-book',
      name: 'Cuốn Sách “Khu Rừng Muôn Loài”',
      category: 'Sách chủ đề Sinh học',
      source: 'Chương 2 · Cảnh 1b · Hiệu Sách Kỳ Diệu',
      description: personalizeAwakenedText(
        'Cuốn sách màu xanh lá phát sáng bay ra khỏi kệ, kích hoạt Hệ thống mở ra thế giới Quần thể sinh vật cho cậu bé.',
        playerName
      ),
      icon: 'book',
      tone: 'emerald',
    });
  }

  if (chapterIndex >= 15) {
    items.push({
      id: 'population-knowledge-book',
      name: 'Sách kiến thức: Quần thể sinh vật',
      category: 'Sách Hệ Thống trao tặng',
      source: 'Chương 2 · Cảnh 2 · Thế Giới Rừng',
      description: personalizeAwakenedText(
        'Xuất hiện trên tay ngay khi màn hình chớp trắng đưa cậu bé bước vào Thế giới Rừng.',
        playerName
      ),
      icon: 'book',
      tone: 'emerald',
    });

    const ownedOutfits = new Set<Ch2OutfitId>(ch2PurchasedOutfits ?? ['uniform']);
    if (ch2Outfit) {
      ownedOutfits.add(ch2Outfit);
    }
    const spentGold = Array.from(ownedOutfits).reduce(
      (sum, id) => sum + (CH2_OUTFIT_PRICE_MAP[id] ?? 0),
      0
    );
    gold = Math.max(0, gold - spentGold);

    if (ch2Outfit) {
      const outfitInfo: Record<
        Ch2OutfitId,
        { name: string; desc: string; icon: BackpackItemIcon; tone: BackpackItemTone }
      > = {
        uniform: {
          name: 'Đồng phục Học Sinh (Khăn Quàng Đỏ)',
          desc: 'Trang phục mặc định (0 xu) giữ trọn tinh thần học sinh khi khám phá khu rừng.',
          icon: 'award',
          tone: 'sky',
        },
        ranger: {
          name: 'Áo Choàng Thám Hiểm Rừng (4 xu)',
          desc: 'Trang phục mua với giá 4 xu từ Mèo Dẫn Đường, giúp cậu bé di chuyển linh hoạt qua rừng cổ.',
          icon: 'shield',
          tone: 'emerald',
        },
        knight: {
          name: 'Giáp Hiệp Sĩ Tri Thức (8 xu)',
          desc: 'Bộ giáp cao cấp mua với giá 8 xu, bảo vệ cậu bé trước quái vật đầm lầy.',
          icon: 'shield',
          tone: 'amber',
        },
      };
      const chosen = outfitInfo[ch2Outfit];
      items.push({
        id: `ch2-outfit-${ch2Outfit}`,
        name: `${chosen.name} · Đang mặc`,
        category: 'Trang phục Thế Giới Rừng',
        source: 'Chương 2 · Cảnh 2 · Cửa hàng Mèo Dẫn Đường',
        description: chosen.desc,
        icon: chosen.icon,
        tone: chosen.tone,
      });
    }
  }

  const ch2CentaurDone =
    chapterIndex > 17 ||
    (ch2QuizSolved ? Boolean(ch2QuizSolved[2] && ch2QuizSolved[3]) : false) ||
    (chapterIndex === 17 &&
      (!beatId || /^chuong-18-b-(7|8|9|10|11)$/.test(beatId)));

  if (ch2CentaurDone) {
    knowledgePercent = Math.min(100, knowledgePercent + 5);
    items.push({
      id: 'spellbook-fire-lightning',
      name: 'Sách phép thuật: Lửa và Sét',
      category: 'Bảo vật Nhân Mã trao',
      source: 'Chương 2 · Cảnh 4 · Căn Nhà Gỗ',
      description:
        'Bảo vật phát sáng rực rỡ trao sau khi giải đúng Câu 3 & Câu 4 (+5 điểm Trí tuệ), dùng để phóng Lửa & Sét đánh tan quái vật đầm lầy.',
      icon: 'sparkles',
      tone: 'amber',
    });
  }

  const ch2ForestGodDone =
    chapterIndex >= 20 ||
    (ch2QuizSolved ? Boolean(ch2QuizSolved[4] && ch2QuizSolved[5] && ch2QuizSolved[6]) : false) ||
    (chapterIndex === 19 &&
      (!beatId || /^chuong-20-b-[567]$/.test(beatId)));

  if (ch2ForestGodDone) {
    knowledgePercent = 100;
    items.push({
      id: 'forest-god-emblem',
      name: 'Ấn Ký Thần Rừng & Cổng Ánh Sáng',
      category: 'Phần thưởng tối đa Trí tuệ',
      source: 'Chương 2 · Cảnh 6 · Thần Rừng',
      description:
        'Vượt qua cả 3 câu hỏi cuối cùng (Câu 5, 6, 7), nhận +20 điểm Trí tuệ đạt mức tối đa 100% và mở cánh cổng trở về lớp học.',
      icon: 'key',
      tone: 'indigo',
    });
  }

  return {
    gold,
    collectedChapterTitle,
    knowledgePercent: Math.min(100, knowledgePercent),
    items,
  };
}
