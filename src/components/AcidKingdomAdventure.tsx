import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Backpack,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Compass,
  Droplets,
  Film,
  FlaskConical,
  Heart,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Mail,
  MailOpen,
  Moon,
  MousePointerClick,
  Pencil,
  RotateCw,
  ScrollText,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  UserCheck,
  Utensils,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { LETTER_ILLUSTRATIONS, PIXEL_BACKDROPS } from '../data/storyData';
import { BackpackItem, BoyBackpackModal } from './BoyBackpackModal';
import { SecretLetterMotionPreview } from './SecretLetterMotionPreview';
import {
  getHintFocusForChallenge,
  HintFocusKey,
  SecretLetterInfographicModal,
  SecretLetterVisualBoard,
} from './SecretLetterInfographicModal';
import { AcidKingdomTutorialOverlay } from './AcidKingdomTutorialOverlay';
import { FireworksCelebration } from './FireworksCelebration';
import { MorningRpgChallengeStage } from './MorningRpgChallengeStage';
import { SystemAwakeningNameCard } from './SystemAwakeningNameCard';
import {
  getDisplayPlayerName,
  getLowerPlayerName,
  isProtagonistSpeaker,
  personalizeAwakenedText,
} from '../utils/playerName';
import { SecretLetterIndex } from '../utils/secretLetterCanvas';
import {
  playAcidDropFizzSound,
  playAllLettersVictorySound,
  playDoorChimeSound,
  playErrorTapSound,
  playKnowledgeLetterAppearSound,
  playMailboxClickSound,
  playMedicineSipSound,
  playPaperFlipSound,
  playRecoveryCelebrationSound,
  playSecretLetterCollectSound,
  playStrawberryDrinkSound,
  playSuccessChimeSound,
} from '../utils/soundEffects';
import { triggerAppScreenShake } from '../utils/screenShake';
import {
  DEFAULT_ADVENTURE_PROGRESS,
  loadAdventureProgress,
  saveAdventureProgress,
} from '../utils/gameProgress';
import {
  BAC_MICE_SPRITE_SRC,
  extractTransparentBoySprite,
  extractTransparentWhiteBgSprite,
  GUIDE_CAT_SPRITE_SRC,
  MAIN_BOY_SPRITE_SRC,
  YOUNG_GIRL_SPRITE_SRC,
} from '../utils/pixelSprites';

type AdventureScene =
  | 'natri-cafe'
  | 'storage-vault'
  | 'kettle-reward'
  | 'afternoon-lemonade'
  | 'evening-bedroom'
  | 'morning-challenge';

type LetterId = 'letter-1' | 'letter-2' | 'letter-3' | 'letter-4' | 'letter-5';

interface CafeDialogueStep {
  speaker: string;
  text: string;
}

const CAFE_DIALOGUES: CafeDialogueStep[] = [
  {
    speaker: 'Mèo Dẫn Đường',
    text: 'Meow~ Đến nơi rồi! Đây là Quán Cà Phê Kỳ Diệu của Bà Natri (Na). Ở đây có rất nhiều điều thú vị lắm đấy!',
  },
  {
    speaker: 'Bà Natri (Na)',
    text: 'Ôi chao! Một khuôn mặt lạ lẫm! Cậu bị chóng mặt và lạc tới Vương Quốc Sắc Màu này đúng không?',
  },
  {
    speaker: 'Cậu bé',
    text: 'Dạ vâng... Cháu tỉnh dậy ở thảm cỏ ngoài kia, thấy tờ giấy chỉ đường và đi theo Mèo Dẫn Đường tới đây. Cháu không biết làm cách nào để về nhà nữa...',
  },
  {
    speaker: 'Bà Natri (Na)',
    text: 'Đừng lo lắng quá! Quán cà phê này luôn sẵn sàng cho cậu tá túc. Muốn tìm đường về, cậu phải tích lũy "Năng lượng Tri thức". Cậu có đồng ý ở lại giúp các vị khách giải quyết rắc rối của họ không?',
  },
  {
    speaker: 'Cậu bé',
    text: 'Dạ sẵn sàng! Cháu sẽ cố gắng!',
  },
  {
    speaker: 'Bác Mice',
    text: 'Hello bà Natri! Oh... hôm nay quán có nhân viên mới à? Tôi đang gặp rắc rối lớn quá! Cái bình đun siêu tốc ở nhà tôi bị đóng một lớp cặn trắng dày cộm (CaCO₃). Cạo hoài không ra, đun nước lâu sôi mà mất vệ sinh quá!',
  },
  {
    speaker: 'Bà Natri (Na)',
    text: 'Đây rồi! Thử thách đầu tiên dành cho cậu đây. Hãy vào Nhà Kho Của Quán tìm 5 Lá Mật Thư về Acid để giúp bác Mice xử lý lớp cặn bám nhé!',
  },
];

interface SecretLetterInfo {
  id: LetterId;
  number: string;
  title: string;
  hidingSpot: string;
  paperStyle: string;
  imageSrc: string;
  xPct: number;
  yPct: number;
  quote: string;
  points: string[];
  formulas?: string[];
}

const SECRET_LETTERS: SecretLetterInfo[] = [
  {
    id: 'letter-1',
    number: 'Mật Thư 1',
    title: 'Nguồn Gốc & Khái Niệm Acid',
    hidingSpot: 'Chiếc Hộp Nhạc Cổ trên kệ gỗ',
    paperStyle: 'Cuộn giấy da viền vàng nhạt tỏa sắc xanh lá tự nhiên',
    imageSrc: LETTER_ILLUSTRATIONS.letter1,
    xPct: 89,
    yPct: 45,
    quote: '"Gửi lữ khách tò mò,"',
    points: [
      'Nguồn gốc tên gọi: Từ "acid" bắt nguồn từ tiếng Latinh acidus, mang ý nghĩa là vị chua.',
      'Trong tự nhiên, vị chua quen thuộc đến từ các acid tự nhiên như: Acetic acid (có trong giấm ăn) và Citric acid (có trong quả chanh).',
      'Định nghĩa SGK: Acid là những hợp chất mà trong phân tử có nguyên tử hydrogen liên kết với gốc acid. Khi tan trong nước, acid phân lập ra cation H⁺.',
    ],
    formulas: ['CH₃COOH (Giấm ăn)', 'C₆H₈O₇ (Quả chanh)', 'Acid → nH⁺ + gốc acidⁿ⁻'],
  },
  {
    id: 'letter-2',
    number: 'Mật Thư 2',
    title: 'Công Thức & Dạng Tồn Tại Trong Dung Dịch',
    hidingSpot: 'Ống Thủy Tinh Chưng Cất trên tường',
    paperStyle: 'Sơ đồ phân lập ion phát sáng kèm ống nghiệm sủi bọt khí H₂',
    imageSrc: LETTER_ILLUSTRATIONS.letter2,
    xPct: 22,
    yPct: 45,
    quote: '"Mọi acid đều mang trong mình nguyên tử Hydrogen ma thuật..."',
    points: [
      'Công thức phân tử gồm một hay nhiều nguyên tử hydrogen liên kết với gốc acid. Khi hòa tan vào nước, chúng giải phóng năng lượng ion H⁺:',
      'Hydrochloric acid (HCl): Phân lập ra cation H⁺ và anion gốc acid Cl⁻.',
      'Nitric acid (HNO₃): Phân lập ra cation H⁺ và anion gốc acid NO₃⁻.',
      'Sulfuric acid (H₂SO₄): Phân lập ra 2 cation H⁺ và anion gốc acid SO₄²⁻.',
    ],
    formulas: ['HCl → H⁺ + Cl⁻', 'HNO₃ → H⁺ + NO₃⁻', 'H₂SO₄ → 2H⁺ + SO₄²⁻'],
  },
  {
    id: 'letter-3',
    number: 'Mật Thư 3',
    title: 'Tính Chất Hóa Học & Thí Nghiệm Thực Hành',
    hidingSpot: 'Rương Gỗ Khóa Biểu Tượng Quỳ Tím',
    paperStyle: 'Giấy da viền kim loại mang phong cách công nghiệp huyền bí',
    imageSrc: LETTER_ILLUSTRATIONS.letter3,
    xPct: 74,
    yPct: 58,
    quote: '"Hãy quan sát phản ứng để nhận diện phép thuật của Acid!"',
    points: [
      'Chất chỉ thị màu: Dung dịch acid làm giấy quỳ tím chuyển sang màu đỏ (Thí nghiệm 1: Nhỏ 1–2 giọt HCl 1 M lên giấy quỳ tím → Giấy quỳ hóa đỏ).',
      '⚔️ Tác dụng với Kim loại: Dung dịch acid phản ứng với một số kim loại như Magnesium (Mg), Sắt (Fe), Kẽm (Zn)...',
      'Cơ chế phản ứng: Nguyên tử hydrogen của acid bị thay thế bởi nguyên tử kim loại, tạo thành muối và giải phóng khí Hydrogen (H₂↑) sủi bọt.',
    ],
    formulas: [
      'Mg + 2HCl → MgCl₂ + H₂↑',
      'Fe + 2HCl → FeCl₂ + H₂↑',
      'Zn + H₂SO₄ → ZnSO₄ + H₂↑',
    ],
  },
  {
    id: 'letter-4',
    number: 'Mật Thư 4',
    title: 'Ứng Dụng Đại Cơ Năng Của Acid',
    hidingSpot: 'Cuốn Sách Cổ Về Sức Khỏe & Chế Tạo',
    paperStyle: 'Trang sách cổ bách khoa công nghiệp & sinh học có dấu cảnh báo ⚠️',
    imageSrc: LETTER_ILLUSTRATIONS.letter4,
    xPct: 58,
    yPct: 33,
    quote: '"Acid không chỉ ở trong phòng thí nghiệm, chúng vận hành thế giới!"',
    points: [
      'Sulfuric acid (H₂SO₄) — Vua hóa chất: Chất lỏng không màu, không bay hơi, sánh như dầu ăn, nặng gần gấp đôi nước, tan vô hạn trong nước và tỏa rất nhiều nhiệt. Là hóa chất được tiêu thụ nhiều nhất thế giới.',
      'Ứng dụng của H₂SO₄: Sản xuất phân bón, chất tẩy rửa, sơn, chất dẻo, giấy, tơ sợi, phẩm nhuộm.',
      'Hydrochloric acid (HCl) — Công nghiệp: Dung dịch không màu, dùng tẩy gỉ thép, tổng hợp chất hữu cơ, xử lý pH nước bể bơi.',
      'Hydrochloric acid (HCl) — Sinh học: Có trong dạ dày người giúp thúc đẩy tiêu hóa, kích thích ruột non và tụy sản xuất enzyme phân giải chất béo, protein và tiêu diệt vi khuẩn có hại.',
    ],
    formulas: ['H₂SO₄: Vua hóa chất công nghiệp', 'HCl: Tẩy gỉ thép & Tiêu hóa dạ dày'],
  },
  {
    id: 'letter-5',
    number: 'Mật Thư 5',
    title: 'Acetic Acid, Mẹo Tẩy Cặn & Quy Tắc An Toàn',
    hidingSpot: 'Bình Đun Trà Cổ Bằng Đồng ở góc nhà kho',
    paperStyle: 'Mật thư vàng óng có biểu tượng dấu chấm cảm ⚠️ cảnh báo an toàn',
    imageSrc: LETTER_ILLUSTRATIONS.letter5,
    xPct: 86,
    yPct: 76,
    quote: '"Giải pháp cho bài toán thực tế nằm ở đây!"',
    points: [
      'Acetic acid (CH₃COOH): Chất lỏng không màu, vị chua; trong giấm ăn có nồng độ 2–5%. Ứng dụng chế biến thực phẩm, sản xuất tơ sợi poly (vinyl acetate), sơn, dược phẩm.',
      'MẸO TẨY CẶN ĐỜI SỐNG (Bí quyết giúp Bác Mice): Dùng giấm ăn hoặc nước quả chanh đổ vào dụng cụ đun nước bị bám cặn CaCO₃. Tính acid yếu sẽ hòa tan và loại bỏ hoàn toàn lớp cặn cứng đầu!',
      '⚠️ Quy tắc sinh tồn — Dạ dày dư Acid: Trong bụng có HCl giúp tiêu hóa. Khi bị đau rát, ợ chua (dư acid), cần dùng chất kiềm nhẹ/thuốc trung hòa (như baking soda NaHCO₃) để dịu dạ dày.',
      '⚠️ An toàn hóa chất: Không tự ý pha loãng H₂SO₄ đặc (phải rót từ từ acid vào nước). Luôn đeo găng tay khi dùng chất tẩy rửa acid mạnh.',
    ],
    formulas: [
      'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O',
      'NaHCO₃ + HCl → NaCl + H₂O + CO₂↑',
    ],
  },
];

