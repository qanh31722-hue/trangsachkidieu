export interface KnowledgeBarEntry {
  label: string;
  percent: number;
  levelNote?: string;
}

export interface HeadBarOverlay {
  xPct: number; // 0..1 of canvas width
  yPct: number; // 0..1 of canvas height
  label: string;
  percent: number;
  note?: string;
  highlight?: boolean;
}

export interface QuestPayload {
  badge: string;
  title: string;
  description: string;
  objectives: string[];
  reward: string;
}

export interface StoryBlock {
  type: 'narration' | 'sound' | 'dialogue' | 'score' | 'knowledge-bars' | 'quest';
  speaker?: string;
  text: string;
  imageOverride?: string;
  headBars?: HeadBarOverlay[];
  bars?: KnowledgeBarEntry[];
  quest?: QuestPayload;
}

export interface StoryChapter {
  id: string;
  storyPart?: 'intro' | 1 | 2;
  number: string;
  title: string;
  setting: string;
  timeOfDay: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  blocks: StoryBlock[];
  reflectionPrompt: string;
}

export interface QuizQuestion {
  id: string;
  topic: 'water-cycle' | 'circuit' | 'photosynthesis';
  topicLabel: string;
  question: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PIXEL_BACKDROPS = {
  bedroomSleeping: '/src/assets/images/pixel_morning_bedroom_sleeping_1796547504723.jpg',
  bedroom: '/src/assets/images/pixel_morning_bedroom_1795677931639.jpg',
  classroom: '/src/assets/images/pixel_classroom_acid_board_1796704070495.jpg',
  kitchen: '/src/assets/images/pixel_kitchen_boy_mom_v2_1795678653996.jpg',
  nightStudy: '/src/assets/images/pixel_night_study_desk_1795677933340.jpg',
  mirror: '/src/assets/images/pixel_ch5_mirror_v1_1795679131462.jpg',
  familyBreakfast: '/src/assets/images/pixel_ch5_breakfast_clean_1796704314131.jpg',
  bookstore: '/src/assets/images/pixel_dreamy_bookstore_1795677934234.jpg',
  bookstoreInterior: '/src/assets/images/pixel_bookstore_acid_kingdom_v1_1795874687595.jpg',
  acidKingdom: '/src/assets/images/pixel_acid_kingdom_world_1795875443846.jpg',
  natriCafe: '/src/assets/images/pixel_natri_cafe_tables_1795876896740.jpg',
  storageVault: '/src/assets/images/pixel_cafe_storage_vault_1795875674847.jpg',
  barChooseVinegar: '/src/assets/images/bar_choose_boy_syrup_1796045551331.jpg',
  miceVinegarKettle: '/src/assets/images/boy_pour_vinegar_clean_v2_1795878914844.jpg',
  natriCafeGirlEnter: '/src/assets/images/pixel_natri_cafe_girl_enter_1796047380876.jpg',
  boyServeStrawberry: '/src/assets/images/pixel_boy_serve_strawberry_1796047831512.jpg',
  girlStomachPain: '/src/assets/images/pixel_girl_stomach_pain_sm_1796048003512.jpg',
  barChooseStomach: '/src/assets/images/pixel_bar_choose_stomach_1796048388283.jpg',
  girlDrinkMedicine: '/src/assets/images/pixel_girl_drink_medicine_1796048934582.jpg',
  girlThankAtTable: '/src/assets/images/pixel_girl_thank_at_table_1796049116050.jpg',
  afternoonBar: '/src/assets/images/pixel_afternoon_bar_girl_1796047138889.jpg',
  eveningDinner: '/src/assets/images/pixel_natri_grandma_dinner_1795876414073.jpg',
  atticNight: '/src/assets/images/pixel_boy_attic_bedroom_night_1796220808780.jpg',
  morningEnvelope: '/src/assets/images/pixel_boy_morning_envelope_1796221287207.jpg',
  rainbowKeyNatri: '/src/assets/images/pixel_rainbow_key_natri_1796221289084.jpg',
  portalReturnBookstore: '/src/assets/images/pixel_portal_return_bookstore_1796221290276.jpg',
  mt1KettleVinegar: '/src/assets/images/pixel_mt1_kettle_vinegar_1796221564897.jpg',
  mt2LitmusLemon: '/src/assets/images/pixel_mt2_litmus_lemon_1796221564973.jpg',
  mt3MetalCorrosion: '/src/assets/images/pixel_mt3_metal_corrosion_1796221565646.jpg',
  mt4DiluteAcid: '/src/assets/images/pixel_mt4_dilute_acid_1796221566153.jpg',
  classroomNap: '/src/assets/images/pixel_ch14_classroom_nap_1796403185651.jpg',
  classroomMinhWake: '/src/assets/images/pixel_ch14_minh_wake_1796403185878.jpg',
  greenBookShelf: '/src/assets/images/pixel_ch15_green_book_shelf_uniform_1796403905014.jpg',
  forestBookPortal: '/src/assets/images/pixel_ch15_forest_book_portal_1796403186039.jpg',
  forestArrival: '/src/assets/images/pixel_ch2_forest_arrival_1796704754198.jpg',
  forestCatMeeting: '/src/assets/images/pixel_ch2_forest_cat_meeting_1796705670920.jpg',
  forestCatMeetingRanger: '/src/assets/images/pixel_ch2_cat_meeting_ranger_1796706185568.jpg',
  forestCatMeetingKnight: '/src/assets/images/pixel_ch2_cat_meeting_knight_1796706187449.jpg',
  ch2OutfitRanger: '/src/assets/images/pixel_ch2_outfit_ranger_1796705671889.jpg',
  ch2OutfitKnight: '/src/assets/images/pixel_ch2_outfit_knight_1796705670609.jpg',
  squirrelGod: '/src/assets/images/pixel_ch2_squirrel_god_1796704752889.jpg',
  squirrelGodRanger: '/src/assets/images/pixel_ch2_squirrel_ranger_1796706186906.jpg',
  squirrelGodKnight: '/src/assets/images/pixel_ch2_squirrel_knight_1796706189305.jpg',
  centaurCabin: '/src/assets/images/pixel_ch2_centaur_cabin_1796704753604.jpg',
  centaurCabinRanger: '/src/assets/images/pixel_ch2_centaur_ranger_1796706635940.jpg',
  centaurCabinKnight: '/src/assets/images/pixel_ch2_centaur_knight_1796706636083.jpg',
  monsterSwamp: '/src/assets/images/pixel_ch2_monster_swamp_1796704757114.jpg',
  monsterSwampRanger: '/src/assets/images/pixel_ch2_swamp_ranger_1796706188215.jpg',
  monsterSwampKnight: '/src/assets/images/pixel_ch2_swamp_knight_1796706193233.jpg',
  forestGod: '/src/assets/images/pixel_ch2_forest_god_1796704757277.jpg',
  forestGodRanger: '/src/assets/images/pixel_ch2_forest_god_ranger_1796706636933.jpg',
  forestGodKnight: '/src/assets/images/pixel_ch2_forest_god_knight_1796706638940.jpg',
  classroomBio8: '/src/assets/images/pixel_ch2_classroom_bio8_1796704758316.jpg',
  classroomBio8Ranger: '/src/assets/images/pixel_ch2_classroom_ranger_1796706638974.jpg',
  classroomBio8Knight: '/src/assets/images/pixel_ch2_classroom_knight_1796706639381.jpg',
};

export const LETTER_ILLUSTRATIONS = {
  letter1: '/src/assets/images/pixel_letter1_acid_origin_1795877860780.jpg',
  letter2: '/src/assets/images/pixel_letter2_ion_clean_1795877876277.jpg',
  letter3: '/src/assets/images/pixel_letter3_litmus_metal_1795877861586.jpg',
  letter4: '/src/assets/images/pixel_letter4_industry_bio_1795877862745.jpg',
  letter5: '/src/assets/images/pixel_letter5_kettle_safety_1795877863484.jpg',
};

export type SecretLetterKey = 'letter-1' | 'letter-2' | 'letter-3' | 'letter-4' | 'letter-5';

export interface SecretLetterCardInfo {
  id: SecretLetterKey;
  number: string;
  title: string;
  hidingSpot: string;
  paperStyle: string;
  imageSrc: string;
  quote: string;
  points: string[];
  formulas?: string[];
}

export const SECRET_LETTER_CARDS: SecretLetterCardInfo[] = [
  {
    id: 'letter-1',
    number: 'Mật Thư 1',
    title: 'Nguồn Gốc & Khái Niệm Acid',
    hidingSpot: 'Chiếc Hộp Nhạc Cổ trên kệ gỗ',
    paperStyle: 'Cuộn giấy da viền vàng nhạt tỏa sắc xanh lá tự nhiên',
    imageSrc: LETTER_ILLUSTRATIONS.letter1,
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
    quote: '"Mọi acid đều mang trong mình nguyên tử Hydrogen ma thuật..."',
    points: [
      'Công thức phân tử gồm một hay nhiều nguyên tử hydrogen liên kết với gốc acid. Khi hòa tan vào nước, chúng phân lập ra ion H⁺:',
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
    quote: '"Hãy quan sát phản ứng để nhận diện phép thuật của Acid!"',
    points: [
      'Chất chỉ thị màu: Dung dịch acid làm giấy quỳ tím chuyển sang màu đỏ (Thí nghiệm 1: Nhỏ 1–2 giọt HCl 1 M lên giấy quỳ tím → Giấy quỳ hóa đỏ).',
      'Tác dụng với Kim loại: Dung dịch acid phản ứng với một số kim loại như Magnesium (Mg), Sắt (Fe), Kẽm (Zn)...',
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
    paperStyle: 'Trang sách cổ bách khoa công nghiệp & sinh học có dấu cảnh báo',
    imageSrc: LETTER_ILLUSTRATIONS.letter4,
    quote: '"Acid không chỉ ở trong phòng thí nghiệm, chúng vận hành thế giới!"',
    points: [
      'Sulfuric acid (H₂SO₄) — Vua hóa chất: Chất lỏng không màu, không bay hơi, sánh như dầu ăn, nặng gần gấp đôi nước, tan vô hạn trong nước và tỏa rất nhiều nhiệt.',
      'Ứng dụng của H₂SO₄: Sản xuất phân bón, chất tẩy rửa, sơn, chất dẻo, giấy, tơ sợi, phẩm nhuộm.',
      'Hydrochloric acid (HCl) — Công nghiệp: Dung dịch không màu, dùng tẩy gỉ thép, tổng hợp chất hữu cơ, xử lý pH nước bể bơi.',
      'Hydrochloric acid (HCl) — Sinh học: Có trong dạ dày người giúp thúc đẩy tiêu hóa và tiêu diệt vi khuẩn có hại.',
    ],
    formulas: ['H₂SO₄: Vua hóa chất công nghiệp', 'HCl: Tẩy gỉ thép & Tiêu hóa dạ dày'],
  },
  {
    id: 'letter-5',
    number: 'Mật Thư 5',
    title: 'Acetic Acid, Mẹo Tẩy Cặn & Quy Tắc An Toàn',
    hidingSpot: 'Bình Đun Trà Cổ Bằng Đồng ở góc nhà kho',
    paperStyle: 'Mật thư vàng óng có biểu tượng dấu chấm cảm cảnh báo an toàn',
    imageSrc: LETTER_ILLUSTRATIONS.letter5,
    quote: '"Giải pháp cho bài toán thực tế nằm ở đây!"',
    points: [
      'Acetic acid (CH₃COOH): Chất lỏng không màu, vị chua; trong giấm ăn có nồng độ 2–5%.',
      'MẸO TẨY CẶN ĐỜI SỐNG (Bí quyết giúp Bác Mice): Dùng giấm ăn hoặc nước quả chanh đổ vào dụng cụ đun nước bị bám cặn CaCO₃ để hòa tan hoàn toàn lớp cặn cứng đầu.',
      'Dạ dày dư Acid: Khi bị đau rát, ợ chua (dư HCl), cần dùng chất kiềm nhẹ/thuốc trung hòa (như baking soda NaHCO₃) để dịu dạ dày.',
      'An toàn hóa chất: Khi pha loãng acid đậm đặc phải rót từ từ acid vào nước và khuấy đều. Luôn đeo găng tay khi dùng chất tẩy rửa acid mạnh.',
    ],
    formulas: [
      'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O',
      'NaHCO₃ + HCl → NaCl + H₂O + CO₂↑',
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chuong-1',
    storyPart: 'intro',
    number: '01',
    title: 'Một buổi sáng bình thường',
    setting: 'Thị trấn nhỏ · Phòng ngủ',
    timeOfDay: 'Buổi sáng',
    imageSrc: PIXEL_BACKDROPS.bedroom,
    imageAlt: 'Phòng ngủ pixel 2D top-down ngập nắng ban mai với bàn học, đồng hồ báo thức và đồng phục học sinh',
    caption: 'Một buổi sáng trong trẻo tại thị trấn nhỏ trước giờ đến trường.',
    blocks: [
      {
        type: 'narration',
        text: 'Một buổi sáng trong trẻo bắt đầu tại một thị trấn nhỏ. Ánh nắng len qua khung cửa sổ, chiếu lên chiếc bàn học đầy sách vở của một cậu bé.',
        imageOverride: PIXEL_BACKDROPS.bedroomSleeping,
      },
      {
        type: 'sound',
        text: 'Ting ting! Ting ting!',
        imageOverride: PIXEL_BACKDROPS.bedroomSleeping,
      },
      {
        type: 'narration',
        text: 'Tiếng chuông báo thức vang lên. Cậu bé vội vàng bật dậy, vệ sinh cá nhân, thay bộ đồng phục áo sơ mi trắng, quần tây xanh đậm và chiếc khăn quàng đỏ quen thuộc.',
      },
      {
        type: 'narration',
        text: 'Hôm nay lại là một ngày đến trường như bao ngày khác. Sau khi ăn sáng, cậu bé đeo cặp và chào mẹ trước khi đến lớp.',
      },
    ],
    reflectionPrompt: 'Một ngày mới yên bình bắt đầu, trước khi tiết Khoa học tự nhiên mang đến một điều bất ngờ.',
  },
  {
    id: 'chuong-2',
    storyPart: 'intro',
    number: '02',
    title: 'Bài kiểm tra không như mong đợi',
    setting: 'Lớp học',
    timeOfDay: 'Tiết Khoa học tự nhiên',
    imageSrc: PIXEL_BACKDROPS.classroom,
    imageAlt: 'Cô giáo mặc áo dài cầm xấp bài kiểm tra phát cho nhân vật chính ngồi cùng bàn với bạn Minh',
    caption: 'Cô giáo mặc áo dài trả bài kiểm tra Khoa học tự nhiên cho cả lớp.',
    blocks: [
      {
        type: 'narration',
        text: 'Tại lớp học, tiết Khoa học tự nhiên bắt đầu. Cô giáo bước vào lớp, trên tay cầm một xấp bài kiểm tra.',
      },
      {
        type: 'dialogue',
        speaker: 'Cô giáo',
        text: '"Hôm nay cô sẽ trả bài kiểm tra Khoa học tự nhiên tuần trước. Các em nhớ xem lại những câu mình làm sai nhé!"',
      },
      {
        type: 'score',
        text: 'Khi nhận được bài kiểm tra, cậu bé nhìn xuống góc giấy. Một con số đỏ hiện lên: 4 điểm.',
      },
      {
        type: 'narration',
        text: 'Cậu bé lặng người, đôi mắt cụp xuống. Trong khi các bạn xung quanh vui vẻ khoe điểm số, cậu chỉ lặng lẽ gấp bài kiểm tra lại và cất vào ngăn bàn.',
      },
      {
        type: 'dialogue',
        speaker: 'Bạn Minh',
        text: '"Này, cậu được mấy điểm thế?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"À... tớ được 4 điểm thôi."',
      },
      {
        type: 'dialogue',
        speaker: 'Bạn Minh',
        text: '"Không sao đâu! Lần sau cố gắng nhé!"',
      },
      {
        type: 'narration',
        text: 'Cậu bé chỉ gật đầu. Dù không nói ra, cậu vẫn cảm thấy thất vọng vì đã cố gắng học nhưng kết quả không được như mong muốn.',
      },
    ],
    reflectionPrompt: 'Điểm 4 màu đỏ khiến cậu bé day dứt suốt buổi học.',
  },
  {
    id: 'chuong-3',
    storyPart: 'intro',
    number: '03',
    title: 'Nỗi lòng của cậu bé',
    setting: 'Gian bếp gia đình',
    timeOfDay: 'Chiều muộn',
    imageSrc: PIXEL_BACKDROPS.kitchen,
    imageAlt: 'Cậu bé ngồi bên mẹ trong gian bếp ấm áp buổi chiều, mẹ nhẹ nhàng xoa đầu an ủi cậu',
    caption: 'Cái xoa đầu dịu dàng của mẹ giúp cậu bé mở lòng về nỗi khó khăn khi học môn Khoa học tự nhiên.',
    blocks: [
      {
        type: 'narration',
        text: 'Chiều hôm ấy, khi cậu bé vừa về đến nhà, mẹ đang chuẩn bị bữa tối.',
      },
      {
        type: 'dialogue',
        speaker: 'Mẹ',
        text: '"Con đi học về rồi à? Hôm nay ở lớp thế nào? Bài kiểm tra Khoa học tự nhiên được bao nhiêu điểm?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Dạ... con được 4 điểm ạ."',
      },
      {
        type: 'dialogue',
        speaker: 'Mẹ',
        text: '"Sao điểm lại thấp thế con? Có phải bài khó quá không?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Dạ... con thấy khó lắm mẹ ơi. Con đọc bài thì hiểu sơ sơ, nhưng khi cô hỏi đến những mô hình, thí nghiệm hay quá trình trong tự nhiên thì con chẳng hình dung được gì cả. Con không biết chúng hoạt động như thế nào."',
      },
      {
        type: 'narration',
        text: 'Mẹ nhẹ nhàng xoa đầu cậu bé.',
      },
      {
        type: 'dialogue',
        speaker: 'Mẹ',
        text: '"Không sao đâu con. Môn học nào cũng có những phần khó cả. Nếu chưa hiểu thì mình học lại từ từ. Quan trọng là con đừng vội nản lòng nhé!"',
      },
      {
        type: 'narration',
        text: 'Dù được mẹ động viên, cậu bé vẫn chưa tìm được cách học phù hợp với mình.',
      },
    ],
    reflectionPrompt: 'Lời an ủi của mẹ tiếp thêm động lực, nhưng cậu vẫn cần một cách học khác.',
  },
  {
    id: 'chuong-4',
    storyPart: 'intro',
    number: '04',
    title: 'Giá như có thể chạm vào kiến thức!',
    setting: 'Bàn học ban đêm',
    timeOfDay: 'Buổi tối',
    imageSrc: PIXEL_BACKDROPS.nightStudy,
    imageAlt: 'Bàn học ban đêm ánh đèn vàng ấm áp với quyển sách Khoa học phát ra ánh sáng kỳ diệu',
    caption: 'Giữa những dòng chữ dày đặc và sơ đồ xoay vòng, một điều ước nhỏ bé đã nhen nhóm.',
    blocks: [
      {
        type: 'narration',
        text: 'Tối hôm đó, cậu bé ngồi vào bàn học. Trước mặt là quyển sách Khoa học tự nhiên với rất nhiều hình vẽ, sơ đồ và những dòng chữ dày đặc.',
      },
      {
        type: 'narration',
        text: 'Càng đọc, cậu càng cảm thấy rối. Trong trí tưởng tượng của cậu, những con chữ bắt đầu nhảy múa, những công thức xoay vòng, các sơ đồ và mô hình biến thành một mớ hỗn độn.',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Ôi... sao mà khó hiểu thế này! Giá như có một nơi mà mình có thể tự tay làm thí nghiệm, nhìn thấy các mô hình hoạt động và khám phá mọi thứ thay vì chỉ đọc sách thì tốt biết mấy..."',
      },
      {
        type: 'narration',
        text: 'Cậu bé khép quyển sách lại, mệt mỏi nằm xuống giường và nhanh chóng chìm vào giấc ngủ.',
      },
    ],
    reflectionPrompt: 'Điều ước chân thành đêm hôm ấy sắp mang lại một bước ngoặt kỳ lạ vào sáng mai.',
  },
  {
    id: 'chuong-5',
    storyPart: 'intro',
    number: '05',
    title: 'Những con số kỳ lạ',
    setting: 'Từ gương phòng ngủ đến lớp học',
    timeOfDay: 'Sáng hôm sau',
    imageSrc: PIXEL_BACKDROPS.mirror,
    imageAlt: 'Cậu bé soi gương buổi sáng và thấy thanh kiến thức 20% hiện lên trên đầu mình',
    caption: 'Từ chiếc gương buổi sáng, bàn ăn cùng bố mẹ đến lớp học, những thanh phần trăm kỳ lạ xuất hiện trên đầu mọi người.',
    blocks: [
      {
        type: 'narration',
        text: 'Sáng hôm sau, cậu bé bước đến trước gương để chỉnh lại mái tóc. Khi vừa nhìn vào gương, cậu giật mình thấy phía trên đầu mình xuất hiện một thanh năng lượng: 20% (Thấp).',
        imageOverride: PIXEL_BACKDROPS.mirror,
        headBars: [
          {
            xPct: 0.54,
            yPct: 0.22,
            label: 'CẬU BÉ · THANH KIẾN THỨC',
            percent: 20,
            note: 'Thấp',
            highlight: true,
          },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Ơ? Cái gì thế này? Sao trên đầu mình lại có một thanh năng lượng 20%?"',
        imageOverride: PIXEL_BACKDROPS.mirror,
        headBars: [
          {
            xPct: 0.54,
            yPct: 0.22,
            label: 'CẬU BÉ · THANH KIẾN THỨC',
            percent: 20,
            note: 'Thấp',
            highlight: true,
          },
        ],
      },
      {
        type: 'narration',
        text: 'Xuống bàn ăn cơm sáng cùng gia đình, cậu bé vô cùng ngạc nhiên khi thấy trên đầu mẹ hiện thanh 30% và trên đầu bố là 60%, nhưng không ai nhận ra điều kỳ lạ ấy.',
        imageOverride: PIXEL_BACKDROPS.familyBreakfast,
        headBars: [
          { xPct: 0.28, yPct: 0.275, label: 'CẬU BÉ', percent: 20, highlight: true },
          { xPct: 0.50, yPct: 0.13, label: 'BỐ', percent: 60, highlight: true },
          { xPct: 0.72, yPct: 0.19, label: 'MẸ', percent: 30, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Ủa? Sao trên đầu bố mẹ cũng có những thanh năng lượng giống mình vậy?"',
        imageOverride: PIXEL_BACKDROPS.familyBreakfast,
        headBars: [
          { xPct: 0.28, yPct: 0.275, label: 'CẬU BÉ', percent: 20, highlight: true },
          { xPct: 0.50, yPct: 0.13, label: 'BỐ', percent: 60, highlight: true },
          { xPct: 0.72, yPct: 0.19, label: 'MẸ', percent: 30, highlight: true },
        ],
      },
      {
        type: 'narration',
        text: 'Khi bước vào lớp, cậu lại phát hiện những thanh năng lượng xuất hiện trên đầu tất cả mọi người xung quanh.',
        imageOverride: PIXEL_BACKDROPS.classroom,
        headBars: [
          { xPct: 0.19, yPct: 0.41, label: 'HS 1', percent: 45 },
          { xPct: 0.29, yPct: 0.41, label: 'HS 2', percent: 50 },
          { xPct: 0.12, yPct: 0.56, label: 'HS 3', percent: 40 },
          { xPct: 0.25, yPct: 0.57, label: 'HS 4', percent: 55 },
          { xPct: 0.48, yPct: 0.42, label: 'CẬU BÉ', percent: 20, highlight: true },
          { xPct: 0.57, yPct: 0.45, label: 'MINH', percent: 70 },
          { xPct: 0.55, yPct: 0.61, label: 'HS 5', percent: 60 },
          { xPct: 0.65, yPct: 0.20, label: 'CÔ GIÁO', percent: 100 },
          { xPct: 0.82, yPct: 0.42, label: 'HS 6', percent: 50 },
          { xPct: 0.76, yPct: 0.57, label: 'HS 7', percent: 40 },
          { xPct: 0.88, yPct: 0.58, label: 'HS 8', percent: 65 },
        ],
      },
      {
        type: 'narration',
        text: 'Cô giáo đang giảng bài có thanh năng lượng 100%, còn bạn Minh – học sinh giỏi Khoa học tự nhiên nhất lớp – có thanh năng lượng 70%.',
        imageOverride: PIXEL_BACKDROPS.classroom,
        headBars: [
          { xPct: 0.19, yPct: 0.41, label: 'HS 1', percent: 45 },
          { xPct: 0.29, yPct: 0.41, label: 'HS 2', percent: 50 },
          { xPct: 0.12, yPct: 0.56, label: 'HS 3', percent: 40 },
          { xPct: 0.25, yPct: 0.57, label: 'HS 4', percent: 55 },
          { xPct: 0.55, yPct: 0.61, label: 'HS 5', percent: 60 },
          { xPct: 0.82, yPct: 0.42, label: 'HS 6', percent: 50 },
          { xPct: 0.76, yPct: 0.57, label: 'HS 7', percent: 40 },
          { xPct: 0.88, yPct: 0.58, label: 'HS 8', percent: 65 },
          { xPct: 0.47, yPct: 0.42, label: 'CẬU BÉ', percent: 20, highlight: true },
          {
            xPct: 0.65,
            yPct: 0.20,
            label: 'CÔ GIÁO',
            percent: 100,
            note: 'Tối đa',
            highlight: true,
          },
          {
            xPct: 0.57,
            yPct: 0.45,
            label: 'BẠN MINH',
            percent: 70,
            note: 'Giỏi KHTN',
            highlight: true,
          },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Chuyện gì đang xảy ra vậy? Chẳng lẽ chỉ có mình nhìn thấy những thứ này?"',
        imageOverride: PIXEL_BACKDROPS.classroom,
        headBars: [
          { xPct: 0.19, yPct: 0.41, label: 'HS 1', percent: 45 },
          { xPct: 0.29, yPct: 0.41, label: 'HS 2', percent: 50 },
          { xPct: 0.12, yPct: 0.56, label: 'HS 3', percent: 40 },
          { xPct: 0.25, yPct: 0.57, label: 'HS 4', percent: 55 },
          { xPct: 0.55, yPct: 0.61, label: 'HS 5', percent: 60 },
          { xPct: 0.82, yPct: 0.42, label: 'HS 6', percent: 50 },
          { xPct: 0.76, yPct: 0.57, label: 'HS 7', percent: 40 },
          { xPct: 0.88, yPct: 0.58, label: 'HS 8', percent: 65 },
          { xPct: 0.47, yPct: 0.42, label: 'CẬU BÉ', percent: 20, highlight: true },
          { xPct: 0.65, yPct: 0.20, label: 'CÔ GIÁO', percent: 100, highlight: true },
          { xPct: 0.57, yPct: 0.45, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
    ],
    reflectionPrompt: 'Những con số 20%, 30%, 60%, 70%, 100% ấy chính là manh mối dẫn tới sự thức tỉnh.',
  },
  {
    id: 'chuong-6',
    storyPart: 'intro',
    number: '06',
    title: 'Hệ thống thức tỉnh',
    setting: 'Trước cổng Tiệm Sách Mộng Mơ',
    timeOfDay: 'Khởi đầu hành trình',
    imageSrc: PIXEL_BACKDROPS.bookstore,
    imageAlt: 'Tiệm Sách Mộng Mơ phong cách pixel 2D top-down với mái ngói xanh da trời, dây leo xanh ngọc và đèn lồng cam ấm',
    caption: 'Cậu bé bất ngờ thấy dòng nhiệm vụ phát sáng trên đầu và chạy thẳng vào Tiệm Sách Mộng Mơ.',
    blocks: [
      {
        type: 'sound',
        text: 'TING! Phát hiện vật chủ đã thức tỉnh. Đang tiến hành kết nối...',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Hả?! Sao trên đầu mình lại hiện lên dòng chữ phát sáng thế này?!"',
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Xin chào, ký chủ! Tôi là Hệ Thống Tri Thức. Những thanh năng lượng ấy chính là Thanh Điểm Tri Thức Khoa học tự nhiên. Nhiệm vụ đầu tiên đã được kích hoạt!"',
      },
      {
        type: 'quest',
        text: 'Nhiệm vụ tân thủ',
        quest: {
          badge: 'NHIỆM VỤ TÂN THỦ · MỚI',
          title: 'Bí mật tại Tiệm Sách Mộng Mơ',
          description:
            'Một quyển sách cổ chứa đựng những tri thức kỳ diệu đang được cất giấu tại Tiệm Sách Mộng Mơ.',
          objectives: [
            '1. Tìm đường đến Tiệm Sách Mộng Mơ.',
            '2. Tìm kiếm và thu thập quyển sách cổ.',
            '3. Hoàn thành thử thách mà quyển sách đưa ra.',
            '4. Tích lũy điểm tri thức đầu tiên.',
          ],
          reward: 'Phần thưởng: Điểm Tri Thức + ?',
        },
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Được rồi! Mình nhất định sẽ thử!"',
      },
      {
        type: 'narration',
        text: 'Cậu bé ngước nhìn dòng nhiệm vụ phát sáng trên đầu, hít một hơi thật sâu rồi chạy thẳng vào trong Tiệm Sách Mộng Mơ.',
      },
    ],
    reflectionPrompt: 'Bên trong Tiệm Sách Mộng Mơ, một quyển sách kỳ lạ đang chờ cậu.',
  },
  {
    id: 'chuong-7',
    storyPart: 'intro',
    number: '07',
    title: 'Vương Quốc Axit',
    setting: 'Bên trong Tiệm Sách Mộng Mơ',
    timeOfDay: 'Khám phá trang sách đầu tiên',
    imageSrc: PIXEL_BACKDROPS.bookstoreInterior,
    imageAlt: 'Bên trong Tiệm Sách Mộng Mơ với những kệ sách gỗ ấm áp và quyển sách cổ Vương Quốc Axit phát sáng vòng xoáy xanh ngọc',
    caption: 'Cậu bé lò dò tiến đến quyển sách đầu tiên mang tên Vương Quốc Axit và bất ngờ bị hút vào bên trong.',
    blocks: [
      {
        type: 'narration',
        text: 'Bước vào bên trong Tiệm Sách Mộng Mơ yên tĩnh, cậu bé lò dò đi dọc theo lối nhỏ, tiến lại gần quyển sách cổ đang phát sáng trên bục gỗ.',
      },
      {
        type: 'narration',
        text: 'Trên trang bìa đang mở rộng hiện lên dòng chữ lấp lánh đầy bí ẩn: Vương Quốc Axit.',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Vương Quốc Axit? Đây chính là quyển sách đầu tiên mà hệ thống nhắc tới sao?"',
      },
      {
        type: 'sound',
        text: 'VÙUU! Vòng xoáy ánh sáng bỗng bùng lên, hút cậu bé thẳng vào bên trong trang sách!',
      },
    ],
    reflectionPrompt: 'Cánh cửa bước vào thế giới Khoa học tự nhiên trực quan đã chính thức mở ra!',
  },
  {
    id: 'chuong-8',
    storyPart: 1,
    number: '08',
    title: 'Người bạn mèo dẫn đường',
    setting: 'Quảng trường Vương Quốc Axit',
    timeOfDay: 'Bên trong trang sách',
    imageSrc: PIXEL_BACKDROPS.acidKingdom,
    imageAlt: 'Quảng trường Vương Quốc Axit phong cách pixel 2D top-down với tinh thể xanh ngọc, dòng suối trong veo và cổng vòm đá ấm áp',
    caption: 'Trong Vương Quốc Axit, một chú mèo dẫn đường bất ngờ xuất hiện để giúp cậu bé hiểu bài hơn.',
    blocks: [
      {
        type: 'narration',
        text: 'Ánh sáng vừa tan, cậu bé nhận ra mình đang đứng giữa quảng trường rực rỡ của Vương Quốc Axit. Bỗng từ phía cổng đá, một chú mèo đeo khăn choàng xanh lon ton bước ra.',
      },
      {
        type: 'dialogue',
        speaker: 'Mèo Dẫn Đường',
        text: '"Meow~ Chào bạn! Lần đầu xuyên vào sách phải không?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Hả?! Một... một con mèo biết nói?! Cậu định làm gì tôi?!"',
      },
      {
        type: 'dialogue',
        speaker: 'Mèo Dẫn Đường',
        text: '"Đừng sợ! Tớ là Mèo Dẫn Đường của Trang Sách Kỳ Diệu. Tớ chỉ giúp cậu hiểu bài hơn thôi!"',
      },
      {
        type: 'dialogue',
        speaker: 'Mèo Dẫn Đường',
        text: '"Giờ đi theo tôi đến nhà Bà Natri nhé, ở quán cà phê của bà có nhiều điều thú vị lắm!"',
      },
    ],
    reflectionPrompt: 'Cậu bé gật đầu bước theo Mèo Dẫn Đường tiến về phía quán cà phê rực ánh đèn thủy tinh.',
  },
  {
    id: 'chuong-9',
    storyPart: 1,
    number: '09',
    title: 'Quán Cà Phê Kỳ Diệu & Bà Natri',
    setting: 'Quán Cà Phê Kỳ Diệu',
    timeOfDay: 'Buổi sáng',
    imageSrc: PIXEL_BACKDROPS.natriCafe,
    imageAlt: 'Quán cà phê ấm cúng với dụng cụ thủy tinh phát sáng, bà lão Bà Natri tóc bạc búi gọn tròn trịa phúc hậu mặc tạp dề và Bác Mice cầm bình đun',
    caption: 'Bà Natri (Na) chào đón cậu bé và giao thử thách đầu tiên: xử lý lớp cặn trắng CaCO₃ trong bình đun của Bác Mice.',
    blocks: [
      {
        type: 'narration',
        text: 'Theo lời Mèo Dẫn Đường, cậu bé bước vào một quán cà phê cổ kính ấm cúng, ngập tràn dụng cụ pha chế bằng thủy tinh phát sáng. Sau quầy là một bà lão tóc bạc búi gọn, dáng người tròn trịa phúc hậu mặc tạp dề — Bà Natri (Na).',
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Ôi chao! Một khuôn mặt lạ lẫm! Cậu bị chóng mặt và lạc tới Vương Quốc Sắc Màu này đúng không?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Dạ vâng... Cháu tỉnh dậy ở thảm cỏ ngoài kia rồi theo Mèo Dẫn Đường tới đây. Cháu không biết làm cách nào để về nhà nữa..."',
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Đừng lo lắng quá! Muốn tìm đường về, cậu phải tích lũy Năng lượng Tri thức. Cậu có đồng ý ở lại giúp các vị khách giải quyết rắc rối không?"',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Dạ sẵn sàng! Cháu sẽ cố gắng!"',
      },
      {
        type: 'narration',
        text: 'Từ ngoài cửa gỗ đang mở rộng, một bác khách người nước ngoài dáng hơi đậm người, tay xách chiếc bình đun siêu tốc bước vào quán — Bác Mice.',
      },
      {
        type: 'dialogue',
        speaker: 'Bác Mice',
        text: '"Hello bà Natri! Oh... hôm nay quán có nhân viên mới à? Bình đun nhà tôi bị đóng lớp cặn trắng dày cộm (CaCO₃), cạo hoài không ra mà đun rất lâu sôi!"',
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Đây rồi! Thử thách đầu tiên cho cậu đây. Hãy đi theo lối cửa vòm phía sau vào Nhà Kho tìm 5 Lá Mật Thư về Acid để giúp bác Mice nhé!"',
      },
      {
        type: 'quest',
        text: 'Nhiệm vụ kích hoạt',
        quest: {
          badge: 'NHIỆM VỤ KÍCH HOẠT',
          title: 'Tìm Mẹo Tẩy Cặn Bình Đun Cho Bác Mice',
          description:
            'Đi theo hướng dẫn vào Nhà Kho Bí Ẩn của quán, giải đố mở 5 Lá Mật Thư để nắm nguyên lý Acid và tìm nguyên liệu tẩy lớp cặn CaCO₃.',
          objectives: [
            '1. Đi qua cửa vòm xuống Nhà Kho Bí Ẩn.',
            '2. Mở 5 Lá Mật Thư giới thiệu kiến thức về Acid.',
            '3. Tẩy sạch bình cho Bác Mice.',
          ],
          reward: 'Lời cảm ơn từ Bác Mice & Bà Natri',
        },
      },
      {
        type: 'narration',
        text: 'Theo bảng hướng dẫn của Bà Natri và Mèo Dẫn Đường, cậu bé bước qua cửa vòm đi xuống Nhà Kho Bí Ẩn — nơi 5 lá mật thư phát sáng bắt đầu hiện ra.',
      },
    ],
    reflectionPrompt: 'Cậu bé bước xuống nhà kho để giải mã 5 Lá Mật Thư về Acid.',
  },
  {
    id: 'chuong-10',
    storyPart: 1,
    number: '10',
    title: '5 Lá Mật Thư & Bình Đun Sáng Bóng',
    setting: 'Nhà Kho Bí Ẩn → Quầy Pha Chế',
    timeOfDay: 'Giữa trưa',
    imageSrc: PIXEL_BACKDROPS.storageVault,
    imageAlt: 'Nhà kho bí ẩn với 5 thùng mật thư phát sáng về Acid, quầy pha chế chọn giấm và Bác Mice đổ giấm tẩy sạch cặn bình đun',
    caption: 'Cậu bé mở 5 lá mật thư rồi ra quầy pha chế vận dụng kiến thức về Acid giúp Bác Mice tẩy sạch lớp cặn CaCO₃.',
    blocks: [
      {
        type: 'narration',
        text: 'Mật Thư 1: Từ "acid" bắt nguồn từ tiếng Latinh acidus (vị chua) như Acetic acid trong giấm ăn, Citric acid trong quả chanh. Định nghĩa SGK: Phân tử có nguyên tử H liên kết gốc acid, tan trong nước phân lập cation H⁺.',
      },
      {
        type: 'narration',
        text: 'Mật Thư 2: Công thức phân tử gồm hydrogen liên kết gốc acid; khi hòa tan vào nước giải phóng ion: Hydrochloric acid (HCl → H⁺ + Cl⁻), Nitric acid (HNO₃ → H⁺ + NO₃⁻) và Sulfuric acid (H₂SO₄ → 2H⁺ + SO₄²⁻).',
      },
      {
        type: 'narration',
        text: 'Mật Thư 3: Nhỏ HCl 1M lên giấy quỳ tím làm quỳ hóa ĐỎ. Tác dụng với kim loại (Mg, Fe, Zn) tạo muối và giải phóng khí H₂↑: Mg+2HCl→MgCl₂+H₂↑; Fe+2HCl→FeCl₂+H₂↑; Zn+H₂SO₄→ZnSO₄+H₂↑.',
      },
      {
        type: 'narration',
        text: 'Mật Thư 4: H₂SO₄ (Vua hóa chất) sánh như dầu, tỏa nhiều nhiệt, sản xuất phân bón, sơn, giấy; HCl tẩy gỉ thép, xử lý pH bể bơi và hỗ trợ tiêu hóa, diệt khuẩn trong dạ dày người.',
      },
      {
        type: 'narration',
        text: 'Mật Thư 5: Giấm ăn chứa Acetic acid (CH₃COOH) 2–5% hoặc nước chanh tẩy sạch cặn bình đun. Dư acid dạ dày dùng NaHCO₃ trung hòa; luôn rót từ từ H₂SO₄ đặc vào nước và đeo găng tay bảo hộ.',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Mình đã thu thập đủ 5 lá mật thư rồi! Giờ mình sẽ bước ra quầy pha chế để chọn đúng nguyên liệu phản ứng hòa tan lớp cặn CaCO₃ trong bình đun của Bác Mice!"',
      },
      {
        type: 'narration',
        text: 'Hiểu rõ nguyên lý, cậu bé bước ra quầy pha chế. Trên quầy bày sẵn Giấm ăn, Siro dâu, Nước lọc, Dầu ăn và Đường cát — hãy chọn đúng nguyên liệu tẩy sạch cặn bình đun giúp cậu bé nhé!',
        imageOverride: PIXEL_BACKDROPS.barChooseVinegar,
      },
      {
        type: 'narration',
        text: 'Cậu bé cầm chai giấm ăn đổ vào chiếc bình đun bị đóng cặn. Tức thì bọt khí CO₂↑ sủi lên rào rạt, hòa tan sạch bong lớp cặn trắng CaCO₃ cứng đầu trước niềm vui sướng của Bác Mice và Bà Natri!',
        imageOverride: PIXEL_BACKDROPS.miceVinegarKettle,
      },
      {
        type: 'dialogue',
        speaker: 'Bác Mice',
        text: '"Cảm ơn cậu bé, cảm ơn vì đã giúp đỡ."',
        imageOverride: PIXEL_BACKDROPS.miceVinegarKettle,
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Cảm ơn cháu đã giúp đỡ quán cà phê của bà!"',
        imageOverride: PIXEL_BACKDROPS.miceVinegarKettle,
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Dạ không có gì ạ!"',
        imageOverride: PIXEL_BACKDROPS.miceVinegarKettle,
      },
    ],
    reflectionPrompt: 'Thử thách đầu tiên hoàn thành mỹ mãn — nhưng buổi chiều còn một vị khách trẻ đang chờ!',
  },
  {
    id: 'chuong-11',
    storyPart: 1,
    number: '11',
    title: 'Quầy Pha Chế & Ly Nước Dâu Buổi Chiều',
    setting: 'Quán Cà Phê Bà Natri · Buổi Chiều',
    timeOfDay: 'Buổi chiều tà',
    imageSrc: PIXEL_BACKDROPS.natriCafeGirlEnter,
    imageAlt: 'Cô gái trẻ bước qua cửa gỗ mở rộng vào Quán Cà Phê Kỳ Diệu của Bà Natri vào buổi chiều nắng vàng',
    caption: 'Một cô gái trẻ bước vào Quán Cà Phê Bà Natri gọi 1 ly nước dâu, bỗng bị đau dạ dày và nhờ cậu bé tìm cách giúp đỡ.',
    blocks: [
      {
        type: 'narration',
        text: 'Buổi chiều tà, có một cô gái trẻ bước vào Quán Cà Phê Bà Natri gọi 1 ly nước dâu mát lạnh.',
        imageOverride: PIXEL_BACKDROPS.natriCafe,
      },
      {
        type: 'narration',
        text: 'Cậu bé nhanh nhẹn vào quầy pha chế kết hợp Dâu tây, Đường, Đá rồi khuấy đều mang ly nước dâu ra phục vụ cô.',
        imageOverride: PIXEL_BACKDROPS.boyServeStrawberry,
      },
      {
        type: 'narration',
        text: 'Bỗng cô gái ôm bụng nhăn mặt đau đớn, cậu bé lo lắng hỏi ngay: "Có sao không ạ?"',
        imageOverride: PIXEL_BACKDROPS.girlStomachPain,
      },
      {
        type: 'dialogue',
        speaker: 'Cô gái trẻ',
        text: '"Chắc tôi bị đau dạ dày... Bạn có cách nào giúp tôi đỡ đau dạ dày không?"',
        imageOverride: PIXEL_BACKDROPS.girlStomachPain,
      },
      {
        type: 'narration',
        text: 'Cậu bé vội chạy vào quầy pha chế. Trên quầy bày sẵn Kẹo socola, Cocacola, Baking Soda (NaHCO₃), Thuốc dạ dày và Siro dâu — hãy chọn cách giúp cô gái trung hòa lượng acid dư trong dạ dày nhé!',
        imageOverride: PIXEL_BACKDROPS.barChooseStomach,
      },
      {
        type: 'narration',
        text: 'Cậu bé nhanh chóng mang thuốc NaHCO₃ ra bàn. Cô gái ngồi ngay tại bàn từ từ uống hết ly thuốc cậu bé đưa, cảm giác nóng rát dịu xuống tức thì.',
        imageOverride: PIXEL_BACKDROPS.girlDrinkMedicine,
      },
      {
        type: 'dialogue',
        speaker: 'Cô gái trẻ',
        text: '"Ôi may quá! Uống ly nước dâu rồi được bạn chăm sóc tận tình, bụng tôi đã dịu lại và khỏi đau hẳn rồi! Cảm ơn cậu bé nhiều lắm nhé!"',
        imageOverride: PIXEL_BACKDROPS.girlThankAtTable,
      },
    ],
    reflectionPrompt: 'Kiến thức về phản ứng trung hòa acid đã giúp cô gái trẻ hết đau dạ dày và giúp cậu ghi điểm tuyệt đối.',
  },
  {
    id: 'chuong-12',
    storyPart: 1,
    number: '12',
    title: 'Bữa Tối Ấm Cúng & Hẹn Sáng Mai',
    setting: 'Bàn Ăn & Phòng Ngủ Gác Mái',
    timeOfDay: 'Đêm khuya',
    imageSrc: PIXEL_BACKDROPS.eveningDinner,
    imageAlt: 'Bữa tối ấm áp ánh nến cùng Bà Natri và Mèo Dẫn Đường, sau đó là căn phòng gác mái với bức thư vàng phát sáng',
    caption: 'Sau bữa tối, cậu bé hỏi Bà Natri khi nào được về nhà và háo hức đi ngủ chờ thử thách sáng mai tại Vương quốc Cầu Vồng.',
    blocks: [
      {
        type: 'narration',
        text: 'Sau bữa tối ấm cúng bên ánh nến, cậu bé tò mò hỏi Bà Natri:',
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Bà ơi, khi nào con mới được trở về nhà ạ?"',
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Đừng lo, con. Sáng mai, khi thức dậy, con sẽ phải hoàn thành một số câu hỏi thử thách của Vương quốc Cầu Vồng. Nếu vượt qua, vương quốc sẽ dành tặng con một món quà đặc biệt và giúp con trở về nhà."',
      },
      {
        type: 'narration',
        text: 'Cậu bé nghe vậy liền háo hức, mong chờ ngày mai đến thật nhanh. Sau đó, cậu chúc bà ngủ ngon rồi trở về phòng nghỉ ngơi, chuẩn bị cho những thử thách sắp tới.',
        imageOverride: PIXEL_BACKDROPS.atticNight,
      },
    ],
    reflectionPrompt: 'Một đêm bình yên khép lại, cậu bé háo hức chờ đón những câu hỏi thử thách của Vương quốc Cầu Vồng vào sáng mai!',
  },
  {
    id: 'chuong-13',
    storyPart: 1,
    number: '13',
    title: 'Thử Thách Sáng Mai & Chìa Khóa Cầu Vồng',
    setting: 'Phòng Ngủ Sáng Mai → Tiệm Sách Mộng Mơ',
    timeOfDay: 'Sáng hôm sau',
    imageSrc: PIXEL_BACKDROPS.morningEnvelope,
    imageAlt: 'Cậu bé thức dậy trong nắng sớm, trên bàn xuất hiện phong thư phát sáng chứa bốn câu hỏi thử thách về axit',
    caption: 'Giải mã 4 mật thư thử thách buổi sáng, nhận Chìa Khóa Cầu Vồng, cộng dồn thêm 5 điểm tri thức vào điểm hiện có, 10 đồng vàng và xuyên ánh sáng trở về tiệm sách.',
    blocks: [
      {
        type: 'narration',
        text: 'Sáng hôm sau, ánh nắng len qua khung cửa sổ. Cậu bé vừa thức dậy thì phát hiện trên bàn xuất hiện một phong thư phát sáng. Bên ngoài phong thư có dòng chữ:',
      },
      {
        type: 'dialogue',
        speaker: 'Phong thư phát sáng',
        text: '"Chào mừng con đến với thử thách tri thức! Hãy giải mã những câu hỏi dưới đây để nhận món quà bí mật và tìm đường trở về nhà."',
      },
      {
        type: 'narration',
        text: 'Cậu bé mở phong thư. Bên trong là bốn câu hỏi thử thách liên quan đến kiến thức về axit và những ứng dụng trong đời sống.',
      },
      {
        type: 'narration',
        text: 'Mật thư số 1 (Bí mật chiếc ấm): Giải thích vì sao giấm ăn có thể giúp làm sạch lớp cặn trắng xuất hiện trong ấm đun nước.',
        imageOverride: PIXEL_BACKDROPS.mt1KettleVinegar,
      },
      {
        type: 'narration',
        text: 'Mật thư số 2 (Bí mật giấy quỳ tím): Quan sát hiện tượng xảy ra khi cậu bé dùng giấy quỳ tím thử nước cốt chanh.',
        imageOverride: PIXEL_BACKDROPS.mt2LitmusLemon,
      },
      {
        type: 'narration',
        text: 'Mật thư số 3 (Bí mật đồ vật kim loại): Giải thích vì sao khi vệ sinh đồ vật bằng kim loại không nên tùy tiện sử dụng axit mạnh.',
        imageOverride: PIXEL_BACKDROPS.mt3MetalCorrosion,
      },
      {
        type: 'narration',
        text: 'Mật thư số 4 (Thử thách pha loãng axit): Lựa chọn cách thực hiện đúng và an toàn khi pha loãng dung dịch axit đậm đặc.',
        imageOverride: PIXEL_BACKDROPS.mt4DiluteAcid,
      },
      {
        type: 'narration',
        text: 'Sau khi cậu bé hoàn thành tất cả câu hỏi, những ký tự trên mật thư dần phát sáng rồi kết hợp thành hình một chiếc chìa khóa cầu vồng.',
        imageOverride: PIXEL_BACKDROPS.rainbowKeyNatri,
      },
      {
        type: 'dialogue',
        speaker: 'Bà Natri',
        text: '"Chúc mừng con! Con đã vượt qua thử thách của Vương quốc Axit. Đây chính là món quà mà vương quốc dành tặng con, đó là 5 điểm tri thức (cộng dồn thêm vào điểm hiện có của con) và 10 đồng vàng, con hãy dùng tiền này để mở khóa kĩ năng và giải quyết nhiều tình huống nhé."',
        imageOverride: PIXEL_BACKDROPS.rainbowKeyNatri,
      },
      {
        type: 'sound',
        text: 'VÙUU! Cậu bé vui mừng nhận lấy và cảm ơn bà, ngay sau đó có một luồng ánh sáng làm cậu xuyên về Tiệm Sách Mộng Mơ!',
        imageOverride: PIXEL_BACKDROPS.portalReturnBookstore,
      },
    ],
    reflectionPrompt: 'Với Chìa Khóa Cầu Vồng, +5 điểm tri thức cộng dồn vào điểm hiện có và 10 đồng vàng, hành trình mở khóa kĩ năng và khám phá tri thức vẫn đang chờ đón phía trước!',
  },
  {
    id: 'chuong-14',
    storyPart: 2,
    number: '14',
    title: 'Giấc Ngủ Trong Lớp & Lời Nhắc Của Minh',
    setting: 'Chương II · Lớp học (Vài ngày sau)',
    timeOfDay: 'Vài ngày sau · Buổi trưa → Tan học',
    imageSrc: PIXEL_BACKDROPS.classroomNap,
    imageAlt: 'Vài ngày sau khi trở về, cậu bé mặc đồng phục học sinh ngủ gật trong lớp học với thanh năng lượng trí tuệ phát sáng phía trên đầu, sau đó Minh bước đến lay vai đánh thức',
    caption: 'Vài ngày sau khi trở về từ thế giới trong sách, cậu bé ngủ gật trong lớp học với thanh năng lượng trí tuệ tích lũy từ câu chuyện trước trước khi Minh đánh thức nhắc về chuyến tham quan vườn sinh thái.',
    blocks: [
      {
        type: 'narration',
        text: 'Vài ngày sau khi trở về từ thế giới trong sách, cậu bé đang nằm ngủ gật trong lớp học. Phía trên đầu xuất hiện thanh năng lượng trí tuệ với số điểm đã tích lũy từ chương trước.',
        headBars: [
          {
            xPct: 0.53,
            yPct: 0.40,
            label: 'CẬU BÉ',
            percent: 25,
            highlight: true,
          },
        ],
      },
      {
        type: 'narration',
        text: 'Bỗng nhiên, Minh bước đến lay nhẹ vai cậu.',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Minh',
        text: '"Ê! Dậy đi, cậu ngủ gì mà say thế?"',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Ơ... có chuyện gì vậy?"',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Minh',
        text: '"Mai lớp mình đi tham quan vườn sinh thái đó! Nghe nói ở đó có nhiều loài động vật và thực vật lắm."',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Thú vị thật! Chắc có nhiều thứ để khám phá nhỉ?"',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Minh',
        text: '"Ừ! Ở đó mình sẽ được quan sát nhiều quần thể sinh vật khác nhau."',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Quần thể sinh vật... Hình như cái này mình đã học rồi đúng không? Nhưng tớ chẳng nhớ gì cả!"',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'dialogue',
        speaker: 'Minh',
        text: '"Thế mà cũng quên! Mai đi tham quan rồi đấy, tranh thủ ôn lại đi nhé!"',
        imageOverride: PIXEL_BACKDROPS.classroomMinhWake,
        headBars: [
          { xPct: 0.46, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
          { xPct: 0.71, yPct: 0.21, label: 'BẠN MINH', percent: 70, highlight: true },
        ],
      },
      {
        type: 'narration',
        text: 'Minh rời đi, cậu bé nhìn quyển sách KHTN trên bàn và bắt đầu suy nghĩ. Tan học, cậu vẫn mặc đồng phục học sinh ghé vào hiệu sách kỳ diệu để tìm hiểu lại kiến thức, chuẩn bị cho chuyến tham quan ngày mai.',
        imageOverride: PIXEL_BACKDROPS.classroomNap,
        headBars: [
          { xPct: 0.53, yPct: 0.40, label: 'CẬU BÉ', percent: 25, highlight: true },
        ],
      },
    ],
    reflectionPrompt: 'Trước chuyến tham quan vườn sinh thái ngày mai, cậu bé quyết định ghé vào hiệu sách kỳ diệu để ôn lại kiến thức về quần thể sinh vật.',
  },
  {
    id: 'chuong-15',
    storyPart: 2,
    number: '15',
    title: 'Cuốn Sách “Khu Rừng Muôn Loài”',
    setting: 'Chương II · Hiệu Sách Kỳ Diệu (Vài ngày sau)',
    timeOfDay: 'Vài ngày sau · Chiều tan học',
    imageSrc: PIXEL_BACKDROPS.greenBookShelf,
    imageAlt: 'Tan học trong bộ đồng phục học sinh tại hiệu sách kỳ diệu, cậu bé nhìn thấy cuốn sách màu xanh lá phát sáng Khu Rừng Muôn Loài bay ra khỏi kệ',
    caption: 'Vẫn mặc bộ đồng phục học sinh sau giờ tan học, cậu bé bắt gặp cuốn sách xanh lá “Khu Rừng Muôn Loài” phát sáng bay ra khỏi kệ và kích hoạt Hệ thống.',
    blocks: [
      {
        type: 'narration',
        text: 'Cậu bước đến kệ sách và bắt đầu tìm kiếm cuốn sách về quần thể sinh vật.',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Để xem nào... Quần thể sinh vật nằm ở đâu nhỉ?"',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'narration',
        text: 'Bỗng một cuốn sách màu xanh lá phát sáng, từ từ bay ra khỏi kệ. Trên bìa sách xuất hiện dòng chữ “Khu Rừng Muôn Loài”.',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Ồ! Đây chính là cuốn sách mình đang tìm!"',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'sound',
        text: 'Ting! Vừa chạm tay vào bìa sách, một luồng sáng xuất hiện. Hệ thống trong đầu lập tức kích hoạt.',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Ting! Đã xác định chủ đề khám phá: Quần thể sinh vật."',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Lại là cậu à! Bên trong cuốn sách này có gì vậy?"',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Đây là thế giới của những quần thể sinh vật. Người chơi sẽ khám phá các đặc trưng của quần thể thông qua mật thư, tình huống và thử thách. Hãy thu thập manh mối để hoàn thành hành trình."',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Nghe thú vị đấy! Bắt đầu thôi!"',
        headBars: [{ xPct: 0.50, yPct: 0.38, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'sound',
        text: 'VÙUU! Cậu bé mở cuốn sách. Một luồng sáng bao phủ lấy cậu, đưa cậu bước vào thế giới bên trong trang sách.',
        imageOverride: PIXEL_BACKDROPS.forestBookPortal,
        headBars: [{ xPct: 0.39, yPct: 0.31, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
    ],
    reflectionPrompt: 'Luồng sáng xanh lá từ cuốn sách “Khu Rừng Muôn Loài” đã đưa cậu bước vào thế giới của những quần thể sinh vật!',
  },
  {
    id: 'chuong-16',
    storyPart: 2,
    number: '16',
    title: 'Dịch chuyển vào rừng',
    setting: 'Thế giới Rừng · Bìa rừng ngập nắng',
    timeOfDay: 'Cảnh 2 · Gặp lại Mèo Dẫn Đường',
    imageSrc: PIXEL_BACKDROPS.forestCatMeeting,
    imageAlt: 'Trong khu rừng bao la ngập nắng, cậu bé cầm Sách kiến thức Quần thể sinh vật vui mừng gặp lại chú mèo đeo kính thắt khăn xanh giống ở nhà Bà Natri',
    caption: 'Màn hình chớp trắng mở ra Thế giới Rừng; cậu bé nhận Sách kiến thức và bất ngờ gặp lại Mèo Dẫn Đường với nhiệm vụ giải cứu khu rừng.',
    blocks: [
      {
        type: 'sound',
        text: 'CHỚP! Màn hình chớp trắng. Các ô pixel tan ra rồi ghép lại thành khu rừng bao la.',
        imageOverride: PIXEL_BACKDROPS.forestArrival,
        headBars: [{ xPct: 0.5, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Chào mừng đến Thế giới Rừng. Bạn đã nhận Sách kiến thức: Quần thể sinh vật."',
        imageOverride: PIXEL_BACKDROPS.forestArrival,
        headBars: [{ xPct: 0.5, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '(nhìn quanh, kinh ngạc) "Đây là... đâu vậy? Cuốn sách này sao lại ở trong tay mình?"',
        imageOverride: PIXEL_BACKDROPS.forestArrival,
        headBars: [{ xPct: 0.5, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'narration',
        text: 'Từ lối mòn phủ nắng, một chú mèo đeo kính nhỏ với chiếc khăn xanh dương bước ra vẫy tay — y hệt chú mèo cậu từng gặp ở nhà Bà Natri!',
        imageOverride: PIXEL_BACKDROPS.forestCatMeeting,
        headBars: [{ xPct: 0.49, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Mèo Dẫn Đường',
        text: '"Lại gặp cậu nữa nè! Hôm nay có nhiệm vụ mới đây."',
        imageOverride: PIXEL_BACKDROPS.forestCatMeeting,
        headBars: [{ xPct: 0.49, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Đó là gì vậy?"',
        imageOverride: PIXEL_BACKDROPS.forestCatMeeting,
        headBars: [{ xPct: 0.49, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Mèo Dẫn Đường',
        text: '"Khu rừng này đã bị quái vật tấn công và tàn phá. Cậu hãy giải cứu khu rừng sẽ nhận được phần thưởng điểm Trí tuệ! Trước tiên, bạn muốn thay trang phục không?"',
        imageOverride: PIXEL_BACKDROPS.forestCatMeeting,
        headBars: [{ xPct: 0.49, yPct: 0.25, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
    ],
    reflectionPrompt: 'Gặp lại chú mèo quen thuộc từ nhà Bà Natri, cậu bé nhận nhiệm vụ giải cứu khu rừng và chọn trang phục trước khi lên đường.',
  },
  {
    id: 'chuong-17',
    storyPart: 2,
    number: '17',
    title: 'Thần Sóc',
    setting: 'Đường mòn Khu Rừng Cổ',
    timeOfDay: 'Cảnh 3 · Thử thách Câu 1 & Câu 2',
    imageSrc: PIXEL_BACKDROPS.squirrelGod,
    imageAlt: 'Trên đường mòn trong rừng, một vị Thần Sóc khổng lồ phát sáng đứng trước mặt cậu bé',
    caption: 'Thần Sóc khổng lồ phát sáng xuất hiện trên đường mòn, đặt hai câu hỏi về khái niệm và mật độ quần thể sinh vật.',
    blocks: [
      {
        type: 'narration',
        text: 'Trên đường mòn, một con sóc khổng lồ phát sáng nhảy xuống trước mặt cậu bé.',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Sóc',
        text: '"Ta là thần Sóc của khu rừng này. Muốn đi qua, ngươi phải trả lời đúng hai câu hỏi."',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Được ạ. Cháu sẽ cố gắng."',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Sóc',
        text: '"Câu 1: Trong các nhóm động vật sau, nhóm nào là một quần thể sinh vật?"',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Sóc',
        text: '"Đúng rồi! Ngươi có chút hiểu biết đấy."',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Sóc',
        text: '"Câu 2: Mật độ quần thể là gì?"',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Sóc',
        text: '"Tốt! Ngươi qua được rồi. Phía trước có một căn nhà gỗ, hãy vào đó."',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Cảm ơn thần Sóc ạ!"',
        headBars: [{ xPct: 0.34, yPct: 0.27, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
    ],
    reflectionPrompt: 'Vượt qua 2 câu hỏi của Thần Sóc, cậu bé tiến về phía căn nhà gỗ rực ánh đèn giữa rừng.',
  },
  {
    id: 'chuong-18',
    storyPart: 2,
    number: '18',
    title: 'Căn nhà gỗ và Nhân Mã',
    setting: 'Căn nhà gỗ bên hồ cá chép',
    timeOfDay: 'Cảnh 4 · Câu 3, Câu 4 & Sách Phép Thuật',
    imageSrc: PIXEL_BACKDROPS.centaurCabin,
    imageAlt: 'Trong căn nhà gỗ có giá sách và cửa sổ nhìn ra đàn cá chép dưới hồ, Nhân Mã cầm cuốn sách phép thuật Lửa và Sét trò chuyện cùng cậu bé',
    caption: 'Nhân Mã giữ tri thức thử thách cậu bằng tỉ lệ giới tính và tình huống đàn cá chép ngoài cửa sổ trước khi trao bảo vật.',
    blocks: [
      {
        type: 'narration',
        text: 'Cậu bé bước vào căn nhà gỗ. Trong góc, một nhân mã đang đứng cạnh giá sách.',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Xin chào, có ai ở đây không ạ?"',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Ta là Nhân Mã, người giữ tri thức nơi này. Trả lời đúng hai câu thì ta sẽ trao cho ngươi một món bảo vật."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Câu 3: Tỉ lệ giới tính của quần thể có ý nghĩa gì?"',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Ngươi hiểu nhanh đấy."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Câu 4 (tình huống thực tế): Nhìn ra ngoài kia, nơi đàn cá chép đang chen chúc ở góc hồ — các cá thể cùng loài cùng sinh sống trong một sinh cảnh vào một thời điểm nhất định, gọi là gì?"',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Ngươi nhìn đúng rồi. Đàn cá cùng loài trong cùng một khu vực chính là một quần thể."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 25, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Rất tốt. Hãy nhận lấy."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'narration',
        text: 'Nhân Mã trao Sách phép thuật: Lửa và Sét. Sách phát sáng rực rỡ khi cậu bé cầm lấy.',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '(cầm sách, phấn khích) "Sách này bắn ra lửa và sét sao?!"',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Nhân Mã',
        text: '"Đúng vậy. Hãy dùng nó để vượt qua đầm lầy phía trước."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Bạn đã nhận được +5 điểm Trí tuệ."',
        headBars: [{ xPct: 0.30, yPct: 0.29, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
    ],
    reflectionPrompt: 'Cậu bé đã sở hữu Sách phép thuật: Lửa và Sét cùng +5 điểm Trí tuệ (tổng đạt 30%) trước khi bước ra đầm lầy.',
  },
  {
    id: 'chuong-19',
    storyPart: 2,
    number: '19',
    title: 'Đầm lầy quái vật',
    setting: 'Đầm lầy tối tăm ngoài căn nhà gỗ',
    timeOfDay: 'Cảnh 5 · Sức mạnh Lửa và Sét',
    imageSrc: PIXEL_BACKDROPS.monsterSwamp,
    imageAlt: 'Quái vật pixel trồi lên từ đầm lầy đen ngòm, cậu bé mở Sách phép thuật bắn ra lửa và sét đánh tan lũ quái',
    caption: 'Bao quanh bởi quái vật pixel trồi lên từ đầm lầy, cậu bé mở sách giải phóng luồng Lửa và Sét đẩy lùi toàn bộ mối nguy.',
    blocks: [
      {
        type: 'narration',
        text: 'Cậu bước ra khỏi nhà. Phía trước là đầm lầy đen ngòm, quái vật pixel từ dưới nước trồi lên bao quanh.',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '(lùi lại một bước, siết sách) "Nhiều quá! Mình phải làm sao đây?"',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'sound',
        text: 'XOẸT — ĐÙNG! Cậu bé mở sách, lửa và sét tỏa ra. Các quái vật lần lượt bị hạ.',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '"Lên nào!"',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'narration',
        text: 'Sau khi quái cuối cùng biến mất, một bóng sáng uy nghiêm hiện ra giữa đầm lầy.',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Phát hiện một thực thể mạnh mẽ phía trước."',
        headBars: [{ xPct: 0.29, yPct: 0.32, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
    ],
    reflectionPrompt: 'Đầm lầy quái vật đã bị quét sạch bởi Lửa và Sét — thực thể bí ẩn trong quầng sáng xanh sắp lộ diện.',
  },
  {
    id: 'chuong-20',
    storyPart: 2,
    number: '20',
    title: 'Vị Thần Rừng',
    setting: 'Thánh địa giữa Khu Rừng & Cánh Cổng Ánh Sáng',
    timeOfDay: 'Cảnh 6 · Thử thách cuối Câu 5, 6, 7',
    imageSrc: PIXEL_BACKDROPS.forestGod,
    imageAlt: 'Vị Thần Rừng toàn thân phủ cây cỏ tỏa hào quang xanh ngọc trước cánh cổng ánh sáng tròn rực rỡ',
    caption: 'Thần Rừng kiểm tra trí tuệ lần cuối với 3 câu hỏi về kích thước quần thể, đường cong chữ J và sức chứa môi trường K.',
    blocks: [
      {
        type: 'narration',
        text: 'Bóng sáng hóa thành một vị thần uy nghiêm, toàn thân phủ cây cỏ.',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Rừng',
        text: '"Ta là Thần Rừng, người bảo vệ khu rừng này. Ngươi đã cứu ta, nên ta sẽ thử trí tuệ của ngươi lần cuối. Trả lời đúng cả ba câu, ta sẽ ban thưởng."',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Rừng',
        text: '"Câu 5: Sinh sản, tử vong và nhập cư – xuất cư ảnh hưởng thế nào đến kích thước quần thể?"',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Rừng',
        text: '"Câu 6: Quần thể tăng trưởng theo đường cong hình chữ J xảy ra khi nào?"',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Rừng',
        text: '"Câu 7: Sức chứa của môi trường (K) là gì?"',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 30, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Thần Rừng',
        text: '"Ngươi xứng đáng nhận thưởng."',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Bạn nhận được +20 điểm Trí tuệ (tổng đạt tối đa). Cánh cổng ánh sáng đã mở."',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '(mỉm cười) "Cảm ơn Thần Rừng. Cháu sẽ dùng kiến thức này thật tốt."',
        headBars: [{ xPct: 0.31, yPct: 0.33, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
    ],
    reflectionPrompt: 'Trả lời đúng cả ba câu hỏi cuối cùng, thanh Trí tuệ bùng sáng tối đa 100% và cánh cổng ánh sáng mở ra!',
  },
  {
    id: 'chuong-21',
    storyPart: 2,
    number: '21',
    title: 'Kết thúc',
    setting: 'Phòng học quen thuộc · Ánh nắng chiều',
    timeOfDay: 'Cảnh 7 · Hoàn thành Hành trình Trí Tuệ',
    imageSrc: PIXEL_BACKDROPS.classroomBio8,
    imageAlt: 'Cậu bé mỉm cười ngồi tại bàn học đầy nắng với quyển sách Sinh học 8 màu xanh lá nằm yên trên bàn',
    caption: 'Bước qua cánh cổng ánh sáng trở về lớp học với Thanh Trí tuệ 100%, cậu mỉm cười nhìn quyển Sinh học 8 trên bàn.',
    blocks: [
      {
        type: 'sound',
        text: 'Cậu bé bước qua cánh cổng ánh sáng. Màn hình trắng dần, rồi hiện lại phòng học quen thuộc.',
        headBars: [{ xPct: 0.50, yPct: 0.24, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
      {
        type: 'narration',
        text: 'Thanh Trí tuệ đã đầy 100%. Quyển Sinh học 8 nằm yên trên bàn.',
        headBars: [{ xPct: 0.50, yPct: 0.24, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Cậu bé',
        text: '(nhìn quyển sách, mỉm cười) "Hóa ra học thật sự có ích."',
        headBars: [{ xPct: 0.50, yPct: 0.24, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
      {
        type: 'dialogue',
        speaker: 'Hệ thống',
        text: '"Chúc mừng! Bạn đã hoàn thành Hành trình Trí Tuệ."',
        headBars: [{ xPct: 0.50, yPct: 0.24, label: 'CẬU BÉ', percent: 100, highlight: true }],
      },
    ],
    reflectionPrompt: 'Hành trình Trí Tuệ khép lại trọn vẹn — kiến thức không còn là những dòng chữ khô khan mà đã hóa thành trải nghiệm sống động.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'water-cycle',
    topicLabel: 'Quá trình tự nhiên · Vòng tuần hoàn nước',
    question: 'Khi nhiệt độ Mặt Trời tăng cao, tốc độ của quá trình nào diễn ra mạnh nhất trên mặt biển và sông hồ?',
    hint: 'Hãy thử kéo thanh Nhiệt độ Mặt Trời lên cao trong mô phỏng Vòng tuần hoàn nước.',
    options: [
      'Nước bốc hơi thành hơi nước bay lên cao',
      'Nước đóng băng ngay trên mặt biển',
      'Mưa rơi xuống làm giảm nhiệt độ Mặt Trời',
      'Dòng chảy ngầm ngừng chuyển động hoàn toàn',
    ],
    correctIndex: 0,
    explanation: 'Nhiệt năng từ Mặt Trời làm các phân tử nước chuyển động nhanh hơn, phá vỡ liên kết bề mặt để bốc hơi lên khí quyển.',
  },
  {
    id: 'q2',
    topic: 'water-cycle',
    topicLabel: 'Quá trình tự nhiên · Vòng tuần hoàn nước',
    question: 'Vai trò chính của thảm thực vật (rừng cây) trong vòng tuần hoàn nước trên đất liền là gì?',
    hint: 'Quan sát lượng dòng chảy mặt và nước ngấm khi thay đổi thanh Độ che phủ rừng.',
    options: [
      'Ngăn không cho hơi nước ngưng tụ thành mây',
      'Giữ nước lại trong đất, hạn chế xói mòn và lũ quét',
      'Làm nước mưa rơi nhanh hơn xuống biển',
      'Triệt tiêu hoàn toàn quá trình bay hơi',
    ],
    correctIndex: 1,
    explanation: 'Tán cây và rễ thực vật làm chậm dòng chảy mặt, giúp nước mưa thấm sâu xuống tầng đất thành nước ngầm.',
  },
  {
    id: 'q3',
    topic: 'circuit',
    topicLabel: 'Thí nghiệm Vật lý · Mạch điện một chiều',
    question: 'Trong thí nghiệm mạch điện kín, khi giữ nguyên điện trở của bóng đèn và tăng hiệu điện thế nguồn từ 6 V lên 12 V, điều gì xảy ra?',
    hint: 'Thử đóng công tắc K và tăng thanh Hiệu điện thế nguồn (U) trong mô phỏng Mạch điện.',
    options: [
      'Cường độ dòng điện giảm một nửa và đèn mờ đi',
      'Cường độ dòng điện tăng gấp đôi và đèn sáng mạnh hơn',
      'Bóng đèn tắt vì dòng điện đứng yên',
      'Điện trở của dây dẫn tự động tăng gấp mười lần',
    ],
    correctIndex: 1,
    explanation: 'Theo định luật Ohm (I = U / R), khi R không đổi và U tăng gấp đôi thì cường độ dòng điện I cũng tăng gấp đôi.',
  },
  {
    id: 'q4',
    topic: 'circuit',
    topicLabel: 'Thí nghiệm Vật lý · Mạch điện một chiều',
    question: 'So với mắc nối tiếp 2 bóng đèn giống nhau vào cùng một nguồn điện, khi mắc song song 2 bóng đèn thì độ sáng mỗi đèn như thế nào?',
    hint: 'Chuyển chế độ mạch từ "2 Đèn nối tiếp" sang "2 Đèn song song" để quan sát độ sáng.',
    options: [
      'Mỗi đèn sáng hơn vì nhận đủ hiệu điện thế của nguồn',
      'Cả hai đèn đều tắt ngay lập tức',
      'Mỗi đèn tối đi một nửa so với mạch nối tiếp',
      'Chỉ có đèn đầu tiên phát sáng',
    ],
    correctIndex: 0,
    explanation: 'Trong mạch song song, hiệu điện thế trên mỗi nhánh bằng hiệu điện thế nguồn U, nên mỗi đèn nhận dòng điện lớn hơn và sáng rõ hơn.',
  },
  {
    id: 'q5',
    topic: 'photosynthesis',
    topicLabel: 'Mô hình Sinh học · Quá trình quang hợp',
    question: 'Cây xanh sử dụng những nguyên liệu đầu vào nào để tổng hợp chất hữu cơ (glucozơ) và giải phóng khí oxi?',
    hint: 'Quan sát các phân tử đi vào mạch gỗ và khí khổng trong mô hình Quang hợp.',
    options: [
      'Khí oxi (O₂) và đường glucozơ',
      'Khí cacbonic (CO₂), nước (H₂O) và năng lượng ánh sáng',
      'Chỉ cần khí nitơ trong đất và gió',
      'Nhiệt độ cao và bóng tối hoàn toàn',
    ],
    correctIndex: 1,
    explanation: 'Diệp lục trong lục lạp hấp thụ năng lượng ánh sáng để chuyển hóa CO₂ và H₂O thành glucozơ (C₆H₁₂O₆) và giải phóng O₂.',
  },
  {
    id: 'q6',
    topic: 'photosynthesis',
    topicLabel: 'Mô hình Sinh học · Quá trình quang hợp',
    question: 'Khi đất quá khô hạn (độ ẩm đất xuống rất thấp), phản ứng tự vệ nào của lá cây làm tốc độ quang hợp giảm mạnh?',
    hint: 'Kéo thanh Độ ẩm đất xuống dưới 20% trong mô hình Quang hợp và quan sát khí khổng.',
    options: [
      'Khí khổng đóng lại để hạn chế thoát hơi nước, làm giảm lượng CO₂ đi vào lá',
      'Mạch gỗ đẩy nước chảy ngược xuống rễ',
      'Lục lạp ngừng hấp thụ CO₂ và chuyển thành rễ cây',
      'Cây tự động hút nhiều ánh sáng hơn để bù đắp',
    ],
    correctIndex: 0,
    explanation: 'Khi thiếu nước, tế bào khí khổng khép lại để giữ nước cho cây, đồng thời vô tình hạn chế khí CO₂ khuếch tán vào lá.',
  },
];

export interface AcidChallengeQuestion {
  id: string;
  code: string;
  title: string;
  topicLabel: string;
  relatedLetterId: SecretLetterKey;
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

export const ACID_THEORY_CHALLENGES: AcidChallengeQuestion[] = [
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
      'Axit axetic (CH₃COOH) trong giấm ăn phản ứng với canxi cacbonat (CaCO₃) trong lớp cặn đá vôi tạo thành muối tan, nước và khí CO₂↑ sủi bọt giúp làm sạch đáy ấm.',
  },
  {
    id: 'mt-2',
    code: 'MẬT THƯ SỐ 2',
    title: 'BÍ MẬT GIẤY QUỲ TÍM',
    topicLabel: 'Mật thư số 2 · Bí mật giấy quỳ tím',
    relatedLetterId: 'letter-3',
    imageSrc: PIXEL_BACKDROPS.mt2LitmusLemon,
    imageAlt: 'Minh họa vắt nước cốt chanh lên dải giấy quỳ tím trên đĩa sứ làm phần thấm nước chanh chuyển sang màu đỏ',
    hint: 'Nước cốt chanh có vị chua vì chứa axit hữu cơ. Hãy nhớ lại màu sắc của giấy quỳ tím khi gặp dung dịch có tính axit.',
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

export interface ForestQuizOption {
  letter: string;
  text: string;
}

export interface ForestQuizQuestion {
  id: string;
  numberLabel: string;
  sceneId: 'chuong-17' | 'chuong-18' | 'chuong-20';
  beatId: string;
  guardianName: 'Thần Sóc' | 'Nhân Mã' | 'Thần Rừng';
  situationNote?: string;
  question: string;
  options: ForestQuizOption[];
  correctIndex: number;
  rightDialogue: string;
  wrongDialogue: string;
  wrongExplanations: Record<number, string>;
  rightCue: string;
}

export const FOREST_POPULATION_QUESTIONS: ForestQuizQuestion[] = [
  {
    id: 'ch2-q1',
    numberLabel: 'Câu 1',
    sceneId: 'chuong-17',
    beatId: 'chuong-17-b-3',
    guardianName: 'Thần Sóc',
    question: 'Trong các nhóm động vật sau, nhóm nào là một quần thể sinh vật?',
    options: [
      {
        letter: 'A',
        text: 'Các con sóc đang sống trong cùng một khu rừng, cùng loài, có khả năng sinh sản với nhau',
      },
      {
        letter: 'B',
        text: 'Các con sóc và các con chim sống chung trên một cây',
      },
      {
        letter: 'C',
        text: 'Tất cả các loài động vật có trong khu rừng',
      },
      {
        letter: 'D',
        text: 'Một con sóc sống riêng lẻ trên cành cây',
      },
    ],
    correctIndex: 0,
    rightDialogue: 'Thần Sóc: "Đúng rồi! Ngươi có chút hiểu biết đấy."',
    wrongDialogue: 'Thần Sóc: "Chưa đúng. Suy nghĩ lại nhé."',
    wrongExplanations: {
      1: 'Đáp án B sai vì sóc và chim thuộc hai loài khác nhau, không thể tạo thành một quần thể (chúng thuộc quần xã).',
      2: 'Đáp án C sai vì tập hợp tất cả các loài động vật trong rừng gồm rất nhiều loài khác nhau — đó là nhiều loài cùng sống trong quần xã, không phải một quần thể.',
      3: 'Đáp án D sai vì chỉ có một con sóc đơn lẻ (một cá thể), chưa có nhiều cá thể cùng loài sinh sống và sinh sản với nhau.',
    },
    rightCue:
      'Quần thể sinh vật phải là tập hợp nhiều cá thể CÙNG LOÀI, cùng sống trong một khoảng không gian và có khả năng sinh sản tạo thế hệ mới!',
  },
  {
    id: 'ch2-q2',
    numberLabel: 'Câu 2',
    sceneId: 'chuong-17',
    beatId: 'chuong-17-b-5',
    guardianName: 'Thần Sóc',
    question: 'Mật độ quần thể là gì?',
    options: [
      {
        letter: 'A',
        text: 'Số cá thể trên một đơn vị diện tích hoặc thể tích',
      },
      {
        letter: 'B',
        text: 'Tỉ lệ đực cái trong quần thể',
      },
    ],
    correctIndex: 0,
    rightDialogue:
      'Thần Sóc: "Tốt! Ngươi qua được rồi. Phía trước có một căn nhà gỗ, hãy vào đó."',
    wrongDialogue: 'Thần Sóc: "Chưa đúng. Suy nghĩ lại nhé."',
    wrongExplanations: {
      1: 'Đáp án B sai vì số lượng đực và cái so với nhau gọi là “tỉ lệ giới tính”, không phải mật độ quần thể.',
    },
    rightCue:
      'Mật độ quần thể cho biết mức độ tập trung cá thể dày hay thưa — được tính bằng số cá thể trên một đơn vị diện tích hoặc thể tích!',
  },
  {
    id: 'ch2-q3',
    numberLabel: 'Câu 3',
    sceneId: 'chuong-18',
    beatId: 'chuong-18-b-3',
    guardianName: 'Nhân Mã',
    question: 'Tỉ lệ giới tính của quần thể có ý nghĩa gì?',
    options: [
      {
        letter: 'A',
        text: 'Ảnh hưởng đến khả năng sinh sản và phát triển của quần thể',
      },
      {
        letter: 'B',
        text: 'Chỉ để phân loại loài',
      },
    ],
    correctIndex: 0,
    rightDialogue: 'Nhân Mã: "Ngươi hiểu nhanh đấy."',
    wrongDialogue: 'Nhân Mã: "Hãy suy nghĩ lại nhé."',
    wrongExplanations: {
      1: 'Đáp án B sai vì việc phân loại loài dựa vào đặc điểm hình thái và di truyền, còn tỉ lệ giới tính (đực/cái) quyết định hiệu quả ghép đôi sinh sản của quần thể.',
    },
    rightCue:
      'Tỉ lệ giới tính cho thấy tiềm năng sinh sản, mức độ duy trì nòi giống và phát triển của quần thể!',
  },
  {
    id: 'ch2-q4',
    numberLabel: 'Câu 4 (tình huống thực tế)',
    sceneId: 'chuong-18',
    beatId: 'chuong-18-b-5',
    guardianName: 'Nhân Mã',
    situationNote:
      'Nhân Mã chỉ ra ngoài cửa sổ, nơi một đàn cá chép đông đúc đang chen chúc ở góc hồ.',
    question:
      'Nhìn ra ngoài kia, các cá thể cùng loài cùng sinh sống trong một sinh cảnh vào một thời điểm nhất định, gọi là gì?',
    options: [
      { letter: 'A', text: 'Quần thể sinh vật' },
      { letter: 'B', text: 'Quần xã sinh vật' },
      { letter: 'C', text: 'Hệ sinh thái' },
      { letter: 'D', text: 'Loài sinh vật' },
    ],
    correctIndex: 0,
    rightDialogue:
      'Nhân Mã: "Ngươi nhìn đúng rồi. Đàn cá cùng loài trong cùng một khu vực chính là một quần thể."',
    wrongDialogue: 'Nhân Mã: "Hãy nhìn kỹ lại đàn cá nhé."',
    wrongExplanations: {
      1: 'Đáp án B sai vì Quần xã sinh vật phải gồm nhiều loài khác nhau cùng sống trong một sinh cảnh, còn ở góc hồ chỉ là một đàn cá chép cùng loài.',
      2: 'Đáp án C sai vì Hệ sinh thái bao gồm cả quần xã đa loài và môi trường vô sinh (nước, ánh sáng, nhiệt độ...) tác động qua lại.',
      3: 'Đáp án D sai vì “Loài sinh vật” là khái niệm phân loại chung ở mọi nơi, còn ở đây đang nói đến nhóm cá thể cùng loài sống tại một sinh cảnh và thời điểm cụ thể.',
    },
    rightCue:
      'Một nhóm cá thể CÙNG LOÀI (cá chép) sống trong cùng một sinh cảnh (góc hồ) vào cùng thời điểm chính là khái niệm chuẩn của Quần thể sinh vật!',
  },
  {
    id: 'ch2-q5',
    numberLabel: 'Câu 5',
    sceneId: 'chuong-20',
    beatId: 'chuong-20-b-2',
    guardianName: 'Thần Rừng',
    question:
      'Sinh sản, tử vong và nhập cư – xuất cư ảnh hưởng thế nào đến kích thước quần thể?',
    options: [
      { letter: 'A', text: 'Làm kích thước quần thể thay đổi' },
      { letter: 'B', text: 'Không ảnh hưởng' },
    ],
    correctIndex: 0,
    rightDialogue: 'Thần Rừng: "Chính xác! Đó là những nhân tố làm kích thước quần thể biến động."',
    wrongDialogue: 'Thần Rừng: "Hãy suy nghĩ kỹ hơn."',
    wrongExplanations: {
      1: 'Đáp án B sai vì sinh sản và nhập cư làm TĂNG số lượng cá thể, còn tử vong và xuất cư làm GIẢM số lượng cá thể trong quần thể.',
    },
    rightCue:
      'Số lượng cá thể tăng lên nhờ sinh sản + nhập cư và giảm đi do tử vong + xuất cư → làm kích thước quần thể thay đổi!',
  },
  {
    id: 'ch2-q6',
    numberLabel: 'Câu 6',
    sceneId: 'chuong-20',
    beatId: 'chuong-20-b-3',
    guardianName: 'Thần Rừng',
    question: 'Quần thể tăng trưởng theo đường cong hình chữ J xảy ra khi nào?',
    options: [
      { letter: 'A', text: 'Nguồn sống không giới hạn' },
      { letter: 'B', text: 'Nguồn sống bị giới hạn' },
    ],
    correctIndex: 0,
    rightDialogue: 'Thần Rừng: "Đúng! Đường cong hình chữ J biểu thị sự tăng trưởng theo tiềm năng sinh học."',
    wrongDialogue: 'Thần Rừng: "Hãy suy nghĩ kỹ hơn."',
    wrongExplanations: {
      1: 'Đáp án B sai vì khi nguồn sống bị giới hạn (cạnh tranh thức ăn, nơi ở), quần thể sẽ tăng trưởng chậm lại và uốn cong hình chữ S (tăng trưởng thực tế).',
    },
    rightCue:
      'Khi môi trường hoàn toàn thuận lợi và nguồn sống dồi dào không giới hạn, số lượng cá thể tăng nhanh liên tục tạo đồ thị hình chữ J!',
  },
  {
    id: 'ch2-q7',
    numberLabel: 'Câu 7',
    sceneId: 'chuong-20',
    beatId: 'chuong-20-b-4',
    guardianName: 'Thần Rừng',
    question: 'Sức chứa của môi trường (K) là gì?',
    options: [
      {
        letter: 'A',
        text: 'Số lượng cá thể tối đa môi trường có thể nuôi dưỡng ổn định',
      },
      {
        letter: 'B',
        text: 'Số loài tối đa trong hệ sinh thái',
      },
    ],
    correctIndex: 0,
    rightDialogue: 'Thần Rừng: "Ngươi xứng đáng nhận thưởng."',
    wrongDialogue: 'Thần Rừng: "Hãy suy nghĩ kỹ hơn."',
    wrongExplanations: {
      1: 'Đáp án B sai vì sức chứa K đo giới hạn số cá thể của một quần thể mà nguồn sống môi trường đáp ứng được, không phải số lượng loài của cả hệ sinh thái.',
    },
    rightCue:
      'Sức chứa (K) là ngưỡng số lượng cá thể tối đa của quần thể mà môi trường đó có thể nuôi dưỡng lâu dài và ổn định!',
  },
];

export interface ForestOutfitItem {
  id: 'uniform' | 'ranger' | 'knight';
  title: string;
  tierLabel: string;
  price: number;
  subtitle: string;
  thumbImg: string;
  reply: string;
}

export const CH2_FOREST_OUTFITS: ForestOutfitItem[] = [
  {
    id: 'uniform',
    title: 'Đồng phục Học Sinh',
    tierLabel: 'Mặc sẵn · 0 xu',
    price: 0,
    subtitle: 'Áo sơ mi trắng & khăn quàng đỏ',
    thumbImg: PIXEL_BACKDROPS.forestCatMeeting,
    reply:
      'Mèo Dẫn Đường: "Giữ nguyên đồng phục học sinh (0 xu) cũng rất gọn gàng! Cùng đi gặp Thần Sóc thôi!"',
  },
  {
    id: 'ranger',
    title: 'Áo Choàng Thám Hiểm Rừng',
    tierLabel: 'Giá rẻ · 4 xu',
    price: 4,
    subtitle: 'Áo choàng xanh ngọc, túi da & ủng thám hiểm',
    thumbImg: PIXEL_BACKDROPS.ch2OutfitRanger,
    reply:
      'Mèo Dẫn Đường: "Đã trừ 4 xu và mặc Áo Choàng Thám Hiểm Rừng cho cậu ngay rồi nè! Hợp với khu rừng cổ lắm!"',
  },
  {
    id: 'knight',
    title: 'Giáp Hiệp Sĩ Tri Thức',
    tierLabel: 'Cao cấp · 8 xu',
    price: 8,
    subtitle: 'Giáp ngọc bích viền vàng & áo choàng chiến đấu',
    thumbImg: PIXEL_BACKDROPS.ch2OutfitKnight,
    reply:
      'Mèo Dẫn Đường: "Đã trừ 8 xu và trang bị Giáp Hiệp Sĩ Tri Thức cho cậu ngay rồi! Quái vật đầm lầy cũng phải nể phục!"',
  },
];

export const CH2_OUTFIT_PRICE_MAP: Record<'uniform' | 'ranger' | 'knight', number> = {
  uniform: 0,
  ranger: 4,
  knight: 8,
};

export function getCh2OutfitBackdrop(
  baseSrc: string,
  outfit?: 'uniform' | 'ranger' | 'knight' | null
): string {
  if (!outfit || outfit === 'uniform') return baseSrc;
  if (baseSrc === PIXEL_BACKDROPS.forestCatMeeting) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.forestCatMeetingRanger
      : PIXEL_BACKDROPS.forestCatMeetingKnight;
  }
  if (baseSrc === PIXEL_BACKDROPS.squirrelGod) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.squirrelGodRanger
      : PIXEL_BACKDROPS.squirrelGodKnight;
  }
  if (baseSrc === PIXEL_BACKDROPS.centaurCabin) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.centaurCabinRanger
      : PIXEL_BACKDROPS.centaurCabinKnight;
  }
  if (baseSrc === PIXEL_BACKDROPS.monsterSwamp) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.monsterSwampRanger
      : PIXEL_BACKDROPS.monsterSwampKnight;
  }
  if (baseSrc === PIXEL_BACKDROPS.forestGod) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.forestGodRanger
      : PIXEL_BACKDROPS.forestGodKnight;
  }
  if (baseSrc === PIXEL_BACKDROPS.classroomBio8) {
    return outfit === 'ranger'
      ? PIXEL_BACKDROPS.classroomBio8Ranger
      : PIXEL_BACKDROPS.classroomBio8Knight;
  }
  return baseSrc;
}