interface MorningChallengeQuestion {
  id: string;
  code: string;
  title: string;
  topicLabel: string;
  relatedLetterId: LetterId;
  imageSrc: string;
  imageAlt: string;
  hint: string;
  question: string;
  options: { letter: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctIndex: number;
  wrongExplanations: Record<number, string>;
  rightCue: string;
  explanation: string;
}

const MORNING_CHALLENGES: MorningChallengeQuestion[] = [
  {
    id: 'mt-1',
    code: 'MẬT THƯ SỐ 1',
    title: 'BÍ MẬT CHIẾC ẤM',
    topicLabel: 'Mật thư số 1 · Bí mật chiếc ấm',
    relatedLetterId: 'letter-5',
    imageSrc: PIXEL_BACKDROPS.mt1KettleVinegar,
    imageAlt: 'Minh họa ấm đun nước đóng lớp cặn trắng CaCO₃ ở đáy được rót giấm ăn làm sủi bọt tan cặn',
    hint: 'Quan sát lớp cặn trắng ở đáy ấm và dự đoán phản ứng khi nhỏ axit axetic (giấm ăn) vào.',
    question:
      'Ấm đun nước nhà mẹ xuất hiện lớp cặn trắng sau thời gian dài sử dụng. Mẹ muốn dùng giấm ăn để làm sạch. Vì sao giấm có thể giúp loại bỏ lớp cặn này?',
    options: [
      { letter: 'A', text: 'Vì giấm có khả năng hòa tan mọi chất.' },
      { letter: 'B', text: 'Vì axit axetic phản ứng với thành phần chính của cặn đá vôi.' },
      { letter: 'C', text: 'Vì giấm làm cặn trắng biến thành nước.' },
      { letter: 'D', text: 'Vì giấm có khả năng làm nóng nước.' },
    ],
    correctIndex: 1,
    wrongExplanations: {
      0: 'Đáp án A sai vì giấm ăn chỉ là dung dịch axit axetic yếu (2–5%), không thể hòa tan mọi chất (như thủy tinh, nhựa hay nhiều kim loại).',
      2: 'Đáp án C sai vì cặn trắng là canxi cacbonat (CaCO₃) không tự biến thành nước; cần có phản ứng hóa học với axit mới tạo thành muối tan, nước và khí CO₂↑.',
      3: 'Đáp án D sai vì giấm ăn ở nhiệt độ thường không tự làm nóng nước để làm sạch ấm.',
    },
    rightCue:
      'Hãy chọn đáp án nói đúng về phản ứng hóa học giữa axit axetic trong giấm ăn với thành phần chính của cặn đá vôi (CaCO₃).',
    explanation:
      'Axit axetic (CH₃COOH) trong giấm ăn phản ứng với canxi cacbonat (CaCO₃) trong lớp cặn đá vôi tạo thành muối tan, nước và khí CO₂↑.',
  },
  {
    id: 'mt-2',
    code: 'MẬT THƯ SỐ 2',
    title: 'BÍ MẬT GIẤY QUỲ TÍM',
    topicLabel: 'Mật thư số 2 · Bí mật giấy quỳ tím',
    relatedLetterId: 'letter-3',
    imageSrc: PIXEL_BACKDROPS.mt2LitmusLemon,
    imageAlt: 'Minh họa vắt nước cốt chanh lên dải giấy quỳ tím trên đĩa sứ làm phần thấm nước chanh chuyển sang màu đỏ',
    hint: 'Nước cốt chanh có vị chua tự nhiên. Hãy nhớ lại màu sắc của giấy quỳ tím khi gặp dung dịch có tính axit.',
    question:
      'Cậu bé dùng giấy quỳ tím thử nước cốt chanh. Hiện tượng nào sẽ xảy ra?',
    options: [
      { letter: 'A', text: 'Giấy quỳ chuyển sang màu xanh.' },
      { letter: 'B', text: 'Giấy quỳ chuyển sang màu vàng.' },
      { letter: 'C', text: 'Giấy quỳ không đổi màu.' },
      { letter: 'D', text: 'Giấy quỳ chuyển sang màu đỏ.' },
    ],
    correctIndex: 3,
    wrongExplanations: {
      0: 'Đáp án A sai vì giấy quỳ tím chỉ chuyển sang màu xanh khi gặp dung dịch bazơ (kiềm), còn nước cốt chanh có tính axit.',
      1: 'Đáp án B sai vì giấy quỳ tím không đổi sang màu vàng khi tiếp xúc với axit hữu cơ trong chanh.',
      2: 'Đáp án C sai vì giấy quỳ chỉ giữ nguyên màu tím trong môi trường trung tính (như nước tinh khiết), còn chanh có chứa axit xitric.',
    },
    rightCue:
      'Nước cốt chanh chứa axit xitric (tính axit) nên sẽ làm giấy quỳ tím chuyển sang màu đỏ — hãy chọn đáp án tương ứng!',
    explanation:
      'Nước cốt chanh có chứa axit xitric (tính axit), nên khi tiếp xúc sẽ làm giấy quỳ tím chuyển sang màu đỏ.',
  },
  {
    id: 'mt-3',
    code: 'MẬT THƯ SỐ 3',
    title: 'BÍ MẬT ĐỒ VẬT KIM LOẠI',
    topicLabel: 'Mật thư số 3 · Bí mật đồ vật kim loại',
    relatedLetterId: 'letter-3',
    imageSrc: PIXEL_BACKDROPS.mt3MetalCorrosion,
    imageAlt: 'Minh họa đồ vật kim loại trong cốc axit mạnh bị ăn mòn bề mặt và sủi bọt khí hydrogen bên cạnh chiếc thìa kim loại sáng bóng',
    hint: 'Nhớ lại tính chất hóa học của axit trong Nhà Kho Bí Ẩn khi tiếp xúc với một số kim loại (như Mg, Fe, Zn).',
    question:
      'Khi vệ sinh đồ vật bằng kim loại, tại sao không nên tùy tiện sử dụng axit mạnh?',
    options: [
      { letter: 'A', text: 'Vì axit mạnh luôn làm kim loại sáng bóng.' },
      { letter: 'B', text: 'Vì axit mạnh có thể phản ứng với kim loại, gây ăn mòn và tạo khí hydrogen.' },
      { letter: 'C', text: 'Vì axit mạnh không có khả năng phản ứng hóa học.' },
      { letter: 'D', text: 'Vì axit mạnh chỉ phản ứng với nước.' },
    ],
    correctIndex: 1,
    wrongExplanations: {
      0: 'Đáp án A sai vì axit mạnh có thể phá hủy, làm rỗ xỉn bề mặt nhiều kim loại chứ không giúp kim loại luôn sáng bóng.',
      2: 'Đáp án C sai vì axit mạnh có hoạt tính hóa học rất cao, dễ dàng phản ứng với nhiều kim loại (Mg, Fe, Zn...).',
      3: 'Đáp án D sai vì ngoài hòa tan vào nước, axit mạnh còn phản ứng trực tiếp với kim loại, oxit kim loại và muối.',
    },
    rightCue:
      'Hãy chọn đáp án nêu đúng tác hại của axit mạnh khi tiếp xúc kim loại: phản ứng gây ăn mòn bề mặt và sinh ra khí hydrogen (H₂↑).',
    explanation:
      'Axit mạnh có thể phản ứng trực tiếp với nhiều kim loại, phá hủy bề mặt gây ăn mòn và giải phóng khí hydrogen (H₂↑).',
  },
  {
    id: 'mt-4',
    code: 'MẬT THƯ SỐ 4',
    title: 'THỬ THÁCH PHA LOÃNG AXIT',
    topicLabel: 'Mật thư số 4 · Thử thách pha loãng axit',
    relatedLetterId: 'letter-5',
    imageSrc: PIXEL_BACKDROPS.mt4DiluteAcid,
    imageAlt: 'Minh họa trong phòng thí nghiệm rót từ từ axit đậm đặc theo đũa thủy tinh vào cốc nước lớn và khuấy đều kèm găng tay kính bảo hộ',
    hint: 'Quá trình pha loãng axit đậm đặc tỏa rất nhiều nhiệt. Hãy nghĩ xem cần rót chất nào vào chất nào để lượng nước lớn hấp thụ nhiệt, tránh sôi bắn nguy hiểm?',
    question:
      'Trong phòng thí nghiệm, cậu bé được giao nhiệm vụ pha loãng một dung dịch axit đậm đặc. Theo con, cách thực hiện nào sau đây là đúng và an toàn?',
    options: [
      { letter: 'A', text: 'Rót từ từ nước vào dung dịch axit.' },
      { letter: 'B', text: 'Rót nhanh nước vào dung dịch axit.' },
      { letter: 'C', text: 'Rót từ từ axit vào nước và khuấy đều.' },
      { letter: 'D', text: 'Đổ đồng thời axit và nước vào cùng một lúc.' },
    ],
    correctIndex: 2,
    wrongExplanations: {
      0: 'Đáp án A sai và rất nguy hiểm: nước nhẹ hơn axit, khi rót nước vào axit đặc sẽ nổi lên trên và sôi bùng tại chỗ, làm axit bắn tung tóe gây bỏng.',
      1: 'Đáp án B sai nghiêm trọng: rót nhanh nước vào axit đặc khiến nhiệt tỏa ra đột ngột, dễ gây nổ bắn axit ra ngoài.',
      3: 'Đáp án D sai vì đổ đồng thời không kiểm soát được tốc độ hòa trộn và sự tỏa nhiệt mạnh của axit đặc.',
    },
    rightCue:
      'Quy tắc an toàn phòng thí nghiệm: luôn rót từ từ AXIT vào NƯỚC và khuấy đều để nước hấp thụ nhiệt từ từ — hãy chọn đáp án đúng này!',
    explanation:
      'Luôn rót từ từ axit vào nước và khuấy đều để nhiệt lượng tỏa ra được nước hấp thụ và phân tán an toàn, tránh sôi bắn axit gây bỏng.',
  },
];

const SCENE_LABELS: { id: AdventureScene; label: string }[] = [
  { id: 'natri-cafe', label: '1. Quán Bà Natri' },
  { id: 'storage-vault', label: '2. Nhà Kho (5 Mật Thư)' },
  { id: 'kettle-reward', label: '3. Tẩy Cặn Bình Đun' },
  { id: 'afternoon-lemonade', label: '4. Nước Dâu & Dạ Dày' },
  { id: 'evening-bedroom', label: '5. Bữa Tối & Lời Nhắn' },
  { id: 'morning-challenge', label: '6. Thử Thách Sáng Mai' },
];

interface AcidKingdomAdventureProps {
  playerName?: string;
  onChangePlayerName?: (name: string) => void;
  resetSignal?: number;
  onRestartAll?: () => void;
}

export const AcidKingdomAdventure: React.FC<AcidKingdomAdventureProps> = ({
  playerName = '',
  onChangePlayerName,
  resetSignal = 0,
  onRestartAll,
}) => {
  const [initialAdv] = useState(() => loadAdventureProgress());
  const displayPlayerName = getDisplayPlayerName(playerName);
  const lowerPlayerName = getLowerPlayerName(playerName);
  const hasCustomName = Boolean(playerName.trim());
  const [showNameEditor, setShowNameEditor] = useState(false);
  const [scene, setScene] = useState<AdventureScene>(initialAdv.scene);
  const [gold, setGold] = useState<number>(initialAdv.gold);
  const [knowledge, setKnowledge] = useState<number>(initialAdv.knowledge);
  const [inventory, setInventory] = useState<string[]>(initialAdv.inventory);

  // Scene 1: Cafe Dialogue index
  const [cafeStep, setCafeStep] = useState<number>(initialAdv.cafeStep);

  // Scene 2: Storage Vault 5 Secret Letters
  const [selectedSpot, setSelectedSpot] = useState<LetterId>(initialAdv.selectedSpot);
  const [unlockedLetters, setUnlockedLetters] = useState<Record<LetterId, boolean>>(
    initialAdv.unlockedLetters
  );
  const [poppedLetter, setPoppedLetter] = useState<LetterId | null>(null);
  const [justUnlockedLetterId, setJustUnlockedLetterId] = useState<LetterId | null>(null);
  const [letterVisualMode, setLetterVisualMode] = useState<'video' | 'image'>('video');
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);
  const [challengePoints, setChallengePoints] = useState<number>(initialAdv.challengePoints);
  const [reviewLetter, setReviewLetter] = useState<{
    id: LetterId;
    reason: string;
    focus?: HintFocusKey;
  } | null>(null);
  const [journalCollapsed, setJournalCollapsed] = useState<boolean>(false);
  const [hoveredJournalId, setHoveredJournalId] = useState<LetterId | null>(null);
  const [backpackOpen, setBackpackOpen] = useState<boolean>(false);

  // Scene 6: Morning Challenge Envelope -> 4 Questions -> Rainbow Key & Bà Natri Gift -> Return Beam
  const [morningStage, setMorningStage] = useState<
    'envelope' | 'quiz' | 'rainbow-key' | 'portal-return'
  >(initialAdv.morningStage);
  const [morningQuestionIdx, setMorningQuestionIdx] = useState<number>(
    initialAdv.morningQuestionIdx
  );
  const [morningWrongIdx, setMorningWrongIdx] = useState<number | null>(null);
  const [morningWrongTick, setMorningWrongTick] = useState<number>(0);
  const [morningReactionTrigger, setMorningReactionTrigger] = useState<number>(0);
  const [morningSolved, setMorningSolved] = useState<boolean[]>(initialAdv.morningSolved);
  const [morningGiftClaimed, setMorningGiftClaimed] = useState<boolean>(
    initialAdv.morningGiftClaimed
  );

  // First-time translucent Tutorial Overlay state (persisted in localStorage UI preference)
  const [showTutorial, setShowTutorial] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem('acid_kingdom_tutorial_seen_v1') !== '1';
    } catch {
      return true;
    }
  });

  const dismissTutorial = () => {
    setShowTutorial(false);
    try {
      window.localStorage.setItem('acid_kingdom_tutorial_seen_v1', '1');
    } catch {
      // Ignore storage access errors
    }
  };

  // Interactive movable Boy coordinates inside Storage Vault (Scene 2)
  const [boyVaultPos, setBoyVaultPos] = useState<{ x: number; y: number }>({ x: 48, y: 76 });
  const [boyVaultWalking, setBoyVaultWalking] = useState<boolean>(false);
  const vaultWalkTimerRef = useRef<number | null>(null);

  // Transparent pixel character sprite URLs for live interactive staging
  const [boySpriteUrl, setBoySpriteUrl] = useState<string | null>(null);
  const [catSpriteUrl, setCatSpriteUrl] = useState<string | null>(null);
  const [miceSpriteUrl, setMiceSpriteUrl] = useState<string | null>(null);
  const [girlSpriteUrl, setGirlSpriteUrl] = useState<string | null>(null);
  const [walkingToStorage, setWalkingToStorage] = useState<boolean>(false);
  const [miceWalkingIn, setMiceWalkingIn] = useState<boolean>(false);
  const [girlEnteredCafe, setGirlEnteredCafe] = useState<boolean>(false);
  const [girlWalkingIn, setGirlWalkingIn] = useState<boolean>(false);
  const [boyEnteredBar, setBoyEnteredBar] = useState<boolean>(false);
  const [boyBarAction, setBoyBarAction] = useState<'idle' | 'walk' | 'mix' | 'celebrate'>('idle');
  const prevCafeStepRef = useRef<number>(0);

  const moveBoyInVault = (dx: number, dy: number) => {
    setBoyVaultPos((prev) => {
      const nx = Math.max(12, Math.min(88, prev.x + dx));
      const ny = Math.max(38, Math.min(84, prev.y + dy));
      const nearby = SECRET_LETTERS.find(
        (l) => Math.hypot(nx - l.xPct, ny - l.yPct) < 13
      );
      if (nearby) {
        setSelectedSpot(nearby.id);
      }
      return { x: nx, y: ny };
    });
    setBoyVaultWalking(true);
    if (vaultWalkTimerRef.current) window.clearTimeout(vaultWalkTimerRef.current);
    vaultWalkTimerRef.current = window.setTimeout(() => setBoyVaultWalking(false), 380);
  };

  const walkBoyToLetter = (xPct: number, yPct: number) => {
    setBoyVaultPos({
      x: Math.max(12, Math.min(88, xPct - 6)),
      y: Math.max(40, Math.min(84, yPct + 8)),
    });
    setBoyVaultWalking(true);
    if (vaultWalkTimerRef.current) window.clearTimeout(vaultWalkTimerRef.current);
    vaultWalkTimerRef.current = window.setTimeout(() => setBoyVaultWalking(false), 550);
  };

  useEffect(() => {
    if (scene !== 'storage-vault' || poppedLetter || showTutorial) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        moveBoyInVault(0, -6);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        moveBoyInVault(0, 6);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveBoyInVault(-6, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveBoyInVault(6, 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scene, poppedLetter, showTutorial]);

  useEffect(() => {
    const prevStep = prevCafeStepRef.current;
    prevCafeStepRef.current = cafeStep;
    if (prevStep < 5 && cafeStep >= 5) {
      setMiceWalkingIn(true);
      const timer = window.setTimeout(() => setMiceWalkingIn(false), 780);
      return () => window.clearTimeout(timer);
    }
  }, [cafeStep]);

  const girlEnterTimersRef = useRef<number[]>([]);

  const replayGirlEntrance = () => {
    girlEnterTimersRef.current.forEach((id) => window.clearTimeout(id));
    girlEnterTimersRef.current = [];
    setGirlEnteredCafe(false);
    setGirlWalkingIn(true);
    if (sfxEnabled) playDoorChimeSound();
    const t1 = window.setTimeout(() => setGirlEnteredCafe(true), 90);
    const t2 = window.setTimeout(() => setGirlWalkingIn(false), 1320);
    girlEnterTimersRef.current = [t1, t2];
  };

  useEffect(() => {
    if (scene !== 'afternoon-lemonade') {
      girlEnterTimersRef.current.forEach((id) => window.clearTimeout(id));
      setGirlEnteredCafe(false);
      setGirlWalkingIn(false);
      return;
    }
    replayGirlEntrance();
    return () => {
      girlEnterTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [scene]);

  const triggerBoyBarAction = (action: 'walk' | 'mix' | 'celebrate', durationMs = 950) => {
    setBoyBarAction(action);
    window.setTimeout(() => {
      setBoyBarAction((curr) => (curr === action ? 'idle' : curr));
    }, durationMs);
  };

  useEffect(() => {
    const boyImg = new Image();
    boyImg.crossOrigin = 'anonymous';
    boyImg.onload = () => {
      const c = extractTransparentBoySprite(boyImg);
      setBoySpriteUrl(c.toDataURL('image/png'));
    };
    boyImg.src = MAIN_BOY_SPRITE_SRC;

    const catImg = new Image();
    catImg.crossOrigin = 'anonymous';
    catImg.onload = () => {
      const c = extractTransparentWhiteBgSprite(catImg);
      setCatSpriteUrl(c.toDataURL('image/png'));
    };
    catImg.src = GUIDE_CAT_SPRITE_SRC;

    const miceImg = new Image();
    miceImg.crossOrigin = 'anonymous';
    miceImg.onload = () => {
      const c = extractTransparentWhiteBgSprite(miceImg);
      setMiceSpriteUrl(c.toDataURL('image/png'));
    };
    miceImg.src = BAC_MICE_SPRITE_SRC;

    const girlImg = new Image();
    girlImg.crossOrigin = 'anonymous';
    girlImg.onload = () => {
      const c = extractTransparentWhiteBgSprite(girlImg, true);
      setGirlSpriteUrl(c.toDataURL('image/png'));
    };
    girlImg.src = YOUNG_GIRL_SPRITE_SRC;
  }, []);

  const handleGuidedEnterStorage = () => {
    if (walkingToStorage) return;
    setWalkingToStorage(true);
    window.setTimeout(() => {
      setWalkingToStorage(false);
      setScene('storage-vault');
      triggerAppScreenShake('celebrate');
    }, 780);
  };

  // Mini-puzzle states inside Scene 2
  const [gearAngles, setGearAngles] = useState<[number, number, number]>(initialAdv.gearAngles);
  const [distillPull, setDistillPull] = useState<number>(initialAdv.distillPull);
  const [litmusFeedback, setLitmusFeedback] = useState<string | null>(null);
  const [litmusRed, setLitmusRed] = useState<boolean>(initialAdv.litmusRed);

  // Scene 3: Kettle Descaling for Bác Mice
  const [kettleCleaned, setKettleCleaned] = useState<boolean>(initialAdv.kettleCleaned);
  const [kettleMessage, setKettleMessage] = useState<string | null>(null);
  const [miceRewardClaimed, setMiceRewardClaimed] = useState<boolean>(
    initialAdv.miceRewardClaimed
  );

  // Scene 4: Afternoon Lemonade Drag & Drop + Stomach Neutralization
  const [cupItems, setCupItems] = useState<{ lemon: boolean; sugar: boolean; ice: boolean }>(
    initialAdv.cupItems
  );
  const [cupStirred, setCupStirred] = useState<boolean>(initialAdv.cupStirred);
  const [lemonadeServed, setLemonadeServed] = useState<boolean>(initialAdv.lemonadeServed);
  const [inKitchenShelf, setInKitchenShelf] = useState<boolean>(initialAdv.inKitchenShelf);
  const [guestFacePurple, setGuestFacePurple] = useState<boolean>(false);
  const [medicineDrinking, setMedicineDrinking] = useState<boolean>(false);
  const [stomachFeedback, setStomachFeedback] = useState<string | null>(null);
  const [stomachHealed, setStomachHealed] = useState<boolean>(initialAdv.stomachHealed);
  const medicineTimerRef = useRef<number | null>(null);
  const lastMedicineChoiceRef = useRef<'nahco3' | 'medicine'>('nahco3');

  useEffect(() => {
    return () => {
      if (medicineTimerRef.current) window.clearTimeout(medicineTimerRef.current);
    };
  }, []);

  // Scene 5: Dinner -> Bedroom -> Glowing Morning Letter
  const [inBedroom, setInBedroom] = useState<boolean>(initialAdv.inBedroom);
  const [nightLetterOpened, setNightLetterOpened] = useState<boolean>(
    initialAdv.nightLetterOpened
  );

  useEffect(() => {
    saveAdventureProgress({
      scene,
      cafeStep,
      selectedSpot,
      unlockedLetters,
      gold,
      knowledge,
      inventory,
      challengePoints,
      gearAngles,
      distillPull,
      litmusRed,
      kettleCleaned,
      miceRewardClaimed,
      cupItems,
      cupStirred,
      lemonadeServed,
      inKitchenShelf,
      stomachHealed,
      inBedroom,
      nightLetterOpened,
      morningStage,
      morningQuestionIdx,
      morningSolved,
      morningGiftClaimed,
    });
  }, [
    scene,
    cafeStep,
    selectedSpot,
    unlockedLetters,
    gold,
    knowledge,
    inventory,
    challengePoints,
    gearAngles,
    distillPull,
    litmusRed,
    kettleCleaned,
    miceRewardClaimed,
    cupItems,
    cupStirred,
    lemonadeServed,
    inKitchenShelf,
    stomachHealed,
    inBedroom,
    nightLetterOpened,
    morningStage,
    morningQuestionIdx,
    morningSolved,
    morningGiftClaimed,
  ]);

  const unlockedCount = Object.values(unlockedLetters).filter(Boolean).length;

  const unlockLetter = (id: LetterId) => {
    const isNew = !unlockedLetters[id];
    setPoppedLetter(id);
    if (isNew) {
      const nextCount = unlockedCount + 1;
      setJustUnlockedLetterId(id);
      setChallengePoints((p) => p + 30);
      setUnlockedLetters((prev) => ({ ...prev, [id]: true }));
      if (nextCount === 5) {
        setShowFireworks(true);
        if (sfxEnabled) playAllLettersVictorySound();
        triggerAppScreenShake('celebrate');
      } else if (sfxEnabled) {
        playSecretLetterCollectSound();
      }
    } else {
      setJustUnlockedLetterId(null);
      if (sfxEnabled) playKnowledgeLetterAppearSound();
    }
  };

  const rotateGear = (idx: 0 | 1 | 2) => {
    setGearAngles((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + 90) % 360;
      if (next[0] === 0 && next[1] === 0 && next[2] === 0) {
        unlockLetter('letter-1');
      } else if (sfxEnabled) {
        playMailboxClickSound();
      }
      return next;
    });
  };

  const handleDistillChange = (val: number) => {
    setDistillPull(val);
    if (val >= 95) {
      unlockLetter('letter-2');
    }
  };

  const handleLitmusPour = (solution: 'water' | 'hcl' | 'soap') => {
    if (solution === 'hcl') {
      setLitmusRed(true);
      setLitmusFeedback('Quỳ tím lập tức chuyển màu ĐỎ! Khóa rương gỗ đã bật mở!');
      unlockLetter('letter-3');
    } else if (solution === 'water') {
      if (sfxEnabled) playErrorTapSound();
      triggerAppScreenShake('error');
      setKnowledge((k) => Math.max(0, k - 1));
      setLitmusFeedback('Nước cất trung tính — giấy quỳ vẫn giữ màu tím, khóa chưa mở (-1% Điểm tri thức).');
      setReviewLetter({
        id: 'letter-3',
        focus: 'litmus-indicator',
        reason: 'Bạn vừa thử chưa đúng (-1% Điểm tri thức)! Hãy đọc gợi ý dưới đây để tự chọn lại dung dịch có tính acid.',
      });
    } else {
      if (sfxEnabled) playErrorTapSound();
      triggerAppScreenShake('error');
      setKnowledge((k) => Math.max(0, k - 1));
      setLitmusFeedback('Nước xà phòng có tính kiềm làm quỳ hóa xanh — không phải acid (-1% Điểm tri thức)!');
      setReviewLetter({
        id: 'letter-3',
        focus: 'litmus-indicator',
        reason: 'Bạn vừa thử chưa đúng (-1% Điểm tri thức)! Hãy đọc gợi ý dưới đây để tự chọn lại dung dịch có tính acid.',
      });
    }
  };

  const handleApplyKettleCleaner = (choice: 'vinegar' | 'syrup' | 'water' | 'oil' | 'sugar') => {
    if (choice === 'vinegar') {
      setKettleCleaned(true);
      if (sfxEnabled) playSuccessChimeSound();
      triggerAppScreenShake('celebrate');
      setKettleMessage(
        'Phản ứng CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O hòa tan sạch bong lớp cặn trắng!'
      );
    } else {
      if (sfxEnabled) playErrorTapSound();
      triggerAppScreenShake('error');
      setKnowledge((k) => Math.max(0, k - 1));
      if (choice === 'syrup') {
        setKettleMessage(
          'Chưa đúng rồi (-1% Điểm tri thức)! Siro dâu chỉ chứa đường và hương liệu, không phản ứng với cặn CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn dung dịch có vị chua tự nhiên mang tính acid!'
        );
      } else if (choice === 'water') {
        setKettleMessage(
          'Chưa đúng rồi (-1% Điểm tri thức)! Nước lọc trung tính không hòa tan được cặn đá vôi CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn dung dịch có tính acid nhẹ dùng trong bếp!'
        );
      } else if (choice === 'sugar') {
        setKettleMessage(
          'Chưa đúng rồi (-1% Điểm tri thức)! Đường cát tạo vị ngọt chứ không phản ứng với CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn chất lỏng có vị chua tự nhiên!'
        );
      } else {
        setKettleMessage(
          'Chưa đúng rồi (-1% Điểm tri thức)! Dầu ăn chỉ làm trơn bề mặt chứ không phản ứng với CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn chất lỏng có vị chua tự nhiên!'
        );
      }
    }
  };

  const handleClaimMiceReward = () => {
    if (miceRewardClaimed) return;
    setMiceRewardClaimed(true);
    setInventory((prev) =>
      prev.includes('Găng Tay Bảo Hộ') ? prev : [...prev, 'Găng Tay Bảo Hộ']
    );
  };

  const handleAddIngredient = (item: 'lemon' | 'sugar' | 'ice') => {
    if (lemonadeServed) return;
    setCupItems((prev) => ({ ...prev, [item]: true }));
    if (sfxEnabled) playMailboxClickSound();
    triggerBoyBarAction('mix', 700);
  };

  const allCupReady = cupItems.lemon && cupItems.sugar && cupItems.ice;

  const finishMedicineRecovery = (choice: 'nahco3' | 'medicine') => {
    if (medicineTimerRef.current) {
      window.clearTimeout(medicineTimerRef.current);
      medicineTimerRef.current = null;
    }
    setMedicineDrinking(false);
    setStomachHealed(true);
    setShowFireworks(true);
    if (sfxEnabled) playRecoveryCelebrationSound();
    triggerAppScreenShake('celebrate');
    setBoyBarAction('celebrate');
    setChallengePoints((p) => p + 100);
    setStomachFeedback(
      choice === 'nahco3'
        ? 'Thắng rồi! +100 điểm · NaHCO₃ (Baking soda) đã trung hòa lượng acid HCl dư trong dạ dày khách!'
        : 'Thắng rồi! +100 điểm · Thuốc đau dạ dày (kiềm nhẹ) đã trung hòa acid dư nhanh chóng!'
    );
  };

  const handleStomachChoice = (
    item: 'candy' | 'cola' | 'nahco3' | 'medicine' | 'lemon'
  ) => {
    if (stomachHealed || medicineDrinking) return;
    if (item === 'nahco3' || item === 'medicine') {
      setGuestFacePurple(false);
      lastMedicineChoiceRef.current = item;
      setMedicineDrinking(true);
      if (sfxEnabled) playMedicineSipSound();
      triggerBoyBarAction('walk', 900);
      setStomachFeedback(
        `${displayPlayerName} mang ly thuốc ra tận bàn để cô gái uống trung hòa acid dạ dày...`
      );
      if (medicineTimerRef.current) window.clearTimeout(medicineTimerRef.current);
      medicineTimerRef.current = window.setTimeout(() => {
        finishMedicineRecovery(item);
      }, 2800);
    } else {
      if (sfxEnabled) playErrorTapSound();
      triggerAppScreenShake('error');
      setGuestFacePurple(true);
      setKnowledge((k) => Math.max(0, k - 1));
      const reason =
        item === 'cola'
          ? 'Cocacola chứa axit nhẹ & khí gas làm dạ dày đau hơn! Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn chất có tính kiềm nhẹ.'
          : item === 'lemon'
          ? 'Thêm siro dâu càng làm dạ dày rát hơn! Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn nguyên liệu hoặc thuốc có tính kiềm nhẹ.'
          : 'Kẹo/Socola không thể trung hòa axit HCl dư! Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn chất có tính kiềm nhẹ.';
      setStomachFeedback(
        `Chưa đúng (-1% Điểm tri thức)! ${reason}`
      );
    }
  };

  const applyAdventureDefaults = () => {
    setScene(DEFAULT_ADVENTURE_PROGRESS.scene);
    setCafeStep(DEFAULT_ADVENTURE_PROGRESS.cafeStep);
    setSelectedSpot(DEFAULT_ADVENTURE_PROGRESS.selectedSpot);
    setUnlockedLetters({ ...DEFAULT_ADVENTURE_PROGRESS.unlockedLetters });
    setGold(DEFAULT_ADVENTURE_PROGRESS.gold);
    setKnowledge(DEFAULT_ADVENTURE_PROGRESS.knowledge);
    setInventory([]);
    setChallengePoints(0);
    setGearAngles([90, 180, 270]);
    setDistillPull(0);
    setLitmusFeedback(null);
    setLitmusRed(false);
    setKettleCleaned(false);
    setKettleMessage(null);
    setMiceRewardClaimed(false);
    setCupItems({ lemon: false, sugar: false, ice: false });
    setCupStirred(false);
    setLemonadeServed(false);
    setInKitchenShelf(false);
    setGuestFacePurple(false);
    setMedicineDrinking(false);
    setStomachFeedback(null);
    setStomachHealed(false);
    setInBedroom(false);
    setNightLetterOpened(false);
    setMorningStage('envelope');
    setMorningQuestionIdx(0);
    setMorningWrongIdx(null);
    setMorningWrongTick(0);
    setMorningSolved([false, false, false, false]);
    setMorningGiftClaimed(false);
    setPoppedLetter(null);
    setJustUnlockedLetterId(null);
    setReviewLetter(null);
    setBackpackOpen(false);
    setBoyVaultPos({ x: 48, y: 76 });
    prevCafeStepRef.current = 0;
  };

  const prevResetSignalRef = useRef(resetSignal);
  useEffect(() => {
    if (resetSignal > prevResetSignalRef.current) {
      prevResetSignalRef.current = resetSignal;
      applyAdventureDefaults();
    }
  }, [resetSignal]);

  const resetAdventureToStart = () => {
    applyAdventureDefaults();
    saveAdventureProgress(DEFAULT_ADVENTURE_PROGRESS);
    onRestartAll?.();
  };

  const handleMorningOptionSelect = (optIdx: number) => {
    const q = MORNING_CHALLENGES[morningQuestionIdx];
    if (!q || morningSolved[morningQuestionIdx]) return;
    if (optIdx === q.correctIndex) {
      setMorningWrongIdx(null);
      setMorningWrongTick(0);
      setMorningReactionTrigger((n) => n + 1);
      setMorningSolved((prev) => prev.map((v, i) => (i === morningQuestionIdx ? true : v)));
      if (sfxEnabled) {
        playAcidDropFizzSound();
      }
    } else {
      setMorningWrongIdx(optIdx);
      setMorningWrongTick((n) => n + 1);
      setKnowledge((k) => Math.max(0, k - 1));
      if (sfxEnabled) playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handleNextMorningStep = () => {
    if (morningQuestionIdx < MORNING_CHALLENGES.length - 1) {
      const nextIdx = morningQuestionIdx + 1;
      setMorningQuestionIdx(nextIdx);
      setMorningWrongIdx(null);
      setMorningWrongTick(0);
      if (sfxEnabled) playPaperFlipSound();
    } else {
      setMorningStage('rainbow-key');
      setShowFireworks(true);
      if (sfxEnabled) playAllLettersVictorySound();
      triggerAppScreenShake('celebrate');
      if (!morningGiftClaimed) {
        setMorningGiftClaimed(true);
        setKnowledge((k) => Math.min(100, k + 5));
        setGold((g) => g + 10);
        setInventory((prev) =>
          prev.includes('Chìa Khóa Cầu Vồng') ? prev : [...prev, 'Chìa Khóa Cầu Vồng']
        );
      }
    }
  };

  const activeLetter = SECRET_LETTERS.find((l) => l.id === selectedSpot) || SECRET_LETTERS[0];

  const backpackItems: BackpackItem[] = [
    {
      id: 'starter-book',
      name: 'Sách Cổ Vương Quốc Axit',
      category: 'Vật phẩm khởi đầu',
      source: 'Khi xuyên vào sách',
      description:
        `Quyển sách phát sáng đưa ${lowerPlayerName} bước vào Vương Quốc Axit để học Khoa học tự nhiên trực quan.`,
      icon: 'book',
      tone: 'sky',
    },
    {
      id: 'guide-note',
      name: 'Giấy Chỉ Đường',
      category: 'Manh mối',
      source: 'Cổng Vương Quốc Axit',
      description:
        `Tờ giấy chỉ đường giúp ${lowerPlayerName} gặp Mèo Dẫn Đường và tìm tới Quán Cà Phê Kỳ Diệu của Bà Natri.`,
      icon: 'scroll',
      tone: 'amber',
    },
    ...SECRET_LETTERS.filter((l) => unlockedLetters[l.id]).map((l) => ({
      id: `vault-${l.id}`,
      name: `${l.number} · ${l.title}`,
      category: 'Mật thư tri thức',
      source: 'Cảnh 2 · Nhà Kho Bí Ẩn',
      description: l.points[0] || l.quote,
      icon: 'scroll' as const,
      tone: 'emerald' as const,
    })),
    ...(kettleCleaned
      ? [
          {
            id: 'vinegar-used',
            name: 'Giấm ăn (CH₃COOH)',
            category: 'Dung dịch tẩy cặn',
            source: 'Cảnh 3 · Quầy Pha Chế',
            description:
              'Đã dùng phản ứng CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O tẩy sạch bình đun cho Bác Mice.',
            icon: 'flask' as const,
            tone: 'emerald' as const,
          },
        ]
      : []),
    ...(inventory.includes('Găng Tay Bảo Hộ')
      ? [
          {
            id: 'safety-gloves',
            name: 'Găng Tay Bảo Hộ',
            category: 'Trang bị phòng thí nghiệm',
            source: 'Cảnh 3 · Quà của Bà Natri',
            description:
              'Trang bị bảo vệ tay an toàn khi thao tác pha chế và thực hành thí nghiệm axit.',
            icon: 'shield' as const,
            tone: 'amber' as const,
          },
        ]
      : []),
    ...(stomachHealed
      ? [
          {
            id: 'customer-thank',
            name: 'Thiệp Cảm Ơn Vị Khách',
            category: 'Kỷ vật quán cà phê',
            source: 'Cảnh 4 · Quầy Pha Chế Buổi Chiều',
            description:
              `Cô gái trẻ tặng lại ${lowerPlayerName} sau khi được giúp trung hòa lượng axit dạ dày dư bằng NaHCO₃.`,
            icon: 'heart' as const,
            tone: 'rose' as const,
          },
        ]
      : []),
    ...(inventory.includes('Chìa Khóa Cầu Vồng')
      ? [
          {
            id: 'rainbow-key',
            name: 'Chìa Khóa Cầu Vồng',
            category: 'Bảo vật mở khóa kĩ năng',
            source: 'Cảnh 6 · Thử Thách Sáng Mai',
            description:
              `Kết tinh từ 4 mật thư buổi sáng cùng +5 điểm tri thức (cộng dồn từ ${Math.max(0, knowledge - 5)}% lên ${knowledge}%) và 10 đồng vàng của Bà Natri.`,
            icon: 'key' as const,
            tone: 'indigo' as const,
          },
        ]
      : []),
  ];

  const handleOpenBackpack = () => {
    if (sfxEnabled) playMailboxClickSound();
    setBackpackOpen(true);
  };

  return (
    <section
      id="vuong-quoc-axit"
      className="max-w-7xl mx-auto px-6 pb-16"
    >
      {showFireworks && (
        <FireworksCelebration
          playerName={playerName}
          onComplete={() => setShowFireworks(false)}
        />
      )}
      <div className="relative bg-gradient-to-b from-white to-sky-50/35 border border-sky-200 shadow-sm rounded-xl p-5 sm:p-8 pb-32 sm:pb-28">
        {showTutorial && (
          <AcidKingdomTutorialOverlay
            boySpriteUrl={boySpriteUrl}
            playerName={playerName}
            onDismiss={dismissTutorial}
          />
        )}
        {/* Header & Live Adventure HUD */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sky-200/80">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-1.5">
              Vương Quốc Axit · Trải nghiệm nhập vai 2D Pixel cùng Mèo Dẫn Đường & Bà Natri
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
              Quán Cà Phê Kỳ Diệu & Kho Báu 5 Lá Mật Thư Acid
            </h2>
          </div>

          {/* Clean Unboxed RPG Inventory / Progress Telemetry */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <button
              type="button"
              onClick={handleOpenBackpack}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 hover:bg-amber-100 font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Backpack className="w-4 h-4 text-amber-700" />
              <span>Balo</span>
              <span className="text-amber-400" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-amber-800 tabular-nums">
                {gold} xu · {backpackItems.length} món
              </span>
            </button>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-amber-700 font-semibold tabular-nums">
              <Coins className="w-4 h-4 text-amber-500" />
              <span>{gold} Tiền Vàng</span>
            </div>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-indigo-700 font-semibold tabular-nums">
              <Trophy className="w-4 h-4 text-indigo-600" />
              <span>Điểm: {challengePoints}</span>
            </div>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={handleOpenBackpack}
              title="Nhấn để xem các vật phẩm trong Chương đã thu thập"
              className="flex items-center gap-1.5 text-sky-700 hover:text-sky-900 font-semibold tabular-nums cursor-pointer transition-colors"
            >
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>Chương đã thu thập: 1 ({backpackItems.length} vật phẩm)</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-emerald-700 font-semibold tabular-nums">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Tri thức: {knowledge}%</span>
            </div>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-sky-700 font-semibold tabular-nums">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>Mật thư: {unlockedCount}/5</span>
            </div>
            <button
              type="button"
              onClick={() => setSfxEnabled((v) => !v)}
              aria-label={sfxEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                sfxEnabled
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>{sfxEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowTutorial(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Hướng dẫn</span>
            </button>
            <button
              type="button"
              onClick={resetAdventureToStart}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Chơi lại</span>
            </button>
            {onChangePlayerName && (
              <button
                type="button"
                onClick={() => setShowNameEditor((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  hasCustomName
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    : 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100'
                }`}
              >
                {hasCustomName ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Nhân vật: {playerName}</span>
                    <Pencil className="w-3 h-3 text-emerald-700" />
                  </>
                ) : (
                  <>
                    <Pencil className="w-3.5 h-3.5 text-sky-600" />
                    <span>Đặt tên nhân vật</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {showNameEditor && onChangePlayerName && (
          <div className="mt-4">
            <SystemAwakeningNameCard
              compact
              playerName={playerName}
              onConfirmName={(name) => {
                onChangePlayerName(name);
                if (sfxEnabled) playSuccessChimeSound();
                triggerAppScreenShake('celebrate');
                setShowNameEditor(false);
              }}
            />
          </div>
        )}

        {/* Clickable Quick Balo Summary Strip */}
        <button
          type="button"
          onClick={handleOpenBackpack}
          className="mt-4 w-full text-left flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700 bg-amber-50/70 hover:bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 transition-colors cursor-pointer"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold text-amber-900 inline-flex items-center gap-1.5">
              <Backpack className="w-4 h-4 text-amber-700" />
              Balo của {displayPlayerName}:
            </span>
            <span className="font-mono font-bold text-amber-800">{gold} Tiền Vàng</span>
            <span className="text-amber-400" aria-hidden="true">·</span>
            {backpackItems.slice(0, 4).map((item, idx) => (
              <React.Fragment key={item.id}>
                {idx > 0 && <span className="text-amber-400" aria-hidden="true">·</span>}
                <span className="font-medium text-slate-800">{item.name}</span>
              </React.Fragment>
            ))}
            {backpackItems.length > 4 && (
              <span className="text-amber-700 font-medium">
                +{backpackItems.length - 4} món khác
              </span>
            )}
          </div>
          <span className="font-semibold text-amber-800 whitespace-nowrap">
            Nhấn để mở balo →
          </span>
        </button>

        {/* Scene Navigation Stepper */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-sky-50 rounded-lg border border-sky-200 w-fit">
          {SCENE_LABELS.map((tab) => {
            const active = scene === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setScene(tab.id);
                  if (tab.id === 'morning-challenge') {
                    setMorningStage('quiz');
                  }
                }}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ============================================================
            SCENE 1: QUÁN CÀ PHÊ KỲ DIỆU & BÀ NATRI + BÁC MICE
           ============================================================ */}
        {scene === 'natri-cafe' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[320px]">
              <img
                src={PIXEL_BACKDROPS.natriCafe}
                alt="Quán cà phê cổ kính ấm cúng của Bà Natri (Na) với dụng cụ pha chế thủy tinh phát sáng và Bác Mice"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {/* Guided sign + illuminated archway pointing into the Storage Room */}
              {cafeStep === CAFE_DIALOGUES.length - 1 && (
                <>
                  <div className="absolute left-[66.5%] top-[28%] w-[12%] h-[22%] rounded-t-full border-2 border-emerald-400 bg-emerald-400/15 animate-pulse pointer-events-none" />
                  <button
                    type="button"
                    onClick={handleGuidedEnterStorage}
                    className="absolute left-[61.5%] top-[16%] px-2.5 py-1 bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-mono font-bold rounded border-2 border-emerald-300 shadow-lg cursor-pointer whitespace-nowrap animate-bounce"
                  >
                    Hướng dẫn: Vào Nhà Kho ↓
                  </button>
                </>
              )}

              {/* Live face-to-face characters standing across the counter interacting with Grandma Bà Natri & Bác Mice */}
              {catSpriteUrl && (
                <div
                  className={`absolute pointer-events-none transition-all duration-700 ease-in-out ${
                    walkingToStorage
                      ? 'left-[64%] bottom-[41%] w-[6%] opacity-25'
                      : 'left-[32.5%] bottom-[12%] w-[9%] opacity-100'
                  }`}
                >
                  {!walkingToStorage && CAFE_DIALOGUES[cafeStep].speaker === 'Mèo Dẫn Đường' && (
                    <div className="mb-1 px-1.5 py-0.5 bg-amber-500 text-white text-[10px] font-mono font-bold rounded text-center whitespace-nowrap animate-bounce">
                      Meow 💬
                    </div>
                  )}
                  <img
                    src={catSpriteUrl}
                    alt="Mèo Dẫn Đường"
                    className={`w-full h-auto drop-shadow-md ${
                      walkingToStorage
                        ? 'animate-char-walk'
                        : CAFE_DIALOGUES[cafeStep].speaker === 'Mèo Dẫn Đường'
                        ? 'animate-char-speak'
                        : 'animate-char-idle'
                    }`}
                  />
                  {walkingToStorage && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -left-2 w-3 h-3 rounded-full bg-amber-100/80 animate-dust-puff"
                    />
                  )}
                </div>
              )}

              {boySpriteUrl && (
                <div
                  className={`absolute pointer-events-none transition-all duration-700 ease-in-out ${
                    walkingToStorage
                      ? 'left-[68%] bottom-[42%] w-[8%] opacity-20'
                      : 'left-[42%] bottom-[12%] w-[13.5%] opacity-100'
                  }`}
                >
                  {!walkingToStorage &&
                    isProtagonistSpeaker(CAFE_DIALOGUES[cafeStep].speaker, playerName) && (
                      <div className="mb-1 px-1.5 py-0.5 bg-sky-600 text-white text-[10px] font-mono font-bold rounded text-center whitespace-nowrap animate-bounce">
                        {displayPlayerName} 💬
                      </div>
                    )}
                  <img
                    src={boySpriteUrl}
                    alt={`${displayPlayerName} nhân vật chính đứng nói chuyện với Bà Natri`}
                    className={`w-full h-auto drop-shadow-md ${
                      walkingToStorage
                        ? 'animate-char-walk'
                        : isProtagonistSpeaker(CAFE_DIALOGUES[cafeStep].speaker, playerName)
                        ? 'animate-char-speak'
                        : 'animate-char-idle'
                    }`}
                  />
                  {!walkingToStorage && (
                    <button
                      type="button"
                      onClick={handleOpenBackpack}
                      title={`Mở balo của ${displayPlayerName}`}
                      aria-label={`Mở balo trên người ${displayPlayerName}`}
                      className="pointer-events-auto absolute -left-3 top-[38%] inline-flex items-center gap-1 px-1.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-200 shadow-md text-[10px] font-mono font-bold cursor-pointer transition-transform hover:scale-105"
                    >
                      <Backpack className="w-3 h-3 shrink-0" />
                      <span>Balo</span>
                    </button>
                  )}
                  {walkingToStorage && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -left-3 w-3.5 h-3.5 rounded-full bg-amber-100/85 animate-dust-puff"
                    />
                  )}
                </div>
              )}

              {/* Bác Mice walks smoothly in from the open right wooden door starting at step 6 (cafeStep >= 5) */}
              {miceSpriteUrl && (
                <div
                  className={`absolute pointer-events-none transition-all duration-700 ease-out ${
                    cafeStep >= 5
                      ? 'left-[57.5%] bottom-[10%] w-[24.5%] opacity-100 scale-100'
                      : 'left-[89%] bottom-[32%] w-[13%] opacity-0 scale-75'
                  }`}
                >
                  {CAFE_DIALOGUES[cafeStep].speaker === 'Bác Mice' && (
                    <div className="mb-1 px-2 py-0.5 bg-amber-700 text-white text-[11px] font-mono font-bold rounded border border-amber-300 text-center whitespace-nowrap shadow animate-bounce">
                      Bác Mice 💬
                    </div>
                  )}
                  <img
                    src={miceSpriteUrl}
                    alt="Bác Mice xách bình đun siêu tốc bước từ cửa ngoài vào quán"
                    className={`w-full h-auto drop-shadow-lg ${
                      miceWalkingIn
                        ? 'animate-char-walk'
                        : CAFE_DIALOGUES[cafeStep].speaker === 'Bác Mice'
                        ? 'animate-char-speak'
                        : 'animate-char-idle'
                    }`}
                  />
                  {miceWalkingIn && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-amber-100/85 animate-dust-puff"
                    />
                  )}
                </div>
              )}

              {CAFE_DIALOGUES[cafeStep].speaker.startsWith('Bà Natri') && (
                <div className="absolute left-[18%] top-[20%] px-2 py-0.5 bg-emerald-600 text-white text-[11px] font-mono font-bold rounded border border-white shadow animate-bounce">
                  Bà Natri (Na) 💬
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 pt-14 text-white">
                <p className="text-xs font-mono text-emerald-300">
                  CẢNH 2 · QUÁN CÀ PHÊ KỲ DIỆU (BÀ NATRI - Na)
                </p>
                <p className="text-sm text-white/95 mt-1">
                  {walkingToStorage
                    ? `${displayPlayerName} và Mèo Dẫn Đường đang bước qua lối cửa vòm tiến vào Nhà Kho Bí Ẩn...`
                    : cafeStep >= 5
                    ? 'Bác Mice vừa bước từ cửa ngoài vào quán cùng chiếc bình đun bị đóng cặn trắng CaCO₃.'
                    : `${displayPlayerName} cùng Mèo Dẫn Đường đứng trước quầy trò chuyện trực tiếp với Bà Natri.`}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-sky-50/45 border border-sky-200 rounded-xl p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Hội thoại dẫn nhập</span>
                  <span className="font-mono tabular-nums">
                    {cafeStep + 1} / {CAFE_DIALOGUES.length}
                  </span>
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-2">
                  <p className="text-xs font-bold text-emerald-700">
                    {isProtagonistSpeaker(CAFE_DIALOGUES[cafeStep].speaker, playerName)
                      ? displayPlayerName
                      : CAFE_DIALOGUES[cafeStep].speaker}
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {personalizeAwakenedText(CAFE_DIALOGUES[cafeStep].text, playerName)}
                  </p>
                </div>

                {cafeStep === CAFE_DIALOGUES.length - 1 && (
                  <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 space-y-1.5">
                    <p className="font-mono text-xs font-bold text-emerald-800">
                      [NHIỆM VỤ KÍCH HOẠT]: Tìm Mẹo Tẩy Cặn Bình Đun Cho Bác Mice
                    </p>
                    <ul className="text-xs text-slate-700 leading-relaxed space-y-0.5">
                      <li>1. Đi qua cửa vòm xuống Nhà Kho Bí Ẩn.</li>
                      <li>2. Mở 5 Lá Mật Thư giới thiệu kiến thức về Acid.</li>
                      <li>3. Tẩy sạch bình cho Bác Mice.</li>
                    </ul>
                    <p className="font-mono text-xs font-semibold text-emerald-700 pt-0.5">
                      Ghi nhận: Lời cảm ơn từ Bác Mice & Bà Natri (chưa thưởng điểm tri thức)
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={cafeStep === 0 || walkingToStorage}
                  onClick={() => setCafeStep((s) => Math.max(0, s - 1))}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-white disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Câu trước
                </button>

                {cafeStep < CAFE_DIALOGUES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCafeStep((s) => s + 1)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Tiếp tục</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={walkingToStorage}
                    onClick={handleGuidedEnterStorage}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-70 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{walkingToStorage ? 'Đang bước vào Nhà Kho...' : 'Đi theo hướng dẫn vào Nhà Kho'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 2: NHÀ KHO BÍ ẨN — 5 HOTSPOTS & 5 PUZZLES
           ============================================================ */}
        {scene === 'storage-vault' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Storage Map */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-950">
                <img
                  src={PIXEL_BACKDROPS.storageVault}
                  alt="Nhà kho bí ẩn của quán cà phê với 5 vật phẩm cất giấu mật thư Acid"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />

                {/* Interactive Glowing Letterboxes ("Thùng Mật Thư 1..5") */}
                {SECRET_LETTERS.map((letter, idx) => {
                  const unlocked = unlockedLetters[letter.id];
                  const active = selectedSpot === letter.id;
                  const nextLockedId = SECRET_LETTERS.find((l) => !unlockedLetters[l.id])?.id;
                  const isCursorTarget = nextLockedId === letter.id && !active;
                  return (
                    <button
                      key={letter.id}
                      type="button"
                      onClick={() => {
                        setSelectedSpot(letter.id);
                        walkBoyToLetter(letter.xPct, letter.yPct);
                        if (unlocked) {
                          setJustUnlockedLetterId(null);
                          setPoppedLetter(letter.id);
                          if (sfxEnabled) playKnowledgeLetterAppearSound();
                        } else if (sfxEnabled) {
                          playMailboxClickSound();
                        }
                      }}
                      style={{ left: `${letter.xPct}%`, top: `${letter.yPct}%` }}
                      aria-label={`${letter.number}: ${letter.hidingSpot}`}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                        unlocked
                          ? 'bg-emerald-600 text-white border-white shadow-md'
                          : active
                          ? 'bg-amber-400 text-slate-950 border-white scale-115 shadow-[0_0_20px_rgba(251,191,36,0.9)]'
                          : 'bg-slate-900/95 text-amber-300 border-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.55)] animate-pulse hover:scale-110'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{unlocked ? '✓' : idx + 1}</span>
                      {(isCursorTarget || active) && !unlocked && (
                        <span className="pointer-events-none absolute -bottom-5 -right-4 flex items-center gap-0.5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] animate-bounce">
                          <MousePointerClick className="w-5 h-5 fill-white text-slate-950" />
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Playable Boy Character walking inside the Storage Vault */}
                {boySpriteUrl && (
                  <div
                    style={{
                      left: `${boyVaultPos.x}%`,
                      top: `${boyVaultPos.y}%`,
                    }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-full w-[12%] transition-all duration-500 ease-out z-10"
                  >
                    <img
                      src={boySpriteUrl}
                      alt={`${displayPlayerName} di chuyển trong Nhà Kho Bí Ẩn`}
                      className={`w-full h-auto drop-shadow-lg ${
                        boyVaultWalking ? 'animate-char-walk' : 'animate-char-idle'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={handleOpenBackpack}
                      title={`Mở balo của ${displayPlayerName}`}
                      aria-label={`Mở balo trên người ${displayPlayerName}`}
                      className="pointer-events-auto absolute -left-3 top-[38%] inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-200 shadow-md text-[10px] font-mono font-bold cursor-pointer transition-transform hover:scale-105"
                    >
                      <Backpack className="w-3 h-3 shrink-0" />
                      <span>Balo</span>
                    </button>
                    {boyVaultWalking && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-1 w-3.5 h-3.5 rounded-full bg-amber-100/85 animate-dust-puff"
                      />
                    )}
                  </div>
                )}

                {/* Compact On-screen Directional Pad (D-pad) for mouse/touch + Arrow key hint */}
                <div className="absolute right-3 bottom-3 z-20 flex flex-col items-center gap-1 p-1.5 rounded-lg bg-slate-950/80 border border-slate-700/80 backdrop-blur-xs">
                  <button
                    type="button"
                    aria-label="Di chuyển lên"
                    onClick={() => moveBoyInVault(0, -6)}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Di chuyển sang trái"
                      onClick={() => moveBoyInVault(-6, 0)}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 flex items-center justify-center cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Di chuyển xuống"
                      onClick={() => moveBoyInVault(0, 6)}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 flex items-center justify-center cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Di chuyển sang phải"
                      onClick={() => moveBoyInVault(6, 0)}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 flex items-center justify-center cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="absolute left-3 top-3 px-3 py-1.5 rounded-lg bg-slate-950/85 border border-amber-400/50 text-[11px] font-mono text-amber-200 flex items-center gap-1.5 pointer-events-none">
                  <MousePointerClick className="w-3.5 h-3.5 text-amber-300" />
                  <span>Dùng ↑ ↓ ← → hoặc nhấp Thùng Mật Thư (1–5) để thu thập</span>
                </div>
              </div>

              {/* Quick Selector Strip below map */}
              <div className="flex flex-wrap items-center gap-2">
                {SECRET_LETTERS.map((letter, idx) => {
                  const unlocked = unlockedLetters[letter.id];
                  const active = selectedSpot === letter.id;
                  return (
                    <button
                      key={letter.id}
                      type="button"
                      onClick={() => {
                        setSelectedSpot(letter.id);
                        if (unlocked) {
                          if (sfxEnabled) playKnowledgeLetterAppearSound();
                        } else if (sfxEnabled) {
                          playMailboxClickSound();
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                          : unlocked
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      {unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-amber-600" />
                      )}
                      <span>
                        {idx + 1}. {letter.hidingSpot.split(' ')[0]} {letter.hidingSpot.split(' ')[1]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Puzzle / Unlocked Parchment Deck */}
            <div className="lg:col-span-5 bg-sky-50/45 border border-sky-200 rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-mono text-emerald-700 font-semibold">
                  {activeLetter.number} · {activeLetter.hidingSpot}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                  {activeLetter.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{activeLetter.paperStyle}</p>
              </div>

              {!unlockedLetters[activeLetter.id] ? (
                <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-4">
                  {/* Puzzle 1: Brass Music Box Gears */}
                  {activeLetter.id === 'letter-1' && (
                    <>
                      <p className="text-sm text-slate-700">
                        Xoay 3 bánh răng đồng về đúng hướng <strong>0° (Thẳng đứng)</strong> để mở Chiếc Hộp Nhạc Cổ:
                      </p>
                      <div className="grid grid-cols-3 gap-3">
                        {(['Acidus', 'Vị chua', 'Ion H⁺'] as const).map((label, i) => {
                          const angle = gearAngles[i as 0 | 1 | 2];
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => rotateGear(i as 0 | 1 | 2)}
                              className={`p-3 rounded-lg border text-center cursor-pointer transition-colors ${
                                angle === 0
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                  : 'bg-amber-50/70 border-amber-200 text-slate-800 hover:bg-amber-100/70'
                              }`}
                            >
                              <RotateCw
                                className="w-6 h-6 mx-auto text-amber-600 transition-transform"
                                style={{ transform: `rotate(${angle}deg)` }}
                              />
                              <p className="text-xs font-semibold mt-1.5">{label}</p>
                              <p className="font-mono text-[11px] tabular-nums">{angle}°</p>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* Puzzle 2: Distillation Lever Slider */}
                  {activeLetter.id === 'letter-2' && (
                    <>
                      <p className="text-sm text-slate-700">
                        Kéo cần gạt chưng cất đến <strong>100%</strong> để áp suất hơi đẩy cuộn mật thư ra khỏi ống thủy tinh:
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-mono tabular-nums text-slate-600">
                          <span>Áp suất cần gạt</span>
                          <span>{distillPull}%</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={distillPull}
                          onChange={(e) => handleDistillChange(Number(e.target.value))}
                          className="w-full science-slider"
                        />
                      </div>
                    </>
                  )}

                  {/* Puzzle 3: Purple Litmus Chest Lock */}
                  {activeLetter.id === 'letter-3' && (
                    <>
                      <p className="text-sm text-slate-700">
                        Chọn đúng lọ dung dịch Acid nhỏ lên <strong>mẫu Quỳ Tím</strong> trên ổ khóa (làm quỳ hóa đỏ) để mở rương gỗ:
                      </p>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-100 border border-slate-200">
                        <div
                          className={`w-10 h-6 rounded border ${
                            litmusRed ? 'bg-red-500 border-red-600' : 'bg-purple-600 border-purple-700'
                          }`}
                        />
                        <span className="text-xs font-medium text-slate-700">
                          {litmusRed ? 'Giấy quỳ đã hóa ĐỎ!' : 'Giấy quỳ tím trên khóa rương'}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => handleLitmusPour('water')}
                          className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer"
                        >
                          Nước cất (H₂O)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLitmusPour('hcl')}
                          className="px-3 py-2 text-xs font-medium rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer"
                        >
                          Dung dịch HCl
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLitmusPour('soap')}
                          className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer"
                        >
                          Kiềm (NaOH)
                        </button>
                      </div>
                      {litmusFeedback && (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-amber-800">{litmusFeedback}</p>
                          {!litmusRed && (
                            <button
                              type="button"
                              onClick={() =>
                                setReviewLetter({
                                  id: 'letter-3',
                                  reason: 'Hãy đọc gợi ý dưới đây để tự chọn lại dung dịch có tính acid.',
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer shrink-0"
                            >
                              <ScrollText className="w-3 h-3" />
                              <span>Xem gợi ý Mật Thư 3</span>
                            </button>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {/* Puzzle 4: Ancient Health & Engineering Tome */}
                  {activeLetter.id === 'letter-4' && (
                    <>
                      <p className="text-sm text-slate-700">
                        Mật thư kẹp giữa Cuốn Sách Cổ Về Sức Khỏe & Chế Tạo trên kệ gỗ. Hãy lật trang sách để lấy lá thư!
                      </p>
                      <button
                        type="button"
                        onClick={() => unlockLetter('letter-4')}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Lật mở Cuốn Sách Cổ</span>
                      </button>
                    </>
                  )}

                  {/* Puzzle 5: Copper Kettle Lid */}
                  {activeLetter.id === 'letter-5' && (
                    <>
                      <p className="text-sm text-slate-700">
                        Chiếc Bình Đun Trà Cổ Bằng Đồng ở góc kho đang đậy kín nắp. Hãy mở nắp bình để lấy mật thư bí mật giúp Bác Mice!
                      </p>
                      <button
                        type="button"
                        onClick={() => unlockLetter('letter-5')}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4" />
                        <span>Mở nắp Bình Đun Bằng Đồng</span>
                      </button>
                    </>
                  )}
                </div>
              ) : (
                /* Unlocked Scroll Content with Live Video & Illustration Switcher + Radiant Glow */
                <div key={activeLetter.id} className="relative animate-letter-pop">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-amber-300/55 via-emerald-300/40 to-amber-400/55 blur-md animate-letter-aura"
                  />
                  <div className="relative p-4 sm:p-5 rounded-xl bg-amber-50/95 border-2 border-amber-400 animate-letter-glow space-y-3.5">
                    <div className="flex items-center gap-1.5 bg-amber-100 p-1 rounded-lg border border-amber-300">
                      <button
                        type="button"
                        onClick={() => setLetterVisualMode('video')}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                          letterVisualMode === 'video'
                            ? 'bg-slate-900 text-emerald-300 shadow-sm'
                            : 'text-amber-900 hover:bg-amber-200/70'
                        }`}
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>Video minh họa</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLetterVisualMode('image')}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                          letterVisualMode === 'image'
                            ? 'bg-amber-700 text-white shadow-sm'
                            : 'text-amber-900 hover:bg-amber-200/70'
                        }`}
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Tranh pixel</span>
                      </button>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-amber-300 bg-slate-950">
                      {letterVisualMode === 'video' ? (
                        <SecretLetterMotionPreview
                          letterIndex={(Number(activeLetter.id.split('-')[1]) - 1) as SecretLetterIndex}
                        />
                      ) : (
                        <img
                          src={activeLetter.imageSrc}
                          alt={`Minh họa ${activeLetter.number}`}
                          referrerPolicy="no-referrer"
                          className="w-full aspect-[4/3] object-cover block"
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-base italic text-amber-900 font-semibold">
                        {activeLetter.quote}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setJustUnlockedLetterId(null);
                          setPoppedLetter(activeLetter.id);
                          if (sfxEnabled) playKnowledgeLetterAppearSound();
                        }}
                        className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 cursor-pointer shrink-0"
                      >
                        Mở Bảng Lớn
                      </button>
                    </div>
                    <SecretLetterVisualBoard letterId={activeLetter.id} />
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600 tabular-nums">
                  Đã mở {unlockedCount} / 5 mật thư
                </span>
                <button
                  type="button"
                  disabled={unlockedCount < 5}
                  onClick={() => setScene('kettle-reward')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Ra Quầy Pha Chế Chọn Nguyên Liệu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 3: RA QUẦY PHA CHẾ CHỌN GIẤM & BÁC MICE ĐỔ GIẤM TẨY CẶN
           ============================================================ */}
        {scene === 'kettle-reward' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-gradient-to-br from-sky-50 via-white to-amber-50/60 rounded-xl p-6 text-slate-900 flex flex-col justify-between border-2 border-sky-200 space-y-5">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-700">
                  QUẦY PHA CHẾ · ĐÚC KẾT TRI THỨC & TẨY CẶN CaCO₃
                </p>
                <h3 className="font-display text-2xl font-bold mt-2 text-slate-900">
                  {kettleCleaned
                    ? `${displayPlayerName} đổ giấm ăn hòa tan sạch cặn!`
                    : 'Chọn nguyên liệu trên Quầy Pha Chế cho Bác Mice'}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {kettleCleaned
                    ? `${displayPlayerName} trực tiếp đổ giấm vào bình — bọt khí CO₂↑ sủi lên hòa tan sạch lớp cặn trắng CaCO₃ trước niềm vui sướng của Bác Mice!`
                    : 'Đúc kết từ Mật Thư 1–5: Nhấp trực tiếp vào vật phẩm trên Quầy Pha Chế để tẩy sạch cặn đá vôi CaCO₃ trong bình đun của Bác Mice.'}
                </p>
              </div>

              {kettleCleaned ? (
                <div className="relative rounded-xl overflow-hidden border-2 border-emerald-400/70 bg-slate-950">
                  <img
                    src={PIXEL_BACKDROPS.miceVinegarKettle}
                    alt={`${displayPlayerName} mặc áo sơ mi trắng đeo khăn quàng đỏ đổ giấm ăn vào bình đun sủi bọt CO2 hòa tan sạch cặn CaCO3 trước niềm vui sướng của Bác Mice và Bà Natri`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  {/* Live fizzy CO2↑ bubbles & golden reaction sparkles rising over the kettle */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    {[
                      { left: '47%', top: '62%', delay: '0s', size: 'w-2.5 h-2.5' },
                      { left: '50%', top: '60%', delay: '0.28s', size: 'w-3 h-3' },
                      { left: '53%', top: '64%', delay: '0.55s', size: 'w-2 h-2' },
                      { left: '48.5%', top: '58%', delay: '0.82s', size: 'w-3 h-3' },
                      { left: '51.5%', top: '61%', delay: '1.08s', size: 'w-2.5 h-2.5' },
                    ].map((b, idx) => (
                      <span
                        key={idx}
                        style={{ left: b.left, top: b.top, animationDelay: b.delay }}
                        className={`absolute ${b.size} rounded-full bg-sky-200/90 border border-white shadow animate-fizz-bubble`}
                      />
                    ))}
                    <div className="absolute left-[38%] top-[18%] px-2.5 py-1 rounded bg-emerald-700/90 border border-emerald-300 text-[11px] font-mono font-bold text-white shadow animate-bounce">
                      CO₂↑ Sủi bọt tẩy sạch cặn!
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                  <img
                    src={PIXEL_BACKDROPS.barChooseVinegar}
                    alt={`${displayPlayerName} mặc áo sơ mi trắng đeo khăn quàng đỏ đứng tại quầy pha chế lựa chọn giữa chai giấm ăn, chai siro dâu, cốc nước lọc, chai dầu ăn và hũ đường`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  {/* Direct clickable labels neatly above the 5 illustrated items + invisible bottle hitboxes below */}
                  {[
                    { id: 'vinegar' as const, label: 'Giấm ăn', left: '38.2%', top: '26%' },
                    { id: 'syrup' as const, label: 'Siro dâu', left: '51.0%', top: '20%' },
                    { id: 'water' as const, label: 'Nước lọc', left: '63.5%', top: '31%' },
                    { id: 'oil' as const, label: 'Dầu ăn', left: '76.5%', top: '22%' },
                    { id: 'sugar' as const, label: 'Đường cát', left: '88.8%', top: '33%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleApplyKettleCleaner(item.id)}
                      style={{ left: item.left, top: item.top }}
                      aria-label={`Chọn ${item.label} trên quầy pha chế`}
                      className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                    >
                      <span className="px-2 py-0.5 bg-[#0F172A]/90 group-hover:bg-amber-600 text-slate-100 font-mono text-[10px] font-bold border-2 border-slate-400 group-hover:border-amber-200 shadow whitespace-nowrap transition-colors">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="mt-1 w-10 sm:w-12 h-16 sm:h-24 bg-transparent" />
                    </button>
                  ))}
                </div>
              )}

              {!kettleCleaned ? (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                    <MousePointerClick className="w-4 h-4 text-emerald-600" />
                    <span>Nhấp trực tiếp vào vật phẩm trên hình hoặc chọn bên dưới:</span>
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleApplyKettleCleaner('vinegar')}
                      className="px-3 py-2.5 text-xs font-semibold rounded-lg bg-white text-slate-800 hover:bg-sky-50 border border-sky-300 shadow-xs cursor-pointer transition-colors"
                    >
                      Giấm ăn
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKettleCleaner('syrup')}
                      className="px-3 py-2.5 text-xs font-semibold rounded-lg bg-white text-slate-800 hover:bg-sky-50 border border-sky-300 shadow-xs cursor-pointer transition-colors"
                    >
                      Siro dâu
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKettleCleaner('water')}
                      className="px-3 py-2.5 text-xs font-semibold rounded-lg bg-white text-slate-800 hover:bg-sky-50 border border-sky-300 shadow-xs cursor-pointer transition-colors"
                    >
                      Nước lọc
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKettleCleaner('oil')}
                      className="px-3 py-2.5 text-xs font-semibold rounded-lg bg-white text-slate-800 hover:bg-sky-50 border border-sky-300 shadow-xs cursor-pointer transition-colors"
                    >
                      Dầu ăn
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKettleCleaner('sugar')}
                      className="px-3 py-2.5 text-xs font-semibold rounded-lg bg-white text-slate-800 hover:bg-sky-50 border border-sky-300 shadow-xs cursor-pointer transition-colors"
                    >
                      Đường cát
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-medium text-emerald-900">
                  {kettleMessage}
                </div>
              )}

              {!kettleCleaned && kettleMessage && (
                <div className="mt-1 p-3 rounded-lg bg-red-50 border border-red-300 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-red-900 flex-1 min-w-[200px]">{kettleMessage}</p>
                  <button
                    type="button"
                    onClick={() =>
                      setReviewLetter({
                        id: 'letter-5',
                        reason: 'Hãy đọc gợi ý dưới đây để tự chọn lại dung dịch phù hợp tẩy cặn CaCO₃.',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer shrink-0"
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    <span>Xem gợi ý Mật Thư 5</span>
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 bg-sky-50/45 border border-sky-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white border border-slate-200">
                  <p className="text-xs font-bold text-amber-700 mb-1">Bác Mice</p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {kettleCleaned
                      ? `"Cảm ơn ${lowerPlayerName}, cảm ơn vì đã giúp đỡ."`
                      : '"Bác đã thử cạo mà không ăn thua... Cháu nhớ lại Mật Thư 5 xem có chất acid tự nhiên nào hòa tan được CaCO₃ không nhé!"'}
                  </p>
                </div>

                {kettleCleaned && (
                  <>
                    <div className="p-4 rounded-lg bg-white border border-slate-200">
                      <p className="text-xs font-bold text-emerald-700 mb-1">
                        Bà Natri (Na)
                      </p>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {hasCustomName
                          ? `"Cảm ơn ${playerName.trim()} đã giúp đỡ quán cà phê của bà!"`
                          : '"Cảm ơn cháu đã giúp đỡ quán cà phê của bà!"'}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-sky-50/80 border border-sky-200">
                      <p className="text-xs font-bold text-sky-700 mb-1">
                        {displayPlayerName}
                      </p>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        "Dạ không có gì ạ!"
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 space-y-2">
                      <p className="font-mono text-xs font-bold text-amber-900">
                        [QUÀ CẢM ƠN TỪ BÁC MICE & BÀ NATRI]
                      </p>
                      <ul className="text-xs sm:text-sm text-slate-800 space-y-1">
                        <li>• Lời cảm ơn chân thành từ Bác Mice & Bà Natri (Bác Mice không thưởng điểm tri thức)</li>
                        <li>• Găng Tay Bảo Hộ (Dùng khi tiếp xúc hóa chất mạnh)</li>
                      </ul>
                      {!miceRewardClaimed ? (
                        <button
                          type="button"
                          onClick={handleClaimMiceReward}
                          className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
                        >
                          <Award className="w-4 h-4" />
                          <span>Nhận Quà Cảm Ơn & Găng Tay</span>
                        </button>
                      ) : (
                        <p className="text-xs font-semibold text-emerald-700 pt-1">
                          ✓ Đã nhận lời cảm ơn & Găng Tay Bảo Hộ (Điểm tri thức giữ nguyên {knowledge}%)!
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  disabled={!kettleCleaned}
                  onClick={() => setScene('afternoon-lemonade')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs disabled:opacity-45 cursor-pointer"
                >
                  <span>Sang Buổi Chiều · Pha Nước Dâu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 4 (CẢNH 5): BUỔI CHIỀU — PHA CHANH DRAG & DROP + ĐAU DẠ DÀY
           ============================================================ */}
        {scene === 'afternoon-lemonade' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div
              className={`lg:col-span-6 relative rounded-xl overflow-hidden border bg-slate-900 min-h-[340px] transition-colors ${
                lemonadeServed && !stomachHealed && (!inKitchenShelf || guestFacePurple)
                  ? 'animate-screen-shake border-rose-400 shadow-[0_0_24px_rgba(244,63,94,0.22)]'
                  : 'border-slate-200'
              }`}
            >
              {!lemonadeServed && !cupStirred ? (
                <>
                  {/* Phase 4A: Young woman steps right in through the open main door of Bà Natri's cafe */}
                  <img
                    src={PIXEL_BACKDROPS.natriCafe}
                    alt="Cô gái trẻ bước qua cửa chính vào Quán Cà Phê Kỳ Diệu của Bà Natri"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Sunlit main doorway highlight & chime indicator while walking in */}
                  <div
                    className={`absolute left-[82.5%] top-[32.5%] w-[13.5%] h-[29%] rounded-t-full border-2 pointer-events-none transition-opacity duration-500 ${
                      girlWalkingIn
                        ? 'border-amber-300 bg-amber-300/20 opacity-100 animate-pulse'
                        : 'border-amber-200/40 bg-amber-200/5 opacity-60'
                    }`}
                  />
                  {girlWalkingIn && (
                    <div className="absolute right-3 top-3 px-2.5 py-1 rounded-full bg-amber-950/90 border border-amber-300 text-amber-100 text-[11px] font-mono font-bold shadow-lg animate-bounce pointer-events-none">
                      🔔 Kính coong! Khách bước vào cửa chính...
                    </div>
                  )}

                  {/* Replay entrance animation button */}
                  <button
                    type="button"
                    onClick={replayGirlEntrance}
                    className="absolute left-3 top-3 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white border border-white/25 text-[11px] font-medium inline-flex items-center gap-1.5 shadow cursor-pointer backdrop-blur-sm"
                  >
                    <RotateCw className="w-3 h-3 text-pink-300" />
                    <span>Xem lại cảnh vào cửa</span>
                  </button>

                  <div className="absolute left-[18%] top-[20%] px-2 py-0.5 bg-emerald-600/95 text-white text-[11px] font-mono font-bold rounded border border-white shadow">
                    Bà Natri (Na)
                  </div>

                  {catSpriteUrl && (
                    <div className="absolute left-[31.5%] bottom-[13%] w-[9%] pointer-events-none">
                      <img
                        src={catSpriteUrl}
                        alt="Mèo Dẫn Đường chào đón khách mới"
                        className="w-full h-auto drop-shadow-md animate-char-idle"
                      />
                    </div>
                  )}

                  {boySpriteUrl && (
                    <div className="absolute left-[41.5%] bottom-[13%] w-[14.5%] pointer-events-none">
                      {boyBarAction === 'mix' && (
                        <div className="mb-1 px-2 py-0.5 rounded bg-rose-500 text-white text-[10px] font-mono font-bold text-center whitespace-nowrap shadow animate-bounce">
                          Đang pha nước dâu 🍓
                        </div>
                      )}
                      <img
                        src={boySpriteUrl}
                        alt={`${displayPlayerName} đứng trong Quán Cà Phê Bà Natri pha nước dâu`}
                        className={`w-full h-auto drop-shadow-md ${
                          boyBarAction === 'mix' ? 'animate-char-speak' : 'animate-char-idle'
                        }`}
                      />
                    </div>
                  )}

                  {/* Young woman walks smoothly in from the open right main wooden door just like Bác Mice */}
                  {girlSpriteUrl && (
                    <div
                      className={`absolute pointer-events-none transition-all duration-[1250ms] ease-out ${
                        girlEnteredCafe
                          ? 'left-[59%] bottom-[11%] w-[17.5%] opacity-100 scale-100'
                          : 'left-[89%] bottom-[32%] w-[10.5%] opacity-0 scale-75'
                      }`}
                    >
                      <div className="mb-1 px-2 py-0.5 bg-pink-600 text-white text-[10px] font-mono font-bold rounded border border-pink-200 text-center whitespace-nowrap shadow animate-bounce">
                        {girlWalkingIn ? 'Đang bước vào...' : 'Cô gái trẻ 💬'}
                      </div>
                      <img
                        src={girlSpriteUrl}
                        alt="Cô gái trẻ bước từ cửa chính vào quán cà phê Bà Natri"
                        className={`w-full h-auto drop-shadow-lg ${
                          girlWalkingIn ? 'animate-char-walk' : 'animate-char-speak'
                        }`}
                      />
                      {girlWalkingIn && (
                        <>
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-amber-100/90 animate-dust-puff"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 right-5 w-3 h-3 rounded-full bg-amber-200/80 animate-dust-puff"
                          />
                        </>
                      )}
                    </div>
                  )}
                </>
              ) : !lemonadeServed && cupStirred ? (
                <>
                  {/* Phase 4A-Ready: Boy carries the freshly mixed strawberry drink to the young woman */}
                  <img
                    src={PIXEL_BACKDROPS.boyServeStrawberry}
                    alt={`${displayPlayerName} bưng khay mang ly nước dâu mát lạnh ra phục vụ cô gái trẻ tại bàn`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute right-3 top-3 px-2.5 py-1 rounded-full bg-rose-600/90 border border-rose-200 text-white text-[11px] font-mono font-bold shadow animate-bounce">
                    🍓 Ly nước dâu sẵn sàng phục vụ!
                  </div>
                </>
              ) : !inKitchenShelf && !medicineDrinking && !stomachHealed ? (
                <>
                  {/* Phase 4B-Pain: Girl visibly clutching stomach in genuine pain with worried boy beside her */}
                  <img
                    src={PIXEL_BACKDROPS.girlStomachPain}
                    alt={`Cô gái trẻ ôm bụng nhăn mặt đau dạ dày thật sự bên ly nước dâu và ${lowerPlayerName} lo lắng hỏi thăm`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute right-3 top-3 px-2.5 py-1 rounded-full bg-rose-900/90 border border-rose-300 text-rose-100 text-[11px] font-bold shadow-md animate-pulse">
                    😖 Cô gái ôm bụng đau dạ dày!
                  </div>
                </>
              ) : inKitchenShelf && !medicineDrinking && !stomachHealed ? (
                <>
                  {/* Phase 4C-Select: Counter 5-item selection scene matching Bác Mice's bar scene */}
                  <img
                    src={PIXEL_BACKDROPS.barChooseStomach}
                    alt={`${displayPlayerName} đứng tại quầy pha chế chọn giữa kẹo socola, cocacola, baking soda NaHCO₃, thuốc dạ dày và siro dâu`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* 5 Direct clickable neutral labels above the illustrated items + invisible bottle hitboxes */}
                  {[
                    { id: 'candy' as const, label: 'Kẹo / Socola', left: '38.8%', top: '26%' },
                    { id: 'cola' as const, label: 'Cocacola', left: '51.2%', top: '21%' },
                    { id: 'nahco3' as const, label: 'NaHCO₃', left: '63.5%', top: '28%' },
                    { id: 'medicine' as const, label: 'Thuốc dạ dày', left: '76.5%', top: '22%' },
                    { id: 'lemon' as const, label: 'Thêm siro dâu', left: '88.8%', top: '31%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleStomachChoice(item.id)}
                      style={{ left: item.left, top: item.top }}
                      aria-label={`Chọn ${item.label} trên quầy`}
                      className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                    >
                      <span className="px-2 py-0.5 bg-[#0F172A]/90 group-hover:bg-amber-600 text-slate-100 font-mono text-[10px] font-bold border-2 border-slate-400 group-hover:border-amber-200 shadow whitespace-nowrap transition-colors">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="mt-1 w-10 sm:w-12 h-16 sm:h-24 bg-transparent" />
                    </button>
                  ))}
                </>
              ) : medicineDrinking ? (
                <>
                  {/* Phase 4C-Drink: Girl sits right at the cafe table and drinks the medicine the boy brought */}
                  <img
                    src={PIXEL_BACKDROPS.girlDrinkMedicine}
                    alt={`Cô gái trẻ ngồi ngay tại bàn gỗ trong quán cà phê và uống ly thuốc NaHCO₃ ${lowerPlayerName} mang ra`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    {[
                      { left: '46%', top: '36%', delay: '0s' },
                      { left: '53%', top: '32%', delay: '0.35s' },
                      { left: '58%', top: '40%', delay: '0.7s' },
                    ].map((s, idx) => (
                      <span
                        key={idx}
                        style={{ left: s.left, top: s.top, animationDelay: s.delay }}
                        className="absolute text-emerald-300 animate-pulse drop-shadow"
                      >
                        <Sparkles className="w-4 h-4" />
                      </span>
                    ))}
                  </div>
                  <div className="absolute right-3 top-3 px-3 py-1.5 rounded-lg bg-sky-900/90 border border-sky-300 text-sky-50 text-[11px] font-bold shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-pulse shrink-0" />
                    <span>Cô gái ngồi tại bàn uống thuốc {lowerPlayerName} đưa...</span>
                  </div>
                </>
              ) : (
                <>
                  {/* Phase 4D: Special Recovery Celebration & Thank-You right at the same cafe table */}
                  <img
                    src={PIXEL_BACKDROPS.girlThankAtTable}
                    alt={`Cô gái trẻ ngồi ngay tại bàn gỗ tươi cười chắp tay cảm ơn ${lowerPlayerName} sau khi uống thuốc và khỏi đau dạ dày`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Warm celebratory aura & rising recovery heart icons around the table */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/35 via-transparent to-rose-500/10" />
                    {[
                      { left: '44%', bottom: '44%', delay: '0s', size: 'w-5 h-5' },
                      { left: '53%', bottom: '48%', delay: '0.35s', size: 'w-4 h-4' },
                      { left: '62%', bottom: '45%', delay: '0.7s', size: 'w-6 h-6' },
                      { left: '72%', bottom: '50%', delay: '1.05s', size: 'w-4 h-4' },
                      { left: '58%', bottom: '40%', delay: '1.4s', size: 'w-5 h-5' },
                    ].map((h, idx) => (
                      <span
                        key={idx}
                        style={{ left: h.left, bottom: h.bottom, animationDelay: h.delay }}
                        className="absolute animate-heart-float drop-shadow-[0_2px_6px_rgba(244,63,94,0.6)]"
                      >
                        <Heart className={`${h.size} fill-rose-500 text-rose-100`} />
                      </span>
                    ))}
                    {[
                      { left: '42%', top: '30%', delay: '0.15s' },
                      { left: '61%', top: '25%', delay: '0.55s' },
                      { left: '78%', top: '26%', delay: '0.9s' },
                    ].map((s, idx) => (
                      <span
                        key={idx}
                        style={{ left: s.left, top: s.top, animationDelay: s.delay }}
                        className="absolute text-amber-300 animate-pulse drop-shadow"
                      >
                        <Sparkles className="w-4 h-4" />
                      </span>
                    ))}
                  </div>

                  {/* Replay Celebration Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowFireworks(true);
                      if (sfxEnabled) playRecoveryCelebrationSound();
                      triggerBoyBarAction('celebrate', 1600);
                    }}
                    className="absolute left-3 top-3 z-10 px-2.5 py-1 rounded-lg bg-slate-900/85 hover:bg-slate-900 text-white border border-rose-300/40 text-[11px] font-medium inline-flex items-center gap-1.5 shadow cursor-pointer backdrop-blur-sm"
                  >
                    <Heart className="w-3 h-3 fill-rose-400 text-rose-200" />
                    <span>Xem lại chúc mừng</span>
                  </button>

                  {/* Top-right Special Recovery Heart Banner */}
                  <div className="absolute right-3 top-3 z-10 px-3 py-1.5 rounded-lg bg-emerald-900/90 border border-emerald-300 text-emerald-50 text-[11px] font-bold shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-200 animate-heart-beat shrink-0" />
                    <span>Hồi phục hoàn toàn · Khỏi đau bụng!</span>
                  </div>

                  {/* Floating thank-you heart badge above the girl seated at the table */}
                  <div className="absolute left-[42%] top-[33%] z-10 pointer-events-none">
                    <div className="px-2.5 py-1 rounded-lg bg-rose-600/95 text-white text-[11px] font-mono font-bold text-center whitespace-nowrap shadow-lg border border-rose-200 flex items-center justify-center gap-1.5 animate-bounce">
                      <Heart className="w-3.5 h-3.5 fill-white text-white animate-heart-beat shrink-0" />
                      <span>Cảm ơn {lowerPlayerName}!</span>
                    </div>
                  </div>

                  {/* Floating celebration badge above the boy standing beside the table */}
                  <div className="absolute left-[68%] top-[28%] z-10 pointer-events-none">
                    <div className="px-2.5 py-0.5 rounded bg-emerald-600/95 text-white text-[10px] font-mono font-bold text-center whitespace-nowrap shadow-lg border border-emerald-200 animate-bounce">
                      Tuyệt vời! ★
                    </div>
                  </div>
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-5 pt-16 text-white space-y-2">
                <p className="font-mono text-xs text-amber-300">
                  CẢNH 5 · QUẦY PHA CHẾ BUỔI CHIỀU — LY NƯỚC DÂU & ĐAU DẠ DÀY
                </p>
                <div
                  className={`p-3 rounded-lg border text-sm transition-colors flex items-center gap-3 ${
                    guestFacePurple
                      ? 'bg-purple-950/90 border-purple-400 text-purple-100'
                      : stomachHealed
                      ? 'bg-emerald-950/90 border-emerald-400 text-emerald-50 shadow-lg'
                      : 'bg-slate-900/85 border-slate-700 text-white'
                  }`}
                >
                  {girlSpriteUrl && (
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-slate-800/90 border border-pink-300/60 overflow-hidden flex items-start justify-center p-0.5">
                      <img
                        src={girlSpriteUrl}
                        alt="Cô gái trẻ"
                        className="w-full h-auto object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    {!lemonadeServed ? (
                      <>
                        <p className="text-xs font-bold text-pink-300">Cô gái trẻ</p>
                        <p className="leading-relaxed">
                          "Cho tôi gọi 1 ly nước dâu mát lạnh nhé!"
                        </p>
                      </>
                    ) : medicineDrinking ? (
                      <>
                        <p className="text-xs font-bold text-sky-300">
                          Cô gái ngồi ngay bàn uống thuốc {lowerPlayerName} đưa
                        </p>
                        <p className="text-xs text-emerald-300">
                          <strong>{displayPlayerName}:</strong> "Chị uống ly nước NaHCO₃ này cho dịu dạ dày nhé!"
                        </p>
                        <p className="leading-relaxed">
                          <strong>Cô gái trẻ:</strong> "Cảm ơn bạn, để tôi uống ngay đây... Ồ, bụng bắt đầu êm dịu rồi!"
                        </p>
                      </>
                    ) : !stomachHealed ? (
                      <>
                        <p className="text-xs font-bold text-rose-300">
                          {guestFacePurple
                            ? 'Cô gái trẻ (Mặt biến thành màu tím vì đau dạ dày hơn!)'
                            : 'Bỗng cô gái trẻ ôm bụng bị đau bụng!'}
                        </p>
                        <p className="text-xs text-sky-300">
                          <strong>{displayPlayerName}:</strong> "Có sao không ạ?"
                        </p>
                        <p className="leading-relaxed">
                          <strong>Cô gái trẻ:</strong> "Chắc tôi bị đau dạ dày... Bạn có cách nào giúp tôi đỡ đau dạ dày không?"
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-300 animate-heart-beat shrink-0" />
                          <span>Cô gái trẻ · Hồi phục hoàn toàn</span>
                        </p>
                        <p className="leading-relaxed">
                          "Ôi may quá! Sau khi uống ly nước dâu mát lạnh và được {hasCustomName ? playerName.trim() : 'bạn'} chăm sóc tận tình, bụng tôi đã êm dịu và khỏi hẳn rồi! Cảm ơn {lowerPlayerName} nhiều lắm nhé!"
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-sky-50/45 border border-sky-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
              {!lemonadeServed ? (
                /* Step 4A: Drag & Drop Strawberry Drink Maker */
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Quầy pha chế — Pha 1 ly nước dâu cho cô gái trẻ
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Kéo thả (hoặc bấm chọn) <strong>Dâu tây + Đường + Đá</strong> vào ly thủy tinh, rồi bấm <strong>[Khuấy đều]</strong>.
                    </p>
                  </div>

                  {/* Draggable Ingredients */}
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'lemon', label: 'Dâu tây tươi', done: cupItems.lemon },
                        { id: 'sugar', label: 'Đường cát', done: cupItems.sugar },
                        { id: 'ice', label: 'Đá viên', done: cupItems.ice },
                      ] as const
                    ).map((ing) => (
                      <button
                        key={ing.id}
                        type="button"
                        draggable={!ing.done}
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', ing.id)}
                        onClick={() => handleAddIngredient(ing.id)}
                        className={`p-3 rounded-lg border text-xs font-semibold transition-all cursor-grab active:cursor-grabbing ${
                          ing.done
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-rose-400'
                        }`}
                      >
                        {ing.done ? `✓ Đã cho ${ing.label}` : `+ Kéo/thêm ${ing.label}`}
                      </button>
                    ))}
                  </div>

                  {/* Glass Drop Zone */}
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const data = e.dataTransfer.getData('text/plain');
                      if (data === 'lemon' || data === 'sugar' || data === 'ice') {
                        handleAddIngredient(data);
                      }
                    }}
                    className={`p-5 rounded-xl border-2 border-dashed text-center transition-colors ${
                      allCupReady
                        ? 'bg-rose-50 border-rose-400'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    <Droplets className="w-8 h-8 mx-auto text-rose-500 mb-2" />
                    <p className="text-sm font-semibold text-slate-800">
                      {cupStirred
                        ? 'Ly nước dâu mát lạnh đã khuấy đều hoàn hảo!'
                        : allCupReady
                        ? 'Đủ Dâu tây · Đường · Đá! Bấm [Khuấy đều] bên dưới.'
                        : 'Thả nguyên liệu vào ly thủy tinh tại đây'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={!allCupReady || cupStirred}
                      onClick={() => {
                        setCupStirred(true);
                        if (sfxEnabled) playPaperFlipSound();
                        triggerBoyBarAction('mix', 1000);
                      }}
                      className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-45 cursor-pointer"
                    >
                      {cupStirred ? '✓ Đã khuấy đều' : 'Khuấy đều'}
                    </button>

                    <button
                      type="button"
                      disabled={!cupStirred}
                      onClick={() => {
                        setLemonadeServed(true);
                        if (sfxEnabled) playStrawberryDrinkSound();
                        triggerBoyBarAction('walk', 700);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-45 cursor-pointer"
                    >
                      <span>Mang nước dâu ra phục vụ cô gái</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Step 4B: Stomach Acid Emergency & Kitchen Shelf */
                <div className="space-y-4">
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300">
                    <p className="font-mono text-xs font-bold text-amber-900">
                      [NHIỆM VỤ]: Giúp Cô Gái Trẻ Đỡ Đau Dạ Dày (Trung Hòa Acid)
                    </p>
                    <p className="text-xs text-slate-700 mt-1">
                      Chọn đúng: <strong className="text-emerald-700">+100 Điểm</strong> · Chọn sai: <strong className="text-red-700">-1% Điểm tri thức</strong>.
                    </p>
                  </div>

                  {!inKitchenShelf ? (
                    <button
                      type="button"
                      onClick={() => {
                        setBoyEnteredBar(false);
                        setInKitchenShelf(true);
                        if (sfxEnabled) playPaperFlipSound();
                        triggerBoyBarAction('walk', 850);
                        window.setTimeout(() => setBoyEnteredBar(true), 60);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 shadow-xs cursor-pointer"
                    >
                      <span>Chạy vào Quầy Pha Chế chọn thức phù hợp</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-slate-700">
                        Chọn thức uống / sản phẩm phù hợp trên quầy pha chế để giúp cô gái trẻ đỡ đau dạ dày:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          disabled={stomachHealed || medicineDrinking}
                          onClick={() => handleStomachChoice('candy')}
                          className="px-3 py-2.5 text-left text-xs font-medium rounded-lg bg-white border border-slate-200 hover:border-slate-400 cursor-pointer disabled:opacity-50"
                        >
                          Kẹo / Socola
                        </button>
                        <button
                          type="button"
                          disabled={stomachHealed || medicineDrinking}
                          onClick={() => handleStomachChoice('cola')}
                          className="px-3 py-2.5 text-left text-xs font-medium rounded-lg bg-white border border-slate-200 hover:border-slate-400 cursor-pointer disabled:opacity-50"
                        >
                          Cocacola
                        </button>
                        <button
                          type="button"
                          disabled={stomachHealed || medicineDrinking}
                          onClick={() => handleStomachChoice('nahco3')}
                          className="px-3 py-2.5 text-left text-xs font-semibold rounded-lg bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-50 cursor-pointer disabled:opacity-50"
                        >
                          NaHCO₃ (Baking soda)
                        </button>
                        <button
                          type="button"
                          disabled={stomachHealed || medicineDrinking}
                          onClick={() => handleStomachChoice('medicine')}
                          className="px-3 py-2.5 text-left text-xs font-semibold rounded-lg bg-white border border-sky-300 text-sky-900 hover:bg-sky-50 cursor-pointer disabled:opacity-50"
                        >
                          Thuốc đau dạ dày
                        </button>
                        <button
                          type="button"
                          disabled={stomachHealed || medicineDrinking}
                          onClick={() => handleStomachChoice('lemon')}
                          className="px-3 py-2.5 text-left text-xs font-medium rounded-lg bg-white border border-slate-200 hover:border-slate-400 cursor-pointer disabled:opacity-50 sm:col-span-2"
                        >
                          Thêm siro dâu
                        </button>
                      </div>

                      {medicineDrinking && !stomachHealed && (
                        <div className="p-4 rounded-xl bg-sky-50 border-2 border-sky-300 space-y-3">
                          <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
                            <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                            <span>Cô gái ngồi tại bàn và uống thuốc {lowerPlayerName} vừa mang ra...</span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            Dung dịch kiềm nhẹ NaHCO₃ đang trung hòa lượng acid HCl dư trong dạ dày.
                          </p>
                          <button
                            type="button"
                            onClick={() => finishMedicineRecovery(lastMedicineChoiceRef.current)}
                            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <span>Xem kết quả hồi phục</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {stomachFeedback && !medicineDrinking && !stomachHealed && (
                        <div className="p-3.5 rounded-lg border text-xs leading-relaxed bg-red-50 border-red-300 text-red-900 space-y-2">
                          <p className="font-semibold flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                            <span>{stomachFeedback}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setReviewLetter({
                                id: 'letter-5',
                                reason: 'Hãy đọc gợi ý dưới đây để tự suy luận cách làm dịu dạ dày dư axit.',
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
                          >
                            <ScrollText className="w-3.5 h-3.5" />
                            <span>Xem gợi ý Mật Thư 5</span>
                          </button>
                        </div>
                      )}

                      {stomachHealed && (
                        <div className="p-4 rounded-xl bg-gradient-to-br from-rose-50 via-amber-50/70 to-emerald-50 border-2 border-emerald-300 space-y-3 shadow-sm">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="w-9 h-9 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center shrink-0">
                                <Heart className="w-5 h-5 fill-rose-500 text-rose-600 animate-heart-beat" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-emerald-900">
                                  Chúc mừng! Cô gái đã uống nước dâu & khỏi đau bụng
                                </p>
                                <p className="text-[11px] font-medium text-rose-700">
                                  Trạng thái sức khỏe: Hồi phục hoàn toàn
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 rounded-lg bg-white/90 border border-rose-200 text-xs text-slate-800 leading-relaxed">
                            <p className="font-bold text-rose-700 mb-1">
                              Lời cảm ơn từ Cô gái trẻ:
                            </p>
                            <p className="italic">
                              "Cảm ơn {lowerPlayerName} thật nhiều vì đã chăm sóc tận tình, vừa pha ly nước dâu ngon lành lại nhanh trí chọn đúng chất trung hòa acid giúp tôi hết đau dạ dày!"
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <p className="font-mono px-2.5 py-1.5 bg-white border border-emerald-200 rounded text-slate-900">
                              PTHH: NaHCO₃ + HCl → NaCl + H₂O + CO₂↑
                            </p>
                            <span className="font-semibold text-emerald-700 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>+100 Điểm</span>
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  disabled={!stomachHealed}
                  onClick={() => setScene('evening-bedroom')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs disabled:opacity-45 cursor-pointer"
                >
                  <span>Sang Bữa Tối Cùng Bà Natri</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 5: BỮA TỐI ẤM CÚNG, PHÒNG NGỦ & LỜI NHẮN VỀ NHÀ SÁNG MAI
           ============================================================ */}
        {scene === 'evening-bedroom' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-950 min-h-[340px]">
              <img
                src={inBedroom ? PIXEL_BACKDROPS.atticNight : PIXEL_BACKDROPS.eveningDinner}
                alt={
                  inBedroom
                    ? `${displayPlayerName} nằm nghỉ ngơi háo hức trong phòng ngủ gác mái yên tĩnh dưới ánh trăng với lá thư vàng phát sáng trên bàn đầu giường`
                    : `Bữa tối ấm cúng ánh nến của ${lowerPlayerName} cùng Bà Natri và Mèo Dẫn Đường`
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 pt-14 text-white">
                <p className="font-mono text-xs text-amber-300">
                  {inBedroom
                    ? 'ĐÊM KHUYA · PHÒNG NGỦ GÁC MÁI & BỨC THƯ HẸN SÁNG MAI'
                    : 'BUỔI TỐI · BỮA CƠM ẤM CÚNG BÊN BÀ NATRI & MÈO DẪN ĐƯỜNG'}
                </p>
                <p className="text-sm text-white/95 mt-1">
                  {inBedroom
                    ? 'Ánh trăng chiếu qua khung cửa sổ tròn; trên bàn cạnh giường có một lá thư phát sáng rực rỡ.'
                    : 'Một ngày làm việc chăm chỉ và học được bao nhiêu điều bổ ích về Acid khép lại thật ấm áp.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-sky-50/45 border border-sky-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
              {!inBedroom ? (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-lg bg-sky-50/80 border border-sky-200">
                    <p className="text-xs font-bold text-sky-800 mb-1">
                      Sau bữa tối · {displayPlayerName} tò mò hỏi
                    </p>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                      "Bà ơi, khi nào con mới được trở về nhà ạ?"
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <p className="text-xs font-bold text-emerald-700 mb-1">
                      Bà Natri (Na) nhẹ nhàng đáp
                    </p>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                      {hasCustomName
                        ? `"Đừng lo, ${playerName.trim()}. Sáng mai, khi thức dậy, con sẽ phải hoàn thành một số câu hỏi thử thách của Vương quốc Cầu Vồng. Nếu vượt qua, vương quốc sẽ dành tặng ${playerName.trim()} một món quà đặc biệt và giúp con trở về nhà."`
                        : '"Đừng lo, con. Sáng mai, khi thức dậy, con sẽ phải hoàn thành một số câu hỏi thử thách của Vương quốc Cầu Vồng. Nếu vượt qua, vương quốc sẽ dành tặng con một món quà đặc biệt và giúp con trở về nhà."'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {displayPlayerName} nghe vậy liền háo hức, mong chờ ngày mai đến thật nhanh. Sau đó, {hasCustomName ? playerName.trim() : 'cậu'} chúc bà ngủ ngon rồi trở về phòng nghỉ ngơi, chuẩn bị cho những thử thách sắp tới.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
                    <Moon className="w-4 h-4 text-sky-600" />
                    <span>Phòng ngủ yên tĩnh · Chuẩn bị cho thử thách sáng mai</span>
                  </div>

                  {!nightLetterOpened ? (
                    <button
                      type="button"
                      onClick={() => {
                        setNightLetterOpened(true);
                        if (sfxEnabled) playKnowledgeLetterAppearSound();
                      }}
                      className="w-full p-5 rounded-xl bg-amber-50 border-2 border-amber-400 text-left hover:bg-amber-100/80 transition-colors cursor-pointer space-y-2"
                    >
                      <div className="flex items-center gap-2 font-display font-bold text-amber-900">
                        <Mail className="w-5 h-5 text-amber-600" />
                        <span>Mở Bức Thư Phát Sáng Trên Bàn Đầu Giường</span>
                      </div>
                      <p className="text-xs text-amber-800">
                        Nhấn để xem lời nhắn trước khi đi ngủ chuẩn bị cho thử thách của Vương quốc Cầu Vồng.
                      </p>
                    </button>
                  ) : (
                    <div className="p-5 rounded-xl bg-gradient-to-br from-amber-50 via-yellow-50 to-sky-50 text-slate-900 border-2 border-amber-400 shadow-sm space-y-3">
                      <p className="font-mono text-xs font-bold text-amber-700">
                        ✦ LỜI NHẮN TỪ VƯƠNG QUỐC CẦU VỒNG ✦
                      </p>
                      <p className="text-sm leading-relaxed text-slate-800">
                        "Chúc mừng {hasCustomName ? playerName.trim() : 'lữ khách nhỏ'}! {hasCustomName ? playerName.trim() : 'Cậu'} hiện đang giữ {knowledge}% Tri thức cùng {gold} đồng vàng. Hãy ngủ một giấc thật ngon — sáng mai khi thức dậy, hãy hoàn thành các câu hỏi thử thách của Vương quốc Cầu Vồng để nhận 5 điểm tri thức cùng 10 đồng vàng và trở về nhà!"
                      </p>
                      <div className="pt-2 border-t border-amber-200 text-xs font-semibold text-emerald-700">
                        Chúc ngủ ngon và sẵn sàng cho những thử thách sáng mai!
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-sky-200/70 flex flex-wrap items-center justify-between gap-3">
                {!inBedroom ? (
                  <button
                    type="button"
                    onClick={() => {
                      setInBedroom(true);
                      if (sfxEnabled) playPaperFlipSound();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 shadow-xs cursor-pointer"
                  >
                    <Utensils className="w-4 h-4" />
                    <span>Chúc bà ngủ ngon · Về phòng nghỉ ngơi</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={resetAdventureToStart}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-white cursor-pointer"
                    >
                      Chơi lại từ đầu
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScene('morning-challenge');
                        setMorningStage('envelope');
                        if (sfxEnabled) playKnowledgeLetterAppearSound();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm cursor-pointer"
                    >
                      <Sun className="w-4 h-4" />
                      <span>Sáng hôm sau · Mở phong thư thử thách</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 6: SÁNG HÔM SAU — PHONG THƯ PHÁT SÁNG, 4 CÂU HỎI, CHÌA KHÓA CẦU VỒNG & VỀ TIỆM SÁCH
           ============================================================ */}
        {scene === 'morning-challenge' && (() => {
          const activeQuestion = MORNING_CHALLENGES[morningQuestionIdx];
          const isCurrentSolved = morningSolved[morningQuestionIdx];
          const solvedCount = morningSolved.filter(Boolean).length;

          const stageBar = (
            <div className="mt-5 flex flex-wrap items-center gap-1.5 p-1 bg-sky-50 rounded-lg border border-sky-200 w-fit">
              <button
                type="button"
                onClick={() => setMorningStage('envelope')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  morningStage === 'envelope'
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                Phong thư phát sáng
              </button>
              <button
                type="button"
                onClick={() => setMorningStage('quiz')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  morningStage === 'quiz'
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                4 Mật thư thí nghiệm ({solvedCount}/4)
              </button>
              {solvedCount === MORNING_CHALLENGES.length && (
                <button
                  type="button"
                  onClick={() => setMorningStage('rainbow-key')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    morningStage === 'rainbow-key' || morningStage === 'portal-return'
                      ? 'bg-white text-sky-900 shadow-sm'
                      : 'text-slate-600 hover:text-sky-800'
                  }`}
                >
                  Chìa khóa Cầu Vồng
                </button>
              )}
            </div>
          );

          if (morningStage === 'quiz' && activeQuestion) {
            return (
              <div className="space-y-4 mt-5">
                {stageBar}
                <MorningRpgChallengeStage
                  questions={MORNING_CHALLENGES}
                  activeIdx={morningQuestionIdx}
                  solvedList={morningSolved}
                  wrongIdx={morningWrongIdx}
                  wrongTick={morningWrongTick}
                  reactionTrigger={morningReactionTrigger}
                  knowledgePercent={knowledge}
                  playerName={playerName}
                  onOpenRelatedLetter={(letterId) =>
                    setReviewLetter({
                      id: letterId,
                      focus: getHintFocusForChallenge(activeQuestion.id),
                      reason: 'Hãy đọc gợi ý dưới đây để tự suy luận và chọn lại đáp án.',
                    })
                  }
                  onSelectQuestion={(idx) => {
                    setMorningQuestionIdx(idx);
                    setMorningWrongIdx(null);
                    setMorningWrongTick(0);
                  }}
                  onSelectOption={handleMorningOptionSelect}
                  onReplayReaction={() => {
                    setMorningReactionTrigger((n) => n + 1);
                    if (sfxEnabled) playAcidDropFizzSound();
                  }}
                  onNextStep={handleNextMorningStep}
                  nextButtonLabel={
                    morningQuestionIdx < MORNING_CHALLENGES.length - 1
                      ? 'Câu tiếp theo'
                      : 'Nhận Chìa Khóa Cầu Vồng'
                  }
                />
              </div>
            );
          }

          return (
            <>
              {stageBar}
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Visual Stage */}
              <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-950 min-h-[360px]">
                {morningStage === 'envelope' ? (
                  <>
                    <img
                      src={PIXEL_BACKDROPS.morningEnvelope}
                      alt={`Sáng hôm sau ánh nắng len qua cửa sổ, ${lowerPlayerName} vừa thức dậy phát hiện phong thư phát sáng trên bàn`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[45%] top-[52%] w-24 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/35 blur-md animate-pulse"
                    />
                    <div className="absolute left-3 top-3 px-3 py-1.5 rounded-lg bg-amber-950/90 border border-amber-300 text-amber-100 text-[11px] font-mono font-bold shadow flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-300" />
                      <span>SÁNG HÔM SAU · PHONG THƯ PHÁT SÁNG</span>
                    </div>
                  </>
                ) : morningStage === 'rainbow-key' ? (
                  <>
                    <img
                      src={PIXEL_BACKDROPS.rainbowKeyNatri}
                      alt={`Các ký tự kết hợp thành Chìa Khóa Cầu Vồng và Bà Natri trao 5 điểm tri thức cùng 10 đồng vàng cho ${lowerPlayerName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                      {[
                        { left: '46%', top: '26%', delay: '0s' },
                        { left: '53%', top: '22%', delay: '0.35s' },
                        { left: '50%', top: '36%', delay: '0.7s' },
                        { left: '42%', top: '33%', delay: '1.05s' },
                      ].map((sp, i) => (
                        <span
                          key={i}
                          style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
                          className="absolute text-amber-300 animate-pulse drop-shadow"
                        >
                          <Sparkles className="w-5 h-5" />
                        </span>
                      ))}
                    </div>
                    <div className="absolute left-3 top-3 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-600/95 via-rose-600/95 to-indigo-600/95 border border-white/80 text-white text-[11px] font-mono font-bold shadow-lg flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-amber-200" />
                      <span>✦ CHIẾC CHÌA KHÓA CẦU VỒNG ĐÃ XUẤT HIỆN! ✦</span>
                    </div>
                  </>
                ) : (
                  <>
                    <img
                      src={PIXEL_BACKDROPS.portalReturnBookstore}
                      alt={`Một luồng ánh sáng rực rỡ đưa ${lowerPlayerName} cầm Chìa Khóa Cầu Vồng xuyên không trở về Tiệm Sách Mộng Mơ`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-36 bg-gradient-to-b from-amber-200/45 via-sky-300/20 to-emerald-200/45 blur-md animate-pulse"
                    />
                    <div className="absolute left-3 top-3 px-3 py-1.5 rounded-lg bg-sky-950/90 border border-sky-300 text-sky-50 text-[11px] font-mono font-bold shadow-lg flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                      <span>✦ LUỒNG ÁNH SÁNG XUYÊN VỀ TIỆM SÁCH ✦</span>
                    </div>
                  </>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-transparent p-5 pt-14 text-white">
                  <p className="font-mono text-xs text-amber-300">
                    {morningStage === 'envelope'
                      ? 'SÁNG HÔM SAU · PHONG THƯ PHÁT SÁNG TRÊN BÀN'
                      : morningStage === 'rainbow-key'
                      ? 'KẾT THÚC THỬ THÁCH · CHÌA KHÓA CẦU VỒNG & MÓN QUÀ VƯƠNG QUỐC'
                      : 'XUYÊN ÁNH SÁNG TRỞ VỀ TIỆM SÁCH MỘNG MƠ'}
                  </p>
                  <p className="text-sm text-white/95 mt-1">
                    {morningStage === 'envelope'
                      ? `Ánh nắng len qua khung cửa sổ. ${displayPlayerName} vừa thức dậy đã thấy trên bàn có một phong thư phát sáng rực rỡ.`
                      : morningStage === 'rainbow-key'
                      ? 'Những ký tự trên mật thư phát sáng kết hợp thành Chiếc Chìa Khóa Cầu Vồng trước nụ cười hiền hậu của Bà Natri.'
                      : `${displayPlayerName} cảm ơn Bà Natri và bước vào luồng ánh sáng rực rỡ trở về lại Tiệm Sách Mộng Mơ!`}
                  </p>
                </div>
              </div>

              {/* Right Interactive Panel */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
                {morningStage === 'envelope' && (
                  <>
                    <div className="space-y-4">
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        Sáng hôm sau, ánh nắng len qua khung cửa sổ. {displayPlayerName} vừa thức dậy thì phát hiện trên bàn xuất hiện một phong thư phát sáng. Bên ngoài phong thư có dòng chữ:
                      </p>

                      <div className="relative animate-letter-pop">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-amber-300/60 via-rose-300/45 to-sky-400/60 blur-md animate-letter-aura"
                        />
                        <div className="relative p-5 rounded-xl bg-amber-50 border-2 border-amber-400 animate-letter-glow space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
                            <Mail className="w-4 h-4 text-amber-600" />
                            <span>PHONG THƯ PHÁT SÁNG</span>
                          </div>
                          <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed italic">
                            "Chào mừng {hasCustomName ? playerName.trim() : 'con'} đến với thử thách tri thức! Hãy giải mã những câu hỏi dưới đây để nhận món quà bí mật và tìm đường trở về nhà."
                          </p>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {displayPlayerName} mở phong thư. Bên trong là bốn câu hỏi thử thách liên quan đến kiến thức về axit và những ứng dụng trong đời sống.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setMorningStage('quiz');
                          setMorningQuestionIdx(0);
                          setMorningWrongIdx(null);
                          if (sfxEnabled) playKnowledgeLetterAppearSound();
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm cursor-pointer"
                      >
                        <MailOpen className="w-4 h-4" />
                        <span>Mở phong thư · Giải mã 4 câu hỏi thử thách</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}

                {morningStage === 'rainbow-key' && (
                  <>
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 via-rose-50 to-sky-50 border border-amber-300 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
                          <KeyRound className="w-4 h-4 text-amber-600" />
                          <span>KẾT THÚC THỬ THÁCH · CHÌA KHÓA CẦU VỒNG</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          Sau khi {lowerPlayerName} hoàn thành tất cả câu hỏi, những ký tự trên mật thư dần phát sáng rồi kết hợp thành hình một chiếc chìa khóa cầu vồng.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-white border-2 border-emerald-300 space-y-2 shadow-sm">
                        <p className="text-xs font-bold text-emerald-700">
                          Bà Natri (Na) xuất hiện và nói:
                        </p>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          &quot;Chúc mừng {hasCustomName ? playerName.trim() : 'con'}! {hasCustomName ? playerName.trim() : 'Con'} đã vượt qua thử thách của Vương quốc Axit. Đây chính là món quà mà vương quốc dành tặng {hasCustomName ? playerName.trim() : 'con'}: 5 điểm tri thức (cộng dồn từ {Math.max(0, knowledge - 5)}% lên {knowledge}%) và 10 đồng vàng, hãy dùng tiền này để mở khóa kĩ năng và giải quyết nhiều tình huống nhé.&quot;
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-900">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="w-4 h-4 text-emerald-600" />
                          +5 Điểm Tri Thức ({Math.max(0, knowledge - 5)}% → {knowledge}%)
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Coins className="w-4 h-4 text-amber-600" />
                          +10 Đồng Vàng
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <KeyRound className="w-4 h-4 text-indigo-600" />
                          Chìa Khóa Cầu Vồng
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setMorningStage('portal-return');
                          if (sfxEnabled) playRecoveryCelebrationSound();
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 text-white hover:from-emerald-700 hover:to-sky-700 shadow-sm cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-amber-200" />
                        <span>Nhận quà, cảm ơn bà & Xuyên ánh sáng về tiệm sách</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}

                {morningStage === 'portal-return' && (
                  <>
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-sky-50 border border-sky-300 space-y-2">
                        <p className="font-mono text-xs font-bold text-sky-800">
                          ✦ HOÀN THÀNH CHƯƠNG MỞ ĐẦU VƯƠNG QUỐC AXIT ✦
                        </p>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {displayPlayerName} vui mừng nhận lấy món quà và cảm ơn Bà Natri thật nhiều. Ngay sau đó, một luồng ánh sáng rực rỡ bao quanh chiếc Chìa Khóa Cầu Vồng, đưa {hasCustomName ? playerName.trim() : 'cậu'} xuyên không trở về Tiệm Sách Mộng Mơ!
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-xs text-slate-700">
                        <p className="font-semibold text-slate-900">Hành trang trở về tiệm sách:</p>
                        <p className="leading-relaxed">
                          • Điểm tri thức: <strong className="text-emerald-700">{knowledge}%</strong> (đã cộng dồn +5 điểm tri thức vào điểm hiện có) · Tiền vàng: <strong className="text-amber-700">{gold} đồng vàng</strong> · Chương đã thu thập: <strong className="text-sky-700">Chương mở đầu ({backpackItems.length} vật phẩm)</strong>
                        </p>
                        <p className="leading-relaxed">
                          • Đã sẵn sàng dùng tiền vàng mở khóa kĩ năng mới và giải quyết nhiều tình huống Khoa học tự nhiên thú vị!
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setMorningStage('rainbow-key')}
                        className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-white cursor-pointer"
                      >
                        Xem lại Chìa Khóa Cầu Vồng
                      </button>
                      <button
                        type="button"
                        onClick={resetAdventureToStart}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        <span>Chơi lại từ đầu Vương Quốc Axit</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
              </div>
            </>
          );
        })()}

        {/* Compact Corner Knowledge Journal ('Nhật ký tri thức') showing collected letters as icons */}
        <aside
          aria-label="Nhật ký tri thức"
          className="absolute bottom-4 right-4 z-30 bg-amber-50/95 border border-amber-300 rounded-xl shadow-md backdrop-blur-sm text-slate-900 max-w-[272px]"
        >
          <div className="flex items-center justify-between gap-3 px-3 py-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <BookOpen className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span className="text-xs font-bold text-slate-900 whitespace-nowrap">
                Nhật ký tri thức
              </span>
              <span className="text-amber-400" aria-hidden="true">·</span>
              <span className="text-xs font-mono font-semibold text-amber-800 tabular-nums whitespace-nowrap">
                {unlockedCount}/5
              </span>
            </div>
            <button
              type="button"
              onClick={() => setJournalCollapsed((v) => !v)}
              aria-label={journalCollapsed ? 'Mở rộng Nhật ký tri thức' : 'Thu gọn Nhật ký tri thức'}
              className="p-1 rounded-md text-amber-800 hover:bg-amber-200/70 transition-colors cursor-pointer shrink-0"
            >
              {journalCollapsed ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {!journalCollapsed && (
            <div className="px-3 pb-2.5 pt-1.5 border-t border-amber-200/80 space-y-1.5">
              <div className="flex items-center gap-1.5" aria-label="Danh sách lá thư mật thư">
                {SECRET_LETTERS.map((letter, idx) => {
                  const collected = unlockedLetters[letter.id];
                  const num = idx + 1;
                  return (
                    <button
                      key={letter.id}
                      type="button"
                      disabled={!collected}
                      onMouseEnter={() => collected && setHoveredJournalId(letter.id)}
                      onMouseLeave={() => setHoveredJournalId(null)}
                      onFocus={() => collected && setHoveredJournalId(letter.id)}
                      onBlur={() => setHoveredJournalId(null)}
                      onClick={() => {
                        if (!collected) return;
                        setSelectedSpot(letter.id);
                        setJustUnlockedLetterId(null);
                        setPoppedLetter(letter.id);
                        if (sfxEnabled) playKnowledgeLetterAppearSound();
                      }}
                      title={
                        collected
                          ? `${letter.number}: ${letter.title}`
                          : `${letter.number}: Chưa thu thập`
                      }
                      aria-label={
                        collected
                          ? `Mở ${letter.number}: ${letter.title}`
                          : `${letter.number} chưa thu thập`
                      }
                      className={`relative w-10 h-10 rounded-lg border flex flex-col items-center justify-center transition-transform duration-150 ${
                        collected
                          ? 'bg-emerald-600 hover:bg-emerald-500 border-emerald-700 text-white shadow-sm cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'
                          : 'bg-white/60 border-dashed border-amber-300 text-amber-400 cursor-not-allowed opacity-65'
                      }`}
                    >
                      {collected ? (
                        <MailOpen className="w-4 h-4 shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span className="font-mono text-[10px] font-bold leading-none mt-0.5 tabular-nums">
                        {num}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-amber-900/90 truncate">
                {hoveredJournalId
                  ? (() => {
                      const hovered = SECRET_LETTERS.find((l) => l.id === hoveredJournalId);
                      return hovered ? `${hovered.number}: ${hovered.title}` : '';
                    })()
                  : unlockedCount > 0
                  ? 'Nhấp biểu tượng thư để đọc lại'
                  : 'Vào Nhà Kho để thu thập 5 lá thư'}
              </p>
            </div>
          )}
        </aside>

        {/* Enlarged Animated Visual Infographic Secret Letter Modal (accessible from Storage Vault & Knowledge Journal) */}
        {poppedLetter && (() => {
          const popped = SECRET_LETTERS.find((l) => l.id === poppedLetter);
          if (!popped) return null;
          const unlockedIds = SECRET_LETTERS.filter((l) => unlockedLetters[l.id]).map(
            (l) => l.id
          );
          return (
            <SecretLetterInfographicModal
              letter={popped}
              visualMode={letterVisualMode}
              onChangeVisualMode={setLetterVisualMode}
              justUnlocked={justUnlockedLetterId === popped.id}
              unlockedIds={unlockedIds}
              onNavigateLetter={(nextId) => {
                setJustUnlockedLetterId(null);
                setSelectedSpot(nextId);
                setPoppedLetter(nextId);
                if (sfxEnabled) playKnowledgeLetterAppearSound();
              }}
              onClose={() => {
                setPoppedLetter(null);
                setJustUnlockedLetterId(null);
              }}
            />
          );
        })()}

        {!poppedLetter && reviewLetter && (() => {
          const letterObj = SECRET_LETTERS.find((l) => l.id === reviewLetter.id);
          if (!letterObj) return null;
          return (
            <SecretLetterInfographicModal
              letter={letterObj}
              visualMode={letterVisualMode}
              onChangeVisualMode={setLetterVisualMode}
              justUnlocked={false}
              unlockedIds={SECRET_LETTERS.map((l) => l.id)}
              onNavigateLetter={(nextId) =>
                setReviewLetter((prev) => (prev ? { ...prev, id: nextId } : null))
              }
              reviewReason={reviewLetter.reason}
              hintFocus={reviewLetter.focus}
              closeButtonLabel="Quay lại sửa đáp án"
              onClose={() => setReviewLetter(null)}
            />
          );
        })()}

        <BoyBackpackModal
          isOpen={backpackOpen}
          onClose={() => setBackpackOpen(false)}
          gold={gold}
          collectedChapterTitle="Chương mở đầu · Vương Quốc Axit"
          knowledgePercent={knowledge}
          playerName={playerName}
          items={backpackItems}
          contextLabel={
            SCENE_LABELS.find((s) => s.id === scene)?.label || 'Vương Quốc Axit'
          }
        />
      </div>
    </section>
  );
};
