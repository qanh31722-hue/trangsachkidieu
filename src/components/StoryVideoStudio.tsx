import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Backpack,
  CheckCircle2,
  Coins,
  Download,
  Film,
  Mail,
  MousePointerClick,
  Music,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  ScrollText,
  UserCheck,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  ACID_THEORY_CHALLENGES,
  CH2_FOREST_OUTFITS,
  FOREST_POPULATION_QUESTIONS,
  getCh2OutfitBackdrop,
  HeadBarOverlay,
  KnowledgeBarEntry,
  LETTER_ILLUSTRATIONS,
  PIXEL_BACKDROPS,
  QuestPayload,
  SECRET_LETTER_CARDS,
  SecretLetterKey,
  STORY_CHAPTERS,
} from '../data/storyData';
import {
  BoyBackpackModal,
  buildStoryProgressBackpack,
} from './BoyBackpackModal';
import { MorningRpgChallengeStage } from './MorningRpgChallengeStage';
import {
  getHintFocusForChallenge,
  HintFocusKey,
  SecretLetterInfographicModal,
} from './SecretLetterInfographicModal';
import { SystemAwakeningNameCard } from './SystemAwakeningNameCard';
import { IntroDragKnowledgeMiniGame } from './IntroDragKnowledgeMiniGame';
import { COVER_ILLUSTRATION_SRC } from './TitleCoverPage';
import {
  getDisplayPlayerName,
  isProtagonistSpeaker,
  personalizeAwakenedText,
} from '../utils/playerName';
import {
  playAcidDropFizzSound,
  playErrorTapSound,
  playAllLettersVictorySound,
  playMailboxClickSound,
  playSecretLetterCollectSound,
  playSuccessChimeSound,
} from '../utils/soundEffects';
import { triggerAppScreenShake } from '../utils/screenShake';
import {
  BarStomachChoice,
  BarVinegarChoice,
  Ch2OutfitId,
  hasMeaningfulVideoProgress,
  IntroMinhChoice,
  IntroMomChoice,
  loadVideoProgress,
  saveVideoProgress,
} from '../utils/gameProgress';
import {
  BAC_MICE_SPRITE_SRC,
  extractTransparentBoySprite,
  extractTransparentWhiteBgSprite,
  GUIDE_CAT_SPRITE_SRC,
  MAIN_BOY_SPRITE_SRC,
  MINH_SPRITE_SRC,
  MOM_PORTRAIT_SRC,
  YOUNG_GIRL_SPRITE_SRC,
} from '../utils/pixelSprites';
import {
  drawSecretLetterAnimation,
  SecretLetterIndex,
} from '../utils/secretLetterCanvas';

interface VideoBeat {
  id: string;
  chapterIndex: number;
  chapterTitle: string;
  setting: string;
  imageSrc: string;
  prevImageSrc: string;
  kind:
    | 'intro'
    | 'title'
    | 'narration'
    | 'sound'
    | 'dialogue'
    | 'score'
    | 'knowledge-bars'
    | 'quest'
    | 'outro';
  speaker?: string;
  text: string;
  headBars?: HeadBarOverlay[];
  bars?: KnowledgeBarEntry[];
  quest?: QuestPayload;
  startSec: number;
  durationSec: number;
  zoomFrom: number;
  zoomTo: number;
  panXFrom: number;
  panXTo: number;
}

function easeInOutSine(x: number): number {
  return -(Math.cos(Math.PI * Math.max(0, Math.min(1, x))) - 1) / 2;
}

function easeOutCubic(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - t, 3);
}

function buildTimeline(playerName?: string): { beats: VideoBeat[]; totalDuration: number } {
  const beats: VideoBeat[] = [];
  let cursor = 0;

  let prevImg = COVER_ILLUSTRATION_SRC;
  let lastZoom = 1.0;
  let lastPanX = 0;
  const displayName = getDisplayPlayerName(playerName);

  // Game Concept & Title Intro Card (Boy, Guide Cat & Glowing Books)
  const introDur = 3.8;
  beats.push({
    id: 'game-intro',
    chapterIndex: 0,
    chapterTitle: 'TRANG SÁCH KỲ DIỆU',
    setting: 'Chương mở đầu · Thư Viện Phép Thuật',
    imageSrc: COVER_ILLUSTRATION_SRC,
    prevImageSrc: COVER_ILLUSTRATION_SRC,
    kind: 'intro',
    text: 'Chương mở đầu: Khi tri thức thức tỉnh',
    startSec: cursor,
    durationSec: introDur,
    zoomFrom: 1.0,
    zoomTo: 1.05,
    panXFrom: 0,
    panXTo: 0,
  });
  cursor += introDur;
  lastZoom = 1.05;
  lastPanX = 0;

  STORY_CHAPTERS.forEach((chapter, cIdx) => {
    const isIntroPart = chapter.storyPart === 'intro' || cIdx <= 6;
    const isStory2 = chapter.storyPart === 2 || cIdx >= 13;
    const formattedChapterTitle = isStory2
      ? `Chương 2 · ${chapter.title}`
      : isIntroPart
      ? `Phần Intro · ${chapter.title}`
      : `Chương 1 · ${chapter.title}`;

    if (cIdx === 0) {
      const isNewImage = chapter.imageSrc !== prevImg;
      const titleStartZoom = isNewImage ? 1.01 : lastZoom;
      const titleStartPan = isNewImage ? -6 : lastPanX;
      const titleEndZoom = Math.min(1.06, titleStartZoom + 0.025);
      const titleEndPan = titleStartPan + 4;
      const titleDur = 2.5;

      beats.push({
        id: `${chapter.id}-title`,
        chapterIndex: cIdx,
        chapterTitle: 'PHẦN INTRO · KHỞI ĐẦU HÀNH TRÌNH',
        setting: 'Từ phòng ngủ buổi sáng đến Tiệm Sách Mộng Mơ',
        imageSrc: chapter.imageSrc,
        prevImageSrc: prevImg,
        kind: 'title',
        text: 'Từ điểm 4 môn Khoa học tự nhiên đến khoảnh khắc Hệ Thống Tri Thức thức tỉnh và đưa cậu bé vào trang sách.',
        startSec: cursor,
        durationSec: titleDur,
        zoomFrom: titleStartZoom,
        zoomTo: titleEndZoom,
        panXFrom: titleStartPan,
        panXTo: titleEndPan,
      });
      cursor += titleDur;
      prevImg = chapter.imageSrc;
      lastZoom = titleEndZoom;
      lastPanX = titleEndPan;
    }

    if (cIdx === 7) {
      const arc1Dur = 2.8;
      beats.push({
        id: 'chuong-8-arc-intro',
        chapterIndex: cIdx,
        chapterTitle: 'CHƯƠNG 1 · LẠC VÀO NHÀ BÀ NATRI',
        setting: 'Vương Quốc Axit · Quán Cà Phê Kỳ Diệu',
        imageSrc: chapter.imageSrc,
        prevImageSrc: prevImg,
        kind: 'title',
        text: personalizeAwakenedText(
          'Hết phần Intro! Cậu bé bước qua vòng xoáy ánh sáng tiến vào Vương Quốc Axit — gặp Mèo Dẫn Đường, Bà Natri và giải mã các thử thách hóa học.',
          playerName
        ),
        startSec: cursor,
        durationSec: arc1Dur,
        zoomFrom: 1.0,
        zoomTo: 1.03,
        panXFrom: -4,
        panXTo: 2,
      });
      cursor += arc1Dur;
      prevImg = chapter.imageSrc;
      lastZoom = 1.03;
      lastPanX = 2;
    }

    if (cIdx === 13) {
      const arcDur = 3.0;
      beats.push({
        id: 'chuong-14-arc-intro',
        chapterIndex: cIdx,
        chapterTitle: 'CHƯƠNG 2 · KHU RỪNG MUÔN LOÀI',
        setting: 'Vài ngày sau · Lớp học → Thế Giới Quần Thể Sinh Vật',
        imageSrc: chapter.imageSrc,
        prevImageSrc: prevImg,
        kind: 'title',
        text: personalizeAwakenedText(
          'Vài ngày sau khi trở về từ nhà Bà Natri, cậu bé lại mở ra hành trình mới với số điểm tri thức đã tích lũy...',
          playerName
        ),
        startSec: cursor,
        durationSec: arcDur,
        zoomFrom: 1.0,
        zoomTo: 1.03,
        panXFrom: -4,
        panXTo: 2,
      });
      cursor += arcDur;
      prevImg = chapter.imageSrc;
      lastZoom = 1.03;
      lastPanX = 2;
    }

    chapter.blocks.forEach((block, bIdx) => {
      if (chapter.id === 'chuong-10' && bIdx === 5) return;
      const beatImage = block.imageOverride || chapter.imageSrc;
      const changedImg = beatImage !== prevImg;
      const hasHeadBars = Boolean(block.headBars && block.headBars.length > 0);
      const isBarChoiceBeat =
        (chapter.id === 'chuong-10' && bIdx === 6) ||
        (chapter.id === 'chuong-11' && bIdx === 4);
      const isVaultMailboxBeat = chapter.id === 'chuong-10' && bIdx >= 0 && bIdx <= 4;
      const isCh4DragBeat = chapter.id === 'chuong-4' && bIdx === 1;

      const allowPersonalize = cIdx > 5 || (cIdx === 5 && bIdx >= 2);
      const beatText = allowPersonalize
        ? personalizeAwakenedText(block.text, playerName)
        : block.text;
      const beatSpeaker =
        block.speaker && allowPersonalize && isProtagonistSpeaker(block.speaker, playerName)
          ? displayName
          : block.speaker;
      const beatQuest =
        block.quest && allowPersonalize
          ? {
              ...block.quest,
              badge: personalizeAwakenedText(block.quest.badge, playerName),
              title: personalizeAwakenedText(block.quest.title, playerName),
              description: personalizeAwakenedText(block.quest.description, playerName),
              objectives: block.quest.objectives.map((obj) =>
                personalizeAwakenedText(obj, playerName)
              ),
              reward: personalizeAwakenedText(block.quest.reward, playerName),
            }
          : block.quest;
      const beatHeadBars =
        block.headBars && allowPersonalize
          ? block.headBars.map((hb) => ({
              ...hb,
              label: personalizeAwakenedText(hb.label, playerName),
            }))
          : block.headBars;

      // Keep camera near 1.0x when showing headBars, interactive mailboxes, Ch.4 drag mini-game, or bar-counter items so coordinates stay pinpoint-accurate!
      const startZ =
        hasHeadBars || isBarChoiceBeat || isVaultMailboxBeat || isCh4DragBeat
          ? 1.0
          : changedImg
          ? 1.02
          : lastZoom;
      const startP =
        hasHeadBars || isBarChoiceBeat || isVaultMailboxBeat || isCh4DragBeat
          ? 0
          : changedImg
          ? -8
          : lastPanX;
      const endZ =
        isBarChoiceBeat || isVaultMailboxBeat || isCh4DragBeat
          ? 1.0
          : hasHeadBars
          ? 1.015
          : lastZoom > 1.09
          ? 1.03
          : Math.min(1.1, startZ + 0.022);
      const endP =
        hasHeadBars || isBarChoiceBeat || isVaultMailboxBeat || isCh4DragBeat
          ? 0
          : startP > 10
          ? -10
          : Math.min(12, startP + (bIdx % 2 === 0 ? 6 : 4));

      const wordCount = beatText.split(/\s+/).length;
      let dur = Math.min(4.8, Math.max(2.4, 1.35 + wordCount * 0.105));
      if (block.type === 'sound') dur = 2.0;
      if (block.type === 'quest') dur = 4.4;
      if (hasHeadBars) dur = Math.max(dur, 3.4);
      if (chapter.id === 'chuong-10' && bIdx === 0) dur = Math.max(dur + 2.0, 6.4);
      else if (chapter.id === 'chuong-10' && bIdx >= 1 && bIdx <= 4) dur = Math.max(dur + 0.6, 5.2);
      else if (chapter.id === 'chuong-10' && bIdx >= 5 && bIdx <= 7) dur = Math.max(dur + 0.6, 5.0);

      beats.push({
        id: `${chapter.id}-b-${bIdx}`,
        chapterIndex: cIdx,
        chapterTitle: formattedChapterTitle,
        setting: `${chapter.setting} · ${chapter.timeOfDay}`,
        imageSrc: beatImage,
        prevImageSrc: prevImg,
        kind: block.type,
        speaker: beatSpeaker,
        text: beatText,
        headBars: beatHeadBars,
        bars: block.bars,
        quest: beatQuest,
        startSec: cursor,
        durationSec: dur,
        zoomFrom: startZ,
        zoomTo: endZ,
        panXFrom: startP,
        panXTo: endP,
      });
      cursor += dur;
      prevImg = beatImage;
      lastZoom = endZ;
      lastPanX = endP;
    });
  });

  const outroDur = 4.5;
  beats.push({
    id: 'outro',
    chapterIndex: STORY_CHAPTERS.length - 1,
    chapterTitle: 'HOÀN THÀNH HÀNH TRÌNH TRÍ TUỆ',
    setting: 'Thanh Trí tuệ 100% · Quyển Sinh học 8',
    imageSrc: PIXEL_BACKDROPS.classroomBio8,
    prevImageSrc: prevImg,
    kind: 'outro',
    text: personalizeAwakenedText(
      'Thanh Trí tuệ đã đầy 100%! Cậu bé mỉm cười nhìn quyển Sinh học 8 trên bàn: "Hóa ra học thật sự có ích."',
      playerName
    ),
    startSec: cursor,
    durationSec: outroDur,
    zoomFrom: lastZoom,
    zoomTo: 1.07,
    panXFrom: lastPanX,
    panXTo: 0,
  });
  cursor += outroDur;

  return { beats, totalDuration: cursor };
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// Smooth word-by-word flowing text renderer
function drawSmoothFlowingText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  localElapsed: number,
  beatDuration: number,
  align: 'left' | 'center'
) {
  const lines = wrapTextLines(ctx, text, maxWidth);
  const allWords = lines.flatMap((line, lineIdx) =>
    line.split(' ').map((word, wIdx) => ({ word, lineIdx, wIdx }))
  );
  const totalWords = Math.max(1, allWords.length);

  const revealWindow = Math.min(0.95, totalWords * 0.045, beatDuration * 0.36);
  const wordInterval = revealWindow / totalWords;
  const fadeOut = Math.min(1, (beatDuration - localElapsed) / 0.25);

  let wordGlobalIdx = 0;
  lines.forEach((line, lIdx) => {
    const words = line.split(' ');
    const totalLineWidth = ctx.measureText(line).width;
    let cursorX = align === 'center' ? x - totalLineWidth / 2 : x;
    const baseY = startY + lIdx * lineHeight;

    words.forEach((w, wIdx) => {
      const token = wIdx < words.length - 1 ? `${w} ` : w;
      const wWidth = ctx.measureText(token).width;

      const appearAt = wordGlobalIdx * wordInterval;
      const wordProgress = Math.max(0, Math.min(1, (localElapsed - appearAt) / 0.1));
      const eased = easeOutCubic(wordProgress);
      const alpha = eased * fadeOut;
      const slideY = (1 - eased) * 4;

      if (alpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = ctx.globalAlpha * alpha;
        ctx.textAlign = 'left';
        ctx.fillText(token, cursorX, baseY + slideY);
        ctx.restore();
      }

      cursorX += wWidth;
      wordGlobalIdx += 1;
    });
  });
}

// Draw crisp RPG Knowledge Bar directly above a character's head
function drawFloatingHeadBar(
  ctx: CanvasRenderingContext2D,
  bar: HeadBarOverlay,
  W: number,
  H: number,
  localElapsed: number,
  t: number
) {
  const cx = bar.xPct * W;
  const floatBob = Math.sin(t * 3 + bar.xPct * 6) * 2.5;
  const cy = bar.yPct * H + floatBob;

  const isHighlighted = Boolean(bar.highlight);
  const boxW = isHighlighted ? 186 : 98;
  const boxH = isHighlighted ? 50 : 32;
  const bx = Math.max(24, Math.min(W - boxW - 24, cx - boxW / 2));
  const by = Math.max(76, cy - boxH);

  const appear = easeOutCubic(Math.min(1, localElapsed / 0.45));
  ctx.save();
  ctx.globalAlpha = appear;

  // Pointer triangle pointing down to character's head
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.beginPath();
  ctx.moveTo(cx - 5, by + boxH - 1);
  ctx.lineTo(cx + 5, by + boxH - 1);
  ctx.lineTo(cx, by + boxH + 6);
  ctx.closePath();
  ctx.fill();

  // Box background & glowing pixel border
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(bx, by, boxW, boxH);
  ctx.strokeStyle = isHighlighted
    ? bar.percent >= 80
      ? '#10B981'
      : bar.percent >= 50
      ? '#38BDF8'
      : '#FACC15'
    : 'rgba(148, 163, 184, 0.8)';
  ctx.lineWidth = isHighlighted ? 3 : 1.5;
  ctx.strokeRect(bx, by, boxW, boxH);

  // Label + Clear Numeric Percent
  ctx.font = isHighlighted
    ? '700 13px "IBM Plex Mono", monospace'
    : '600 10px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#F8FAFC';
  ctx.textAlign = 'left';
  ctx.fillText(bar.label, bx + 8, by + (isHighlighted ? 19 : 13));

  ctx.font = isHighlighted
    ? '700 14px "IBM Plex Mono", monospace'
    : '700 10px "IBM Plex Mono", monospace';
  ctx.fillStyle =
    bar.percent >= 80
      ? '#34D399'
      : bar.percent >= 50
      ? '#38BDF8'
      : '#FACC15';
  ctx.textAlign = 'right';
  ctx.fillText(`${bar.percent}%`, bx + boxW - 8, by + (isHighlighted ? 19 : 13));

  // Progress bar track & animated fill
  const trackX = bx + 8;
  const trackY = by + (isHighlighted ? 28 : 19);
  const trackW = boxW - 16;
  const trackH = isHighlighted ? 12 : 7;

  ctx.fillStyle = '#1E293B';
  ctx.fillRect(trackX, trackY, trackW, trackH);

  const fillRatio = easeOutCubic(Math.min(1, localElapsed / 0.85)) * (bar.percent / 100);
  ctx.fillStyle =
    bar.percent >= 80
      ? '#10B981'
      : bar.percent >= 50
      ? '#38BDF8'
      : bar.percent >= 30
      ? '#FB923C'
      : '#F59E0B';
  ctx.fillRect(trackX + 1.5, trackY + 1.5, Math.max(4, (trackW - 3) * fillRatio), trackH - 3);

  ctx.restore();
}

type CharacterActionMode =
  | 'idle'
  | 'walk'
  | 'run'
  | 'speak'
  | 'surprise'
  | 'celebrate'
  | 'stir';

/**
 * Draws a character sprite with grounded 16-bit procedural motion:
 * foot-anchored squash/stretch, walk/run tilt + hop, pixel dust puffs,
 * expressive gestures (speak, surprise, stir, celebrate), and reactive shadow.
 */
function drawAnimatedCharacter(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  feetX: number,
  feetY: number,
  baseHeight: number,
  t: number,
  mode: CharacterActionMode,
  alpha = 1,
  dir: 1 | -1 = 1
) {
  if (!sprite || sprite.width === 0 || alpha <= 0.01) return;

  const baseW = (sprite.width / sprite.height) * baseHeight;
  let hopY = 0;
  let tilt = 0;
  let scaleX = 1;
  let scaleY = 1;

  if (mode === 'idle') {
    const breath = Math.sin(t * 3.2);
    scaleY = 1 + breath * 0.022;
    scaleX = 1 - breath * 0.012;
  } else if (mode === 'walk') {
    const step = t * 9.5;
    hopY = -Math.abs(Math.sin(step)) * 7;
    tilt = Math.sin(step) * 0.055;
    scaleY = 1 + Math.abs(Math.sin(step)) * 0.035;
    scaleX = 1 - Math.abs(Math.sin(step)) * 0.025;
  } else if (mode === 'run') {
    const step = t * 15;
    hopY = -Math.abs(Math.sin(step)) * 11;
    tilt = Math.sin(step) * 0.09 + dir * 0.06;
    scaleY = 1 + Math.abs(Math.sin(step)) * 0.05;
    scaleX = 1 - Math.abs(Math.sin(step)) * 0.035;
  } else if (mode === 'speak') {
    const talk = Math.abs(Math.sin(t * 7.5));
    hopY = -talk * 5;
    tilt = Math.sin(t * 5) * 0.035;
    scaleY = 1 + talk * 0.03;
  } else if (mode === 'surprise') {
    const jolt = Math.abs(Math.sin(t * 10));
    hopY = -jolt * 10;
    tilt = Math.sin(t * 18) * 0.04;
    scaleY = 1 + jolt * 0.06;
    scaleX = 1 - jolt * 0.03;
  } else if (mode === 'celebrate') {
    const jump = Math.abs(Math.sin(t * 6.5));
    hopY = -jump * 16;
    tilt = Math.sin(t * 6.5) * 0.065;
    scaleY = 1 + jump * 0.055;
    scaleX = 1 - jump * 0.035;
  } else if (mode === 'stir') {
    const mix = Math.sin(t * 9);
    hopY = -Math.abs(mix) * 4;
    tilt = mix * 0.075;
    scaleX = 1 + Math.abs(mix) * 0.025;
  }

  // Trailing footstep dust puffs on walk & run
  if ((mode === 'walk' || mode === 'run') && alpha > 0.25) {
    const count = mode === 'run' ? 4 : 2;
    for (let d = 0; d < count; d++) {
      const p = (t * (mode === 'run' ? 3.2 : 2.1) + d * (1 / count)) % 1;
      const dx = feetX - dir * (12 + p * 26);
      const dy = feetY - p * 12;
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.55 * alpha;
      ctx.fillStyle = '#FEF3C7';
      const size = (1 - p * 0.4) * 9;
      ctx.fillRect(dx - size / 2, dy - size / 2, size, size);
      ctx.restore();
    }
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.imageSmoothingEnabled = false;

  // Dynamic ground shadow that shrinks slightly as feet lift off ground
  const shadowScale = Math.max(0.65, 1 + hopY / 42);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
  ctx.beginPath();
  ctx.ellipse(
    feetX,
    feetY + 3,
    baseW * 0.36 * shadowScale,
    Math.max(5, baseHeight * 0.055 * shadowScale),
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Anchor transforms directly to feet (feetX, feetY + hopY)
  ctx.translate(feetX, feetY + hopY);
  ctx.rotate(tilt);
  ctx.scale(scaleX, scaleY);
  ctx.drawImage(sprite, -baseW / 2, -baseHeight, baseW, baseHeight);
  ctx.restore();

  // Expressive action particles around character
  if (mode === 'celebrate' && alpha > 0.3) {
    for (let s = 0; s < 4; s++) {
      const sp = (t * 1.4 + s * 0.25) % 1;
      const sx = feetX + Math.cos(s * 1.6 + t * 4) * (baseW * 0.6);
      const sy = feetY - baseHeight * 0.7 - sp * 34;
      ctx.save();
      ctx.globalAlpha = (1 - sp) * alpha;
      ctx.fillStyle = s % 2 === 0 ? '#FACC15' : '#34D399';
      ctx.font = '700 15px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('✦', sx, sy);
      ctx.restore();
    }
  } else if (mode === 'stir' && alpha > 0.3) {
    for (let m = 0; m < 3; m++) {
      const mp = (t * 1.8 + m * 0.33) % 1;
      const mx = feetX + dir * (baseW * 0.32) + Math.sin(t * 10 + m) * 10;
      const my = feetY - baseHeight * 0.52 - mp * 26;
      ctx.save();
      ctx.globalAlpha = (1 - mp) * 0.85 * alpha;
      ctx.fillStyle = m % 2 === 0 ? '#FDE047' : '#38BDF8';
      ctx.beginPath();
      ctx.arc(mx, my, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

const VIDEO_BGM_SRC =
  '/assets/aistudio/alex-morgan-kids-background-music-579469_ac9c4618.mp3';

const VAULT_MAILBOX_SPECS = [
  {
    suffix: '-b-0',
    letterId: 'letter-1' as SecretLetterKey,
    shortSpot: 'Hộp nhạc cổ',
    badge: 'MẬT THƯ 1 · THÙNG HỘP NHẠC CỔ',
    title: 'Nguồn Gốc & Khái Niệm Acid',
    imageSrc: LETTER_ILLUSTRATIONS.letter1,
    line1: '• Latinh "acidus" (vị chua): Acetic acid (giấm ăn), Citric acid (quả chanh).',
    line2: '• Định nghĩa SGK: Phân tử có nguyên tử H liên kết với gốc acid.',
    line3: '• Khi tan trong nước: Acid phân lập ra cation H⁺ phát sáng.',
    accent: '#10B981',
    originX: 1135,
    originY: 320,
  },
  {
    suffix: '-b-1',
    letterId: 'letter-2' as SecretLetterKey,
    shortSpot: 'Ống chưng cất',
    badge: 'MẬT THƯ 2 · THÙNG ỐNG CHƯNG CẤT',
    title: 'Công Thức & Ion Trong Dung Dịch',
    imageSrc: LETTER_ILLUSTRATIONS.letter2,
    line1: '• Hydrochloric acid (HCl) → Phân lập ion H⁺ + Cl⁻.',
    line2: '• Nitric acid (HNO₃) → Phân lập ion H⁺ + NO₃⁻.',
    line3: '• Sulfuric acid (H₂SO₄) → Phân lập 2H⁺ + SO₄²⁻ (sủi bọt khí H₂).',
    accent: '#38BDF8',
    originX: 280,
    originY: 320,
  },
  {
    suffix: '-b-2',
    letterId: 'letter-3' as SecretLetterKey,
    shortSpot: 'Rương quỳ tím',
    badge: 'MẬT THƯ 3 · THÙNG RƯƠNG QUỲ TÍM',
    title: 'Tính Chất Hóa Học & Thí Nghiệm',
    imageSrc: LETTER_ILLUSTRATIONS.letter3,
    line1: '• Chỉ thị màu: Nhỏ 1–2 giọt HCl 1M lên quỳ tím → Quỳ hóa ĐỎ.',
    line2: '• Tác dụng kim loại (Mg, Fe, Zn): Tạo thành muối + giải phóng khí H₂↑.',
    line3: '• Mg+2HCl→MgCl₂+H₂↑ · Fe+2HCl→FeCl₂+H₂↑ · Zn+H₂SO₄→ZnSO₄+H₂↑',
    accent: '#EF4444',
    originX: 945,
    originY: 410,
  },
  {
    suffix: '-b-3',
    letterId: 'letter-4' as SecretLetterKey,
    shortSpot: 'Tủ sách cổ',
    badge: 'MẬT THƯ 4 · THÙNG SÁCH CỔ',
    title: 'Ứng Dụng Đại Cơ Năng Của Acid',
    imageSrc: LETTER_ILLUSTRATIONS.letter4,
    line1: '• H₂SO₄ (Vua hóa chất): Sánh như dầu, tỏa nhiệt; làm phân bón, sơn, giấy.',
    line2: '• HCl (Công nghiệp): Tẩy gỉ thép, tổng hợp hữu cơ, xử lý pH bể bơi.',
    line3: '• HCl (Sinh học): Trong dạ dày hỗ trợ tiêu hóa & tiêu diệt vi khuẩn.',
    accent: '#A855F7',
    originX: 740,
    originY: 240,
  },
  {
    suffix: '-b-4',
    letterId: 'letter-5' as SecretLetterKey,
    shortSpot: 'Bình đồng',
    badge: 'MẬT THƯ 5 · THÙNG BÌNH ĐỒNG',
    title: 'Acetic Acid, Tẩy Cặn & Quy Tắc An Toàn',
    imageSrc: LETTER_ILLUSTRATIONS.letter5,
    line1: '• Giấm (CH₃COOH 2–5%) hoặc chanh hòa tan sạch cặn vôi CaCO₃ bình đun.',
    line2: '• Sinh tồn dạ dày dư HCl (ợ chua): Dùng baking soda (NaHCO₃) trung hòa.',
    line3: '• ⚠️ An toàn: Rót từ từ H₂SO₄ đặc vào nước & luôn đeo găng tay bảo hộ!',
    accent: '#F59E0B',
    originX: 1100,
    originY: 530,
  },
];

interface StoryVideoStudioProps {
  bgmEnabled?: boolean;
  onToggleBgm?: () => void;
  onExportingChange?: (exporting: boolean) => void;
  playerName?: string;
  onChangePlayerName?: (name: string) => void;
  resetSignal?: number;
  resumeSignal?: number;
  onRestartAll?: () => void;
}

export const StoryVideoStudio: React.FC<StoryVideoStudioProps> = ({
  bgmEnabled = true,
  onToggleBgm,
  onExportingChange,
  playerName = '',
  onChangePlayerName,
  resetSignal = 0,
  resumeSignal = 0,
  onRestartAll,
}) => {
  const { beats, totalDuration } = useMemo(() => buildTimeline(playerName), [playerName]);
  const [initialSaved] = useState(() => loadVideoProgress());
  const clampedInitialTime = Math.min(totalDuration, Math.max(0, initialSaved.currentTime));

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const boySpriteRef = useRef<HTMLCanvasElement | null>(null);
  const catSpriteRef = useRef<HTMLCanvasElement | null>(null);
  const miceSpriteRef = useRef<HTMLCanvasElement | null>(null);
  const girlSpriteRef = useRef<HTMLCanvasElement | null>(null);
  const minhSpriteRef = useRef<HTMLCanvasElement | null>(null);
  const momImgRef = useRef<HTMLImageElement | null>(null);
  const [imagesReady, setImagesReady] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [currentTime, setCurrentTime] = useState(clampedInitialTime);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  // Interactive Chapter 13 puzzle overlay state (pauses on Mật thư 1..4 so the boy chooses A/B/C/D)
  const [videoQuizSolved, setVideoQuizSolved] = useState<boolean[]>(
    initialSaved.videoQuizSolved
  );
  const [videoQuizWrongIdx, setVideoQuizWrongIdx] = useState<number | null>(null);
  const [videoQuizWrongTick, setVideoQuizWrongTick] = useState(0);
  const [videoQuizReactionTrigger, setVideoQuizReactionTrigger] = useState(0);
  const [videoQuizDismissed, setVideoQuizDismissed] = useState<Record<number, boolean>>(
    initialSaved.videoQuizDismissed
  );

  // Interactive Chapter 10 storage-vault mailbox click state (player clicks the 5 mailboxes 1..5 directly!)
  const [vaultOpenedLetters, setVaultOpenedLetters] = useState<boolean[]>(
    initialSaved.vaultOpenedLetters
  );

  // Interactive Chapter 10 bar-counter choice state (chuong-10-b-6: Giấm ăn vs Siro dâu vs Nước lọc vs Dầu ăn vs Đường cát)
  const [barChoicePicked, setBarChoicePicked] = useState<BarVinegarChoice | null>(
    initialSaved.barChoicePicked
  );
  const [barChoiceSolved, setBarChoiceSolved] = useState(initialSaved.barChoiceSolved);
  const [barChoiceDismissed, setBarChoiceDismissed] = useState(
    initialSaved.barChoiceDismissed
  );

  // Interactive Chapter 11 bar-counter choice state (chuong-11-b-4: Kẹo socola vs Cocacola vs NaHCO₃ vs Thuốc dạ dày vs Thêm siro dâu)
  const [barStomachPicked, setBarStomachPicked] = useState<BarStomachChoice | null>(
    initialSaved.barStomachPicked
  );
  const [barStomachSolved, setBarStomachSolved] = useState(initialSaved.barStomachSolved);
  const [barStomachDismissed, setBarStomachDismissed] = useState(
    initialSaved.barStomachDismissed
  );
  const [videoBackpackOpen, setVideoBackpackOpen] = useState(false);
  const [videoKnowledgePenalty, setVideoKnowledgePenalty] = useState(
    initialSaved.videoKnowledgePenalty
  );
  const [nameGateDismissed, setNameGateDismissed] = useState(initialSaved.nameGateDismissed);
  const [introMorningReady, setIntroMorningReady] = useState(
    initialSaved.introMorningReady
  );
  const [introMinhChoice, setIntroMinhChoice] = useState<IntroMinhChoice | null>(
    initialSaved.introMinhChoice
  );
  const [introMomChoice, setIntroMomChoice] = useState<IntroMomChoice | null>(
    initialSaved.introMomChoice
  );
  const [introCh4DragDone, setIntroCh4DragDone] = useState(
    initialSaved.introCh4DragDone
  );
  const [introEnergyDecoded, setIntroEnergyDecoded] = useState(
    initialSaved.introEnergyDecoded
  );
  const [videoEnergyWrong, setVideoEnergyWrong] = useState(false);
  const [forceNamePrompt, setForceNamePrompt] = useState(false);
  const [introBookTouched, setIntroBookTouched] = useState(
    initialSaved.introBookTouched
  );
  const [ch2BookClaimed, setCh2BookClaimed] = useState(initialSaved.ch2BookClaimed);
  const [ch2QuizSolved, setCh2QuizSolved] = useState<boolean[]>(initialSaved.ch2QuizSolved);
  const [ch2QuizWrongIdx, setCh2QuizWrongIdx] = useState<number | null>(null);
  const [ch2SwampCleared, setCh2SwampCleared] = useState(initialSaved.ch2SwampCleared);
  const [ch2Outfit, setCh2Outfit] = useState<Ch2OutfitId | null>(initialSaved.ch2Outfit);
  const [ch2PurchasedOutfits, setCh2PurchasedOutfits] = useState<Ch2OutfitId[]>(
    initialSaved.ch2PurchasedOutfits
  );
  const [ch2ShopWarning, setCh2ShopWarning] = useState<string | null>(null);
  const [showNameEditor, setShowNameEditor] = useState(false);
  const [reviewLetterModal, setReviewLetterModal] = useState<{
    id: SecretLetterKey;
    reason: string;
    focus?: HintFocusKey;
  } | null>(null);
  const [reviewVisualMode, setReviewVisualMode] = useState<'video' | 'image'>('video');

  const currentTimeRef = useRef(clampedInitialTime);
  const isPlayingRef = useRef(false);
  const isExportingRef = useRef(false);
  const lastBeatIdRef = useRef<string | null>(null);
  const lastPersistStampRef = useRef(clampedInitialTime);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const playerNameRef = useRef(playerName);
  const nameGateDismissedRef = useRef(initialSaved.nameGateDismissed);
  const introMorningReadyRef = useRef(initialSaved.introMorningReady);
  const introMinhChoiceRef = useRef<IntroMinhChoice | null>(initialSaved.introMinhChoice);
  const introMomChoiceRef = useRef<IntroMomChoice | null>(initialSaved.introMomChoice);
  const introCh4DragDoneRef = useRef(initialSaved.introCh4DragDone);
  const introEnergyDecodedRef = useRef(initialSaved.introEnergyDecoded);
  const introBookTouchedRef = useRef(initialSaved.introBookTouched);
  const vaultOpenedLettersRef = useRef(initialSaved.vaultOpenedLetters);
  const barChoicePickedRef = useRef<BarVinegarChoice | null>(initialSaved.barChoicePicked);
  const barChoiceSolvedRef = useRef(initialSaved.barChoiceSolved);
  const barChoiceDismissedRef = useRef(initialSaved.barChoiceDismissed);
  const barStomachPickedRef = useRef<BarStomachChoice | null>(initialSaved.barStomachPicked);
  const barStomachSolvedRef = useRef(initialSaved.barStomachSolved);
  const barStomachDismissedRef = useRef(initialSaved.barStomachDismissed);
  const videoQuizSolvedRef = useRef(initialSaved.videoQuizSolved);
  const videoQuizDismissedRef = useRef(initialSaved.videoQuizDismissed);
  const videoKnowledgePenaltyRef = useRef(initialSaved.videoKnowledgePenalty);
  const ch2BookClaimedRef = useRef(initialSaved.ch2BookClaimed);
  const ch2QuizSolvedRef = useRef(initialSaved.ch2QuizSolved);
  const ch2SwampClearedRef = useRef(initialSaved.ch2SwampCleared);
  const ch2OutfitRef = useRef<Ch2OutfitId | null>(initialSaved.ch2Outfit);
  const ch2PurchasedOutfitsRef = useRef<Ch2OutfitId[]>(initialSaved.ch2PurchasedOutfits);

  useEffect(() => {
    playerNameRef.current = playerName;
  }, [playerName]);

  useEffect(() => {
    nameGateDismissedRef.current = nameGateDismissed;
  }, [nameGateDismissed]);

  useEffect(() => {
    introMorningReadyRef.current = introMorningReady;
  }, [introMorningReady]);

  useEffect(() => {
    introMinhChoiceRef.current = introMinhChoice;
  }, [introMinhChoice]);

  useEffect(() => {
    introMomChoiceRef.current = introMomChoice;
  }, [introMomChoice]);

  useEffect(() => {
    introCh4DragDoneRef.current = introCh4DragDone;
  }, [introCh4DragDone]);

  useEffect(() => {
    introEnergyDecodedRef.current = introEnergyDecoded;
  }, [introEnergyDecoded]);

  useEffect(() => {
    introBookTouchedRef.current = introBookTouched;
  }, [introBookTouched]);

  useEffect(() => {
    vaultOpenedLettersRef.current = vaultOpenedLetters;
  }, [vaultOpenedLetters]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    isExportingRef.current = isExporting;
    onExportingChange?.(isExporting);
  }, [isExporting, onExportingChange]);

  useEffect(() => {
    barChoicePickedRef.current = barChoicePicked;
  }, [barChoicePicked]);

  useEffect(() => {
    barChoiceSolvedRef.current = barChoiceSolved;
  }, [barChoiceSolved]);

  useEffect(() => {
    barChoiceDismissedRef.current = barChoiceDismissed;
  }, [barChoiceDismissed]);

  useEffect(() => {
    barStomachPickedRef.current = barStomachPicked;
  }, [barStomachPicked]);

  useEffect(() => {
    barStomachSolvedRef.current = barStomachSolved;
  }, [barStomachSolved]);

  useEffect(() => {
    barStomachDismissedRef.current = barStomachDismissed;
  }, [barStomachDismissed]);

  useEffect(() => {
    videoQuizSolvedRef.current = videoQuizSolved;
  }, [videoQuizSolved]);

  useEffect(() => {
    videoQuizDismissedRef.current = videoQuizDismissed;
  }, [videoQuizDismissed]);

  useEffect(() => {
    videoKnowledgePenaltyRef.current = videoKnowledgePenalty;
  }, [videoKnowledgePenalty]);

  useEffect(() => {
    ch2BookClaimedRef.current = ch2BookClaimed;
  }, [ch2BookClaimed]);

  useEffect(() => {
    ch2QuizSolvedRef.current = ch2QuizSolved;
  }, [ch2QuizSolved]);

  useEffect(() => {
    ch2SwampClearedRef.current = ch2SwampCleared;
  }, [ch2SwampCleared]);

  useEffect(() => {
    ch2OutfitRef.current = ch2Outfit;
  }, [ch2Outfit]);

  useEffect(() => {
    ch2PurchasedOutfitsRef.current = ch2PurchasedOutfits;
  }, [ch2PurchasedOutfits]);

  const persistCurrentVideoProgress = useCallback((timeOverride?: number) => {
    const timeToSave = Math.max(
      0,
      timeOverride !== undefined ? timeOverride : currentTimeRef.current
    );
    lastPersistStampRef.current = timeToSave;
    saveVideoProgress({
      currentTime: timeToSave,
      vaultOpenedLetters: vaultOpenedLettersRef.current,
      barChoicePicked: barChoicePickedRef.current,
      barChoiceSolved: barChoiceSolvedRef.current,
      barChoiceDismissed: barChoiceDismissedRef.current,
      barStomachPicked: barStomachPickedRef.current,
      barStomachSolved: barStomachSolvedRef.current,
      barStomachDismissed: barStomachDismissedRef.current,
      videoQuizSolved: videoQuizSolvedRef.current,
      videoQuizDismissed: videoQuizDismissedRef.current,
      videoKnowledgePenalty: videoKnowledgePenaltyRef.current,
      nameGateDismissed: nameGateDismissedRef.current,
      introMorningReady: introMorningReadyRef.current,
      introMinhChoice: introMinhChoiceRef.current,
      introMomChoice: introMomChoiceRef.current,
      introFormulaTapped: introCh4DragDoneRef.current,
      introCh4DragDone: introCh4DragDoneRef.current,
      introEnergyDecoded: introEnergyDecodedRef.current,
      introBookTouched: introBookTouchedRef.current,
      ch2BookClaimed: ch2BookClaimedRef.current,
      ch2QuizSolved: ch2QuizSolvedRef.current,
      ch2SwampCleared: ch2SwampClearedRef.current,
      ch2Outfit: ch2OutfitRef.current,
      ch2PurchasedOutfits: ch2PurchasedOutfitsRef.current,
    });
  }, []);

  useEffect(() => {
    persistCurrentVideoProgress();
  }, [
    vaultOpenedLetters,
    barChoicePicked,
    barChoiceSolved,
    barChoiceDismissed,
    barStomachPicked,
    barStomachSolved,
    barStomachDismissed,
    videoQuizSolved,
    videoQuizDismissed,
    videoKnowledgePenalty,
    nameGateDismissed,
    introMorningReady,
    introMinhChoice,
    introMomChoice,
    introCh4DragDone,
    introEnergyDecoded,
    introBookTouched,
    ch2BookClaimed,
    ch2QuizSolved,
    ch2SwampCleared,
    ch2Outfit,
    ch2PurchasedOutfits,
    isPlaying,
    persistCurrentVideoProgress,
  ]);

  useEffect(() => {
    const handlePageHide = () => {
      persistCurrentVideoProgress(currentTimeRef.current);
    };
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);
    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, [persistCurrentVideoProgress]);

  // Preload ALL backdrop images + cover art + letter illustrations + character sprites
  useEffect(() => {
    const uniqueSrcs = Array.from(
      new Set([
        COVER_ILLUSTRATION_SRC,
        ...Object.values(PIXEL_BACKDROPS),
        ...Object.values(LETTER_ILLUSTRATIONS),
      ])
    );
    let remaining = uniqueSrcs.length + 6;

    const markDone = () => {
      remaining -= 1;
      if (remaining <= 0) setImagesReady(true);
    };

    uniqueSrcs.forEach((src) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imagesRef.current[src] = img;
        markDone();
      };
      img.onerror = markDone;
      img.src = src;
    });

    const boyImg = new Image();
    boyImg.crossOrigin = 'anonymous';
    boyImg.onload = () => {
      boySpriteRef.current = extractTransparentBoySprite(boyImg);
      markDone();
    };
    boyImg.onerror = markDone;
    boyImg.src = MAIN_BOY_SPRITE_SRC;

    const catImg = new Image();
    catImg.crossOrigin = 'anonymous';
    catImg.onload = () => {
      catSpriteRef.current = extractTransparentWhiteBgSprite(catImg);
      markDone();
    };
    catImg.onerror = markDone;
    catImg.src = GUIDE_CAT_SPRITE_SRC;

    const miceImg = new Image();
    miceImg.crossOrigin = 'anonymous';
    miceImg.onload = () => {
      miceSpriteRef.current = extractTransparentWhiteBgSprite(miceImg);
      markDone();
    };
    miceImg.onerror = markDone;
    miceImg.src = BAC_MICE_SPRITE_SRC;

    const momImg = new Image();
    momImg.crossOrigin = 'anonymous';
    momImg.onload = () => {
      momImgRef.current = momImg;
      markDone();
    };
    momImg.onerror = markDone;
    momImg.src = MOM_PORTRAIT_SRC;

    const girlImg = new Image();
    girlImg.crossOrigin = 'anonymous';
    girlImg.onload = () => {
      girlSpriteRef.current = extractTransparentWhiteBgSprite(girlImg, true);
      markDone();
    };
    girlImg.onerror = markDone;
    girlImg.src = YOUNG_GIRL_SPRITE_SRC;

    const minhImg = new Image();
    minhImg.crossOrigin = 'anonymous';
    minhImg.onload = () => {
      minhSpriteRef.current = extractTransparentWhiteBgSprite(minhImg);
      markDone();
    };
    minhImg.onerror = markDone;
    minhImg.src = MINH_SPRITE_SRC;
  }, []);

  const playBeatCue = useCallback(
    (beat: VideoBeat, destNode?: MediaStreamAudioDestinationNode) => {
      if (!audioEnabled && !destNode) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const actx = audioCtxRef.current;
        if (actx.state === 'suspended') {
          void actx.resume();
        }

        const connectTarget = (node: AudioNode) => {
          if (audioEnabled) node.connect(actx.destination);
          if (destNode) node.connect(destNode);
        };

        const now = actx.currentTime;

        if (beat.kind === 'sound' && beat.text.includes('VÙUU')) {
          // 16-bit Portal Vortex Suction Sound FX
          const osc = actx.createOscillator();
          const gain = actx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(1180, now + 0.75);
          osc.frequency.exponentialRampToValueAtTime(320, now + 1.4);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.11, now + 0.25);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
          osc.connect(gain);
          connectTarget(gain);
          osc.start(now);
          osc.stop(now + 1.5);
        } else if (beat.kind === 'sound' && beat.text.includes('Ting ting')) {
          [0, 0.24, 0.6, 0.84].forEach((offset) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(1046.5, now + offset);
            gain.gain.setValueAtTime(0.001, now + offset);
            gain.gain.exponentialRampToValueAtTime(0.06, now + offset + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(now + offset);
            osc.stop(now + offset + 0.22);
          });
        } else if (beat.kind === 'sound' || beat.kind === 'quest') {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'triangle';
            const start = now + idx * 0.11;
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.48);
          });
        } else if (beat.kind === 'intro' || beat.kind === 'title' || beat.kind === 'outro') {
          const notes =
            beat.chapterIndex === 1 || beat.chapterIndex === 3
              ? [293.66, 349.23, 440, 523.25]
              : [261.63, 329.63, 392, 523.25];
          notes.forEach((f, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'triangle';
            const start = now + idx * 0.14;
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.045, start + 0.06);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.95);
          });
        } else if (beat.speaker === 'Mèo Dẫn Đường') {
          [659.25, 880, 1046.5].forEach((f, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'triangle';
            const start = now + idx * 0.09;
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.3);
          });
        } else if (beat.chapterIndex === 9 && /-b-[0-4]$/.test(beat.id)) {
          const clickAt = beat.id.endsWith('-b-0') ? 2.45 : 1.15;
          const clickStart = now + clickAt;
          // Crisp mouse click tap right when cursor presses the mailbox
          const tapOsc = actx.createOscillator();
          const tapGain = actx.createGain();
          tapOsc.type = 'sine';
          tapOsc.frequency.setValueAtTime(620, clickStart);
          tapOsc.frequency.exponentialRampToValueAtTime(1120, clickStart + 0.045);
          tapGain.gain.setValueAtTime(0.001, clickStart);
          tapGain.gain.linearRampToValueAtTime(0.11, clickStart + 0.01);
          tapGain.gain.exponentialRampToValueAtTime(0.0001, clickStart + 0.08);
          tapOsc.connect(tapGain);
          connectTarget(tapGain);
          tapOsc.start(clickStart);
          tapOsc.stop(clickStart + 0.09);

          // Radiant crystalline chime when the glowing Knowledge Letter appears
          [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            const start = clickStart + 0.05 + idx * 0.055;
            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.linearRampToValueAtTime(0.085, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.44);
          });
        } else if (beat.chapterIndex === 10) {
          if (beat.id.endsWith('-b-0')) {
            // Cozy cafe entrance bell
            [783.99, 987.77, 1174.66].forEach((f, idx) => {
              const start = now + 0.12 + idx * 0.09;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.36);
            });
          } else if (beat.id.endsWith('-b-1')) {
            // Strawberry drink ice clink + refreshing sip glide + chime
            [1864.66, 2349.32].forEach((f, idx) => {
              const start = now + 0.15 + idx * 0.065;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.07, start + 0.008);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.18);
            });
            const sipStart = now + 0.32;
            const sipOsc = actx.createOscillator();
            const sipGain = actx.createGain();
            sipOsc.type = 'sine';
            sipOsc.frequency.setValueAtTime(320, sipStart);
            sipOsc.frequency.exponentialRampToValueAtTime(640, sipStart + 0.16);
            sipOsc.frequency.exponentialRampToValueAtTime(460, sipStart + 0.3);
            sipGain.gain.setValueAtTime(0.001, sipStart);
            sipGain.gain.linearRampToValueAtTime(0.09, sipStart + 0.04);
            sipGain.gain.exponentialRampToValueAtTime(0.0001, sipStart + 0.32);
            sipOsc.connect(sipGain);
            connectTarget(sipGain);
            sipOsc.start(sipStart);
            sipOsc.stop(sipStart + 0.34);
          } else if (beat.id.endsWith('-b-2')) {
            // Soft dramatic stomachache cue
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(210, now + 0.1);
            osc.frequency.exponentialRampToValueAtTime(135, now + 0.35);
            gain.gain.setValueAtTime(0.001, now + 0.1);
            gain.gain.linearRampToValueAtTime(0.09, now + 0.13);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(now + 0.1);
            osc.stop(now + 0.4);
          } else if (beat.id.endsWith('-b-4')) {
            // Mouse cursor click on NaHCO3 at t = 2.05s
            const clickStart = now + 2.05;
            const tapOsc = actx.createOscillator();
            const tapGain = actx.createGain();
            tapOsc.type = 'sine';
            tapOsc.frequency.setValueAtTime(640, clickStart);
            tapOsc.frequency.exponentialRampToValueAtTime(1180, clickStart + 0.05);
            tapGain.gain.setValueAtTime(0.001, clickStart);
            tapGain.gain.linearRampToValueAtTime(0.1, clickStart + 0.01);
            tapGain.gain.exponentialRampToValueAtTime(0.0001, clickStart + 0.09);
            tapOsc.connect(tapGain);
            connectTarget(tapGain);
            tapOsc.start(clickStart);
            tapOsc.stop(clickStart + 0.1);
            [523.25, 783.99].forEach((f, idx) => {
              const start = clickStart + 0.06 + idx * 0.075;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.085, start + 0.015);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.34);
            });
          } else if (beat.id.endsWith('-b-5')) {
            // Soothing medicine sip relief tone
            [440, 523.25].forEach((f, idx) => {
              const start = now + 0.18 + idx * 0.11;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.08, start + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.37);
            });
          } else if (beat.id.endsWith('-b-6')) {
            // Heart recovery celebration arpeggio
            [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
              const start = now + 0.1 + idx * 0.07;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.44);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.46);
            });
          }
        } else if (beat.chapterIndex === 12) {
          if (beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1')) {
            // Radiant morning envelope chime
            [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
              const start = now + 0.12 + idx * 0.07;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.38);
            });
          } else if (/-b-[3-6]$/.test(beat.id)) {
            // Crisp puzzle answer chime for Mật thư 1..4
            [523.25, 783.99].forEach((f, idx) => {
              const start = now + 0.15 + idx * 0.08;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.075, start + 0.015);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.3);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.32);
            });
          } else if (beat.id.endsWith('-b-7') || beat.id.endsWith('-b-8')) {
            // Rainbow Key + Bà Natri gift fanfare
            [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, idx) => {
              const start = now + 0.08 + idx * 0.075;
              const osc = actx.createOscillator();
              const gain = actx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(f, start);
              gain.gain.setValueAtTime(0.001, start);
              gain.gain.linearRampToValueAtTime(0.085, start + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.44);
              osc.connect(gain);
              connectTarget(gain);
              osc.start(start);
              osc.stop(start + 0.46);
            });
          }
        } else if (beat.chapterIndex === 14 && (beat.id.endsWith('-b-4') || beat.id.endsWith('-b-5'))) {
          // Crisp "Ting!" System activation chime on touching Khu Rừng Muôn Loài book
          [880, 1174.66, 1567.98].forEach((f, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'sine';
            const start = now + idx * 0.08;
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.linearRampToValueAtTime(0.085, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.44);
          });
        } else if (beat.headBars && beat.headBars.length > 0) {
          [440, 554.37, 659.25].forEach((f, idx) => {
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'sine';
            const start = now + idx * 0.1;
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.055, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
            osc.connect(gain);
            connectTarget(gain);
            osc.start(start);
            osc.stop(start + 0.38);
          });
        }
      } catch {
        // Ignore audio policy errors
      }
    },
    [audioEnabled]
  );

  const speakBeat = useCallback(
    (beat: VideoBeat) => {
      if (!voiceEnabled || isExportingRef.current) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const textToRead =
          beat.kind === 'quest' && beat.quest
            ? `Nhiệm vụ tân thủ: ${beat.quest.title}. ${beat.quest.description}`
            : beat.speaker
            ? `${beat.speaker}: ${beat.text.replace(/"/g, '')}`
            : beat.text;
        const utter = new SpeechSynthesisUtterance(textToRead);
        utter.lang = 'vi-VN';
        utter.rate = 0.98;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore speech synthesis errors
      }
    },
    [voiceEnabled]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (exportedUrl) {
        URL.revokeObjectURL(exportedUrl);
      }
    };
  }, [exportedUrl]);

  const getBeatAtTime = useCallback(
    (t: number): VideoBeat => {
      for (let i = 0; i < beats.length; i++) {
        const b = beats[i];
        if (t >= b.startSec && t < b.startSec + b.durationSec) {
          return b;
        }
      }
      return beats[beats.length - 1];
    },
    [beats]
  );

  const drawBackdropImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    W: number,
    H: number,
    zoom: number,
    panX: number,
    brightness: number,
    alpha: number
  ) => {
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = W / H;
    let drawW = W * zoom;
    let drawH = H * zoom;
    if (imgAspect > canvasAspect) {
      drawW = drawH * imgAspect;
    } else {
      drawH = drawW / imgAspect;
    }
    const dx = (W - drawW) / 2 + panX;
    const dy = (H - drawH) / 2;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = `brightness(${brightness})`;
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();
  };

  const drawFrame = useCallback(
    (t: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = 1280;
      const H = 720;
      const beat = getBeatAtTime(t);
      const localElapsed = Math.max(0, t - beat.startSec);
      const rawProgress = Math.min(1, localElapsed / beat.durationSec);
      const easedProgress = easeInOutSine(rawProgress);

      const fadeIn = easeOutCubic(Math.min(1, localElapsed / 0.22));
      const fadeOut = easeOutCubic(Math.min(1, (beat.durationSec - localElapsed) / 0.25));
      const boxAlpha = Math.max(0, Math.min(fadeIn, fadeOut));

      ctx.fillStyle = '#0B1726';
      ctx.fillRect(0, 0, W, H);

      const zoom = beat.zoomFrom + (beat.zoomTo - beat.zoomFrom) * easedProgress;
      const panX = beat.panXFrom + (beat.panXTo - beat.panXFrom) * easedProgress;
      const brightness =
        beat.kind === 'intro'
          ? 0.92
          : beat.kind === 'title' || beat.kind === 'outro'
          ? 0.56
          : 0.94;

      const resolvedCurrSrc = getCh2OutfitBackdrop(beat.imageSrc, ch2OutfitRef.current);
      const resolvedPrevSrc = getCh2OutfitBackdrop(beat.prevImageSrc, ch2OutfitRef.current);
      const currImg = imagesRef.current[resolvedCurrSrc];
      const prevImg = imagesRef.current[resolvedPrevSrc];
      const isSceneChange = resolvedCurrSrc !== resolvedPrevSrc;
      const isInteractiveBarBeat =
        !isExportingRef.current &&
        ((beat.chapterIndex === 9 &&
          beat.id.endsWith('-b-6') &&
          !barChoiceDismissedRef.current) ||
          (beat.chapterIndex === 10 &&
            beat.id.endsWith('-b-4') &&
            !barStomachDismissedRef.current));
      const dissolveT =
        isSceneChange && !isInteractiveBarBeat
          ? easeInOutSine(Math.min(1, localElapsed / 0.6))
          : 1;

      const isPainShakeBeat =
        beat.chapterIndex === 10 &&
        (beat.id.endsWith('-b-2') || beat.id.endsWith('-b-3'));
      const shakeX = isPainShakeBeat ? Math.sin(t * 34) * 3.2 : 0;
      const shakeY = isPainShakeBeat ? Math.cos(t * 27) * 2.1 : 0;

      ctx.save();
      if (isPainShakeBeat) {
        ctx.translate(shakeX, shakeY);
      }
      if (isSceneChange && dissolveT < 1 && prevImg && prevImg.complete && prevImg.naturalWidth > 0) {
        drawBackdropImage(ctx, prevImg, W, H, zoom * (isPainShakeBeat ? 1.015 : 1), panX, brightness, 1 - dissolveT);
      }
      if (currImg && currImg.complete && currImg.naturalWidth > 0) {
        drawBackdropImage(ctx, currImg, W, H, zoom * (isPainShakeBeat ? 1.015 : 1), panX, brightness, dissolveT);
      }
      if (beat.kind === 'intro') {
        const leftScrim = ctx.createLinearGradient(0, 0, W, 0);
        leftScrim.addColorStop(0, 'rgba(2, 6, 23, 0.92)');
        leftScrim.addColorStop(0.45, 'rgba(2, 6, 23, 0.72)');
        leftScrim.addColorStop(0.75, 'rgba(2, 6, 23, 0.16)');
        leftScrim.addColorStop(1, 'rgba(2, 6, 23, 0.08)');
        ctx.fillStyle = leftScrim;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();

      // Cozy floating pixel fireflies / light motes
      const moteColors = ['#A3E635', '#38BDF8', '#FACC15', '#34D399'];
      for (let i = 0; i < 14; i++) {
        const mx = ((i * 89 + t * (14 + (i % 4) * 4)) % (W + 20)) - 10;
        const my = ((i * 59 + Math.sin(t * 1.1 + i) * 22) % (H - 220)) + 40;
        const size = i % 3 === 0 ? 5 : 4;
        ctx.fillStyle = moteColors[i % moteColors.length];
        ctx.globalAlpha = 0.32 + Math.sin(t * 2.5 + i) * 0.18;
        ctx.fillRect(Math.round(mx), Math.round(my), size, size);
      }
      ctx.globalAlpha = 1;

      // Chapter 4 Swirling Formulas Overlay (hidden while interactive drag-and-drop mini-game is active on chuong-4-b-1)
      const hideCanvasFormulasForDrag =
        beat.id === 'chuong-4-b-1' &&
        !isPlayingRef.current &&
        !isExportingRef.current &&
        !introCh4DragDoneRef.current;
      if (beat.chapterIndex === 3 && beat.kind !== 'title' && !hideCanvasFormulasForDrag) {
        const formulas = ['H₂O', 'I = U / R', 'CO₂ + H₂O', 'O₂↑', 'F = m·a', 'Sơ đồ?'];
        ctx.font = '700 20px "IBM Plex Mono", monospace';
        formulas.forEach((f, idx) => {
          const angle = t * 0.95 + idx * (Math.PI / 3);
          const fx = W / 2 + Math.cos(angle) * 270;
          const fy = 250 + Math.sin(angle * 1.2) * 90;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
          ctx.fillRect(fx - 54, fy - 22, 108, 30);
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.strokeRect(fx - 54, fy - 22, 108, 30);
          ctx.fillStyle = '#FACC15';
          ctx.textAlign = 'center';
          ctx.fillText(f, fx, fy);
        });
      }

      // Top Pixel HUD Bar (clean text, no boy sprite on narration)
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(28, 20, W - 56, 48);
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 20, W - 56, 48);

      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#ECFDF5';
      ctx.textAlign = 'left';
      ctx.fillText(beat.chapterTitle, 48, 50);

      ctx.font = '500 14px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#7DD3FC';
      ctx.textAlign = 'right';
      ctx.fillText(beat.setting, W - 48, 50);

      // Chapter 5, Chapter 14, Chapter 15 & Chapter 2 Cảnh 2–7 Floating Head Knowledge Bars
      if (beat.headBars && beat.headBars.length > 0) {
        const baseAccumulated = Math.min(
          100,
          Math.max(0, 20 - videoKnowledgePenaltyRef.current) + 5
        );
        const ch2CentaurBonus =
          beat.chapterIndex > 17 ||
          (ch2QuizSolvedRef.current[2] && ch2QuizSolvedRef.current[3]) ||
          (beat.chapterIndex === 17 && /^chuong-18-b-(7|8|9|10|11)$/.test(beat.id))
            ? 5
            : 0;
        const ch2ForestMax =
          beat.chapterIndex >= 20 ||
          (ch2QuizSolvedRef.current[4] &&
            ch2QuizSolvedRef.current[5] &&
            ch2QuizSolvedRef.current[6]) ||
          (beat.chapterIndex === 19 && /^chuong-20-b-[567]$/.test(beat.id));
        const accumulatedEnergy = ch2ForestMax
          ? 100
          : Math.min(100, baseAccumulated + ch2CentaurBonus);

        const holdSteady =
          (beat.chapterIndex === 13 &&
            !beat.id.endsWith('-b-0') &&
            !beat.id.endsWith('-b-1') &&
            !beat.id.endsWith('-b-9')) ||
          (beat.chapterIndex === 14 &&
            !beat.id.endsWith('-b-0') &&
            !beat.id.endsWith('-b-9')) ||
          beat.chapterIndex >= 15;
        beat.headBars.forEach((bar) => {
          const isMinhBar = bar.label.toUpperCase().includes('MINH');
          const resolvedBar =
            beat.chapterIndex >= 13 && !isMinhBar
              ? { ...bar, percent: accumulatedEnergy }
              : bar;
          drawFloatingHeadBar(
            ctx,
            resolvedBar,
            W,
            H,
            holdSteady ? 2.0 : localElapsed,
            t
          );
        });
      }

      // Chapter 6 Live Character Animation: surprised with glowing text over head -> runs into Dreamy Bookstore!
      if (beat.chapterIndex === 5 && beat.kind !== 'title') {
        const boySprite = boySpriteRef.current;
        const isRunningBeat =
          beat.id.endsWith('-b-4') ||
          beat.id.endsWith('-b-5') ||
          beat.kind === 'outro';

        // Compute character position & running animation
        let boyX = W * 0.5;
        let boyY = 492;
        let boyScale = 1.0;
        let boyAlpha = 1.0;
        let runBob = Math.sin(t * 4) * 1.5;

        if (beat.id.endsWith('-b-4')) {
          // Starts dashing toward the open door
          const p = easeInOutSine(rawProgress);
          boyY = 492 - p * 26;
          boyScale = 1.0 - p * 0.14;
          runBob = Math.abs(Math.sin(t * 16)) * -7;
        } else if (beat.id.endsWith('-b-5')) {
          // Runs straight into the glowing open doorway of Dreamy Bookstore
          const p = easeInOutSine(rawProgress);
          boyY = 466 - p * 46;
          boyScale = 0.86 - p * 0.34;
          boyAlpha = 1.0 - Math.max(0, (p - 0.55) / 0.45);
          runBob = Math.abs(Math.sin(t * 18)) * -8;
        } else if (beat.kind === 'outro') {
          boyAlpha = 0;
        }

        // Little pixel dust puffs behind feet when running
        if (isRunningBeat && boyAlpha > 0.05) {
          for (let d = 0; d < 3; d++) {
            const puffProgress = ((t * 3 + d * 0.33) % 1);
            const px = boyX + (d - 1) * 10;
            const py = boyY + 8 + puffProgress * 18;
            ctx.save();
            ctx.globalAlpha = (1 - puffProgress) * 0.6 * boyAlpha;
            ctx.fillStyle = '#FEF3C7';
            ctx.fillRect(px - 4, py - 4, 8, 8);
            ctx.restore();
          }
        }

        // Draw the user's actual pixel boy sprite with grounded walk/run/surprise motion!
        if (boySprite && boySprite.width > 0 && boyAlpha > 0.01) {
          const baseH = 102 * boyScale;
          const boyMode: CharacterActionMode = isRunningBeat
            ? 'run'
            : beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1')
            ? 'surprise'
            : isProtagonistSpeaker(beat.speaker, playerNameRef.current)
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(ctx, boySprite, boyX, boyY + runBob * 0.2, baseH, t, boyMode, boyAlpha, 1);
        }

        // Glowing floating text directly above the boy's head!
        if (!isRunningBeat && beat.kind !== 'quest') {
          const textFloat = Math.sin(t * 3.5) * 3;
          const headY = boyY - 104 + textFloat;
          const glowPulse = 0.72 + Math.sin(t * 5) * 0.25;

          ctx.save();
          // Outer golden-emerald glow
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 18 * glowPulse;

          const labelText =
            beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1')
              ? '✦ NHIỆM VỤ TÂN THỦ ĐANG KẾT NỐI... ✦'
              : '✦ NHIỆM VỤ: BÍ MẬT TẠI TIỆM SÁCH MỘNG MƠ ✦';
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          const tw = ctx.measureText(labelText).width + 32;

          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fillRect(boyX - tw / 2, headY - 34, tw, 30);
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2;
          ctx.strokeRect(boyX - tw / 2, headY - 34, tw, 30);

          ctx.fillStyle = '#FACC15';
          ctx.textAlign = 'center';
          ctx.fillText(labelText, boyX, headY - 14);

          // Surprised "!" bubble on initial reaction beats
          if (beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1')) {
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#EF4444';
            ctx.fillRect(boyX + 34, headY - 62, 26, 26);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2;
            ctx.strokeRect(boyX + 34, headY - 62, 26, 26);
            ctx.font = '700 16px "IBM Plex Mono", monospace';
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText('!', boyX + 47, headY - 43);
          }
          ctx.restore();
        }
      }

      // Chapter 6: Glowing 16-bit Quest Window ("NHIỆM VỤ TÂN THỦ") cleanly positioned above the boy
      if (beat.kind === 'quest' && beat.quest) {
        ctx.save();
        ctx.globalAlpha = boxAlpha;
        const qW = 740;
        const qH = 290;
        const qx = W / 2 - qW / 2;
        const qy = 84;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.93)';
        ctx.fillRect(qx, qy, qW, qH);
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 4;
        ctx.strokeRect(qx, qy, qW, qH);
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(qx + 6, qy + 6, qW - 12, qH - 12);

        ctx.fillStyle = '#10B981';
        ctx.fillRect(qx + 26, qy + 18, 240, 26);
        ctx.font = '700 12px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'left';
        ctx.fillText(beat.quest.badge, qx + 38, qy + 35);

        ctx.font = '700 25px "Fraunces", Georgia, serif';
        ctx.fillStyle = '#FACC15';
        ctx.fillText(beat.quest.title, qx + 26, qy + 74);

        ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#E2E8F0';
        drawSmoothFlowingText(
          ctx,
          beat.quest.description,
          qx + 26,
          qy + 104,
          qW - 52,
          22,
          localElapsed,
          beat.durationSec,
          'left'
        );

        ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#A7F3D0';
        beat.quest.objectives.forEach((obj, i) => {
          const objAppear = easeOutCubic(
            Math.max(0, Math.min(1, (localElapsed - (0.5 + i * 0.3)) / 0.3))
          );
          ctx.save();
          ctx.globalAlpha = boxAlpha * objAppear;
          ctx.fillText(obj, qx + 34, qy + 162 + i * 24);
          ctx.restore();
        });

        ctx.font = '700 15px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#FB923C';
        ctx.fillText(beat.quest.reward, qx + 26, qy + 272);
        ctx.restore();
      }

      // Chapter 7 Live Animation: Boy creeps cautiously ("lò dò") up to "Vương Quốc Axit" & gets sucked in!
      if (beat.chapterIndex === 6 && beat.kind !== 'title') {
        const boySprite = boySpriteRef.current;
        const bookX = 860;
        const bookY = 365;

        // Glowing floating book title label above the open spellbook
        if (beat.kind !== 'outro') {
          ctx.save();
          const glow = 0.7 + Math.sin(t * 5) * 0.28;
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 18 * glow;
          ctx.font = '700 15px "IBM Plex Mono", monospace';
          const bookLabel = '✦ VƯƠNG QUỐC AXIT ✦';
          const bw = ctx.measureText(bookLabel).width + 28;
          const byLabel = 232 + Math.sin(t * 3) * 3;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fillRect(bookX - bw / 2, byLabel, bw, 30);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2;
          ctx.strokeRect(bookX - bw / 2, byLabel, bw, 30);
          ctx.fillStyle = '#A7F3D0';
          ctx.textAlign = 'center';
          ctx.fillText(bookLabel, bookX, byLabel + 20);
          ctx.restore();
        }

        let boyX = 410;
        let boyY = 505;
        let boyScale = 1.0;
        let boyAlpha = 1.0;
        let boyAngle = 0;
        let stepBob = 0;

        if (beat.id.endsWith('-b-0')) {
          // Creeps cautiously along the stone aisle toward the book podium
          const p = easeInOutSine(rawProgress);
          boyX = 395 + p * 185;
          boyY = 502 - p * 44;
          boyScale = 1.02 - p * 0.06;
          stepBob = Math.abs(Math.sin(t * 6.5)) * -4;
        } else if (beat.id.endsWith('-b-1')) {
          // Reaches beside the podium and peers closely at "Vương Quốc Axit"
          const p = easeInOutSine(rawProgress);
          boyX = 580 + p * 65;
          boyY = 458 - p * 16;
          boyScale = 0.96 - p * 0.04;
          stepBob = Math.abs(Math.sin(t * 5)) * -2.5;
        } else if (beat.id.endsWith('-b-2')) {
          // Stands in wonder asking about the book
          boyX = 645;
          boyY = 442;
          boyScale = 0.92;
          stepBob = Math.sin(t * 3.5) * 1.5;
        } else if (beat.id.endsWith('-b-3')) {
          // Suddenly sucked into the spinning magical book vortex!
          const p = easeInOutSine(rawProgress);
          const pull = Math.pow(p, 1.35);
          boyX = 645 + (bookX - 645) * pull;
          boyY = 442 + (bookY - 442) * pull;
          boyScale = 0.92 * (1 - pull * 0.88);
          boyAngle = pull * Math.PI * 4.2;
          boyAlpha = 1 - Math.max(0, (p - 0.65) / 0.35);

          // Expanding & swirling portal rings around the book
          for (let r = 0; r < 4; r++) {
            const ringR = 26 + ((p * 240 + r * 45) % 190);
            ctx.save();
            ctx.globalAlpha = Math.max(0, 0.75 - ringR / 220);
            ctx.strokeStyle = r % 2 === 0 ? '#34D399' : '#38BDF8';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(bookX, bookY, ringR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Bright portal flash right as the boy enters the pages
          if (p > 0.6) {
            const flashAlpha = Math.sin(((p - 0.6) / 0.4) * Math.PI) * 0.55;
            ctx.save();
            ctx.fillStyle = `rgba(167, 243, 208, ${flashAlpha})`;
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
          }
        } else if (beat.kind === 'outro') {
          boyAlpha = 0;
        }

        if (boySprite && boySprite.width > 0 && boyAlpha > 0.01) {
          const baseH = 102 * boyScale;
          if (beat.id.endsWith('-b-3')) {
            const baseW = (boySprite.width / boySprite.height) * baseH;
            ctx.save();
            ctx.globalAlpha = boyAlpha;
            ctx.imageSmoothingEnabled = false;
            ctx.translate(boyX, boyY - baseH / 2 + stepBob);
            ctx.rotate(boyAngle);
            ctx.drawImage(boySprite, -baseW / 2, -baseH / 2, baseW, baseH);
            ctx.restore();
          } else {
            const mode: CharacterActionMode =
              beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1')
                ? 'walk'
                : isProtagonistSpeaker(beat.speaker, playerNameRef.current)
                ? 'speak'
                : 'idle';
            drawAnimatedCharacter(ctx, boySprite, boyX, boyY, baseH, t, mode, boyAlpha, 1);
          }
        }
      }

      // Chapter 8 Live Animation: Boy lands in Acid Kingdom & meets the talking Guide Cat!
      if (beat.chapterIndex === 7 && beat.kind !== 'title') {
        const boySprite = boySpriteRef.current;
        const catSprite = catSpriteRef.current;

        const isArrivalBeat = beat.id.endsWith('-b-0');
        const isBoyShockBeat = beat.id.endsWith('-b-2');
        const isCatSpeakingBeat = beat.speaker === 'Mèo Dẫn Đường';
        const isOutroBeat = beat.kind === 'outro';

        // Boy arrives gently with a brief landing sparkle, then stands on left-center plaza
        let boyX = 505;
        let boyY = 488;
        let boyBob = Math.sin(t * 3.5) * 1.5;
        if (isArrivalBeat) {
          const p = easeOutCubic(Math.min(1, rawProgress * 1.6));
          boyY = 448 + p * 40;
          boyBob = 0;
        } else if (isBoyShockBeat) {
          const jumpT = Math.max(0, Math.min(1, localElapsed / 0.45));
          boyBob = -Math.sin(jumpT * Math.PI) * 14;
        }

        // Guide cat trots cheerfully in from the stone arch on the right to greet the boy
        let catX = 740;
        let catY = 486;
        let catBob = Math.sin(t * 4.5 + 1) * 2;
        if (isArrivalBeat) {
          const p = easeInOutSine(rawProgress);
          catX = 975 - p * 235;
          catY = 466 + p * 20;
          catBob = Math.abs(Math.sin(t * 11)) * -6;
        } else if (isCatSpeakingBeat) {
          catBob = Math.abs(Math.sin(t * 6.5)) * -4;
        }

        const sceneAlpha = isOutroBeat ? 0.55 : 1.0;

        // Landing portal glow under the boy on arrival
        if (isArrivalBeat && rawProgress < 0.65) {
          const glowAlpha = (1 - rawProgress / 0.65) * 0.65;
          ctx.save();
          ctx.strokeStyle = `rgba(52, 211, 153, ${glowAlpha})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(boyX, boyY + 4, 46 * (1 + rawProgress * 0.4), 14, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Draw Boy Sprite with reactive arrival / surprise / speaking / idle motion
        if (boySprite && boySprite.width > 0) {
          const boyMode: CharacterActionMode = isBoyShockBeat
            ? 'surprise'
            : isProtagonistSpeaker(beat.speaker, playerNameRef.current)
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(
            ctx,
            boySprite,
            boyX,
            boyY + (isArrivalBeat ? boyBob : 0),
            148,
            t,
            boyMode,
            sceneAlpha,
            1
          );
        }

        // Surprised "!?" bubble over boy's head when he asks "Cậu định làm gì tôi?!"
        if (isBoyShockBeat) {
          ctx.save();
          const bxBubble = boyX + 46;
          const byBubble = boyY - 172 + boyBob;
          ctx.fillStyle = '#EF4444';
          ctx.fillRect(bxBubble, byBubble, 34, 28);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.strokeRect(bxBubble, byBubble, 34, 28);
          ctx.font = '700 16px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('!?', bxBubble + 17, byBubble + 20);
          ctx.restore();
        }

        // Draw Guide Cat Sprite with trotting dust puffs on arrival and lively speaking bounce
        if (catSprite && catSprite.width > 0) {
          const catMode: CharacterActionMode = isArrivalBeat
            ? 'walk'
            : isCatSpeakingBeat
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(ctx, catSprite, catX, catY, 108, t, catMode, sceneAlpha, -1);
        }

        // Cute floating label above Guide Cat when speaking
        if (isCatSpeakingBeat) {
          ctx.save();
          const tagY = catY - 138 + catBob;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fillRect(catX - 46, tagY, 92, 26);
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2;
          ctx.strokeRect(catX - 46, tagY, 92, 26);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FACC15';
          ctx.textAlign = 'center';
          ctx.fillText('Meow~ ♪', catX, tagY + 18);
          ctx.restore();
        }
      }

      // Chapter 9 Live Interaction: Boy & Cat talk with Bà Natri; Bác Mice walks in from open door; Boy walks into Storage Vault!
      if (beat.chapterIndex === 8 && beat.kind !== 'title' && beat.kind !== 'quest') {
        const boySprite = boySpriteRef.current;
        const catSprite = catSpriteRef.current;
        const miceSprite = miceSpriteRef.current;

        const boySpeaking = isProtagonistSpeaker(beat.speaker, playerNameRef.current);
        const natriSpeaking = beat.speaker === 'Bà Natri';
        const miceSpeaking = beat.speaker === 'Bác Mice';

        const isMiceEntering = beat.id.endsWith('-b-5');
        const isAfterMiceArrived =
          beat.id.endsWith('-b-6') ||
          beat.id.endsWith('-b-7') ||
          beat.id.endsWith('-b-9');
        const showStorageGuide = beat.id.endsWith('-b-7') || beat.id.endsWith('-b-9');
        const isWalkingToStorage = beat.id.endsWith('-b-9');

        // Boy & Cat positions (standing across counter, then guided through rear archway on b-9)
        let boyX = 560;
        let boyY = 556;
        let boyScale = 1.0;
        let boyAlpha = 1.0;
        let boyBob = boySpeaking ? Math.abs(Math.sin(t * 7)) * -6 : Math.sin(t * 3) * 1.5;

        let catX = 430;
        let catY = 564;
        let catScale = 1.0;
        let catAlpha = 1.0;
        let catBob = Math.sin(t * 4.5) * 2;

        if (isWalkingToStorage) {
          const p = easeInOutSine(rawProgress);
          boyX = 560 + (935 - 560) * p;
          boyY = 556 + (362 - 556) * p;
          boyScale = 1.0 - p * 0.44;
          boyAlpha = p > 0.72 ? Math.max(0.18, 1 - ((p - 0.72) / 0.28) * 0.82) : 1.0;
          boyBob = Math.abs(Math.sin(t * 11)) * -6;

          const cp = Math.max(0, Math.min(1, (p - 0.08) / 0.92));
          catX = 430 + (882 - 430) * cp;
          catY = 564 + (378 - 564) * cp;
          catScale = 1.0 - cp * 0.44;
          catAlpha = cp > 0.74 ? Math.max(0.2, 1 - ((cp - 0.74) / 0.26) * 0.8) : 1.0;
          catBob = Math.abs(Math.sin(t * 12)) * -5;
        }

        // Glowing guided sign over the arched rear doorway leading to Storage Vault
        if (showStorageGuide) {
          const archX = 935;
          const archY = 186 + Math.sin(t * 5) * 4;
          ctx.save();
          ctx.fillStyle = 'rgba(6, 95, 70, 0.94)';
          ctx.fillRect(archX - 104, archY, 208, 30);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(archX - 104, archY, 208, 30);
          ctx.font = '700 12px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText('✦ LỐI VÀO NHÀ KHO ↓ ✦', archX, archY + 19);

          // Soft doorway pulse
          ctx.strokeStyle = `rgba(52, 211, 153, ${0.45 + 0.35 * Math.sin(t * 6)})`;
          ctx.lineWidth = 3;
          ctx.strokeRect(872, 224, 126, 136);
          ctx.restore();
        }

        // Draw Boy Sprite with walk / speak / idle action physics
        if (boySprite && boySprite.width > 0) {
          const boyMode: CharacterActionMode = isWalkingToStorage
            ? 'walk'
            : boySpeaking
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(
            ctx,
            boySprite,
            boyX,
            boyY,
            192 * boyScale,
            t,
            boyMode,
            boyAlpha,
            1
          );
        }

        // Draw Guide Cat Sprite with walk / idle motion
        if (catSprite && catSprite.width > 0) {
          const catMode: CharacterActionMode = isWalkingToStorage
            ? 'walk'
            : beat.speaker === 'Mèo Dẫn Đường'
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(
            ctx,
            catSprite,
            catX,
            catY,
            115 * catScale,
            t,
            catMode,
            catAlpha,
            1
          );
        }

        // Draw Bác Mice walking in from the open right door (b-5) and standing to interact (b-6..b-9)
        if ((isMiceEntering || isAfterMiceArrived) && miceSprite && miceSprite.width > 0) {
          let miceX = 815;
          let miceY = 582;
          let miceScale = 1.0;
          let miceAlpha = 1.0;
          const miceBob = miceSpeaking ? Math.abs(Math.sin(t * 7)) * -5 : Math.sin(t * 2.8) * 1.5;

          if (isMiceEntering) {
            const p = easeInOutSine(rawProgress);
            miceX = 1150 - p * (1150 - 815);
            miceY = 468 + p * (582 - 468);
            miceScale = 0.58 + p * 0.42;
            miceAlpha = Math.min(1, p * 1.9);
          } else if (isWalkingToStorage) {
            miceX = 775;
          }

          const miceH = 295 * miceScale;
          const miceMode: CharacterActionMode = isMiceEntering
            ? 'walk'
            : miceSpeaking
            ? 'speak'
            : 'idle';
          drawAnimatedCharacter(ctx, miceSprite, miceX, miceY, miceH, t, miceMode, miceAlpha, -1);

          if (miceSpeaking) {
            ctx.save();
            const labelY = miceY - miceH - 34 + miceBob;
            ctx.fillStyle = 'rgba(180, 83, 9, 0.94)';
            ctx.fillRect(miceX - 66, labelY, 132, 26);
            ctx.strokeStyle = '#FACC15';
            ctx.lineWidth = 2;
            ctx.strokeRect(miceX - 66, labelY, 132, 26);
            ctx.font = '700 12px "IBM Plex Mono", monospace';
            ctx.fillStyle = '#FEF3C7';
            ctx.textAlign = 'center';
            ctx.fillText('Bác Mice 💬', miceX, labelY + 17);
            ctx.restore();
          }
        }

        // Visual interaction cue for Grandma Bà Natri (x=335, y=170) & Boy
        if (natriSpeaking || boySpeaking) {
          const displayName = getDisplayPlayerName(playerNameRef.current);
          const targetX = natriSpeaking ? 335 : boyX;
          const targetY = natriSpeaking ? 168 : boyY - 224 + boyBob;
          const label = natriSpeaking ? 'Bà Natri (Na) 💬' : `${displayName} 💬`;
          ctx.save();
          ctx.font = '700 12px "IBM Plex Mono", monospace';
          const lblW = Math.max(144, ctx.measureText(label).width + 28);
          ctx.fillStyle = natriSpeaking ? 'rgba(5, 150, 105, 0.92)' : 'rgba(2, 132, 199, 0.92)';
          ctx.fillRect(targetX - lblW / 2, targetY, lblW, 26);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.strokeRect(targetX - lblW / 2, targetY, lblW, 26);
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText(label, targetX, targetY + 17);
          ctx.restore();
        }
      }

      // Chapter 10 Live Pop-Up: 5 Mailboxes in Storage Vault clicked one by one, then Bar Choose & Bác Mice Kettle!
      if (beat.chapterIndex === 9 && beat.kind !== 'title') {
        const isBarChooseBeat = beat.id.endsWith('-b-6');
        const isMiceKettleBeat =
          beat.id.endsWith('-b-7') ||
          beat.id.endsWith('-b-8') ||
          beat.id.endsWith('-b-9') ||
          beat.id.endsWith('-b-10');
        const isVaultBeat = !isBarChooseBeat && !isMiceKettleBeat;

        const popSpecs = VAULT_MAILBOX_SPECS;

        const activeIdx = popSpecs.findIndex((s) => beat.id.endsWith(s.suffix));
        const isWaitingUserClick =
          !isExportingRef.current &&
          activeIdx >= 0 &&
          !vaultOpenedLettersRef.current[activeIdx];

        // Draw 5 glowing Mailboxes ("hòm thư") ONLY while inside the Storage Vault
        if (isVaultBeat) {
          popSpecs.forEach((spec, idx) => {
            const isCurrent = idx === activeIdx;
            const isOpened = isExportingRef.current
              ? activeIdx > idx || activeIdx === -1
              : Boolean(vaultOpenedLettersRef.current[idx]) || activeIdx === -1;
            const boxW = isCurrent ? 56 : 48;
            const boxH = isCurrent ? 40 : 34;
            const bxBox = spec.originX - boxW / 2;
            const byBox = spec.originY - boxH / 2 + Math.sin(t * 3.5 + idx) * 2.5;

            ctx.save();
            // Outer soft glow
            ctx.fillStyle = isCurrent
              ? 'rgba(251, 191, 36, 0.34)'
              : isOpened
              ? 'rgba(16, 185, 129, 0.24)'
              : 'rgba(250, 204, 21, 0.18)';
            ctx.beginPath();
            ctx.arc(spec.originX, spec.originY, isCurrent ? 38 : 28, 0, Math.PI * 2);
            ctx.fill();

            // Mailbox / Envelope body
            ctx.fillStyle = isOpened ? '#065F46' : isCurrent ? '#FEF3C7' : '#1E293B';
            ctx.fillRect(bxBox, byBox, boxW, boxH);
            ctx.strokeStyle = isCurrent ? spec.accent : isOpened ? '#34D399' : '#FACC15';
            ctx.lineWidth = isCurrent ? 3 : 2;
            ctx.strokeRect(bxBox, byBox, boxW, boxH);

            // Envelope V-flap lines
            ctx.beginPath();
            ctx.moveTo(bxBox, byBox);
            ctx.lineTo(spec.originX, byBox + boxH * 0.56);
            ctx.lineTo(bxBox + boxW, byBox);
            ctx.strokeStyle = isCurrent ? spec.accent : isOpened ? '#6EE7B7' : '#FDE047';
            ctx.lineWidth = 1.8;
            ctx.stroke();

            // Small corner badge number 1..5
            ctx.fillStyle = isCurrent ? spec.accent : isOpened ? '#10B981' : '#F59E0B';
            ctx.fillRect(bxBox + boxW - 16, byBox - 10, 20, 18);
            ctx.font = '700 11px "IBM Plex Mono", monospace';
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.fillText(isOpened ? '✓' : `${idx + 1}`, bxBox + boxW - 6, byBox + 3);
            ctx.restore();
          });
        }

        const activePop = activeIdx >= 0 ? popSpecs[activeIdx] : undefined;
        if (activePop) {
          const prevSpec = activeIdx > 0 ? popSpecs[activeIdx - 1] : null;
          const startCurX = prevSpec ? prevSpec.originX : 620;
          const startCurY = prevSpec ? prevSpec.originY : 450;

          const moveStart = activeIdx === 0 ? 0.95 : 0.15;
          const moveDur = activeIdx === 0 ? 1.25 : 0.85;
          const clickAt = activeIdx === 0 ? 2.45 : 1.15;

          const moveT = easeInOutSine(
            Math.max(0, Math.min(1, (localElapsed - moveStart) / moveDur))
          );
          const curX = startCurX + (activePop.originX - startCurX) * moveT;
          const curY = startCurY + (activePop.originY - startCurY) * moveT;

          // Expanding click ripple when opened (or during automated export)
          const clickProgress = isWaitingUserClick
            ? 0
            : Math.max(0, Math.min(1, (localElapsed - clickAt) / 0.5));
          const isPressing = localElapsed >= clickAt && localElapsed <= clickAt + 0.18;
          const cursorScale = isPressing ? 0.8 : 1.0;

          if (clickProgress > 0 && clickProgress < 1) {
            ctx.save();
            ctx.strokeStyle = activePop.accent;
            ctx.globalAlpha = 1 - clickProgress;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(activePop.originX, activePop.originY, 12 + clickProgress * 46, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Boy stands/walks inside Storage Vault facing the target mailbox before the letter card opens
          const boySpriteVault = boySpriteRef.current;
          if (
            boySpriteVault &&
            boySpriteVault.width > 0 &&
            (isWaitingUserClick || localElapsed < clickAt + 0.45)
          ) {
            const prevBx =
              activeIdx > 0 ? Math.min(920, Math.max(320, popSpecs[activeIdx - 1].originX - 95)) : 520;
            const targetBx = Math.min(920, Math.max(320, activePop.originX - 95));
            const walkT = easeInOutSine(Math.min(1, localElapsed / Math.max(0.6, clickAt * 0.72)));
            const bxVault = prevBx + (targetBx - prevBx) * walkT;
            const byVault = 592;
            const fadeOutBeforeCard =
              !isWaitingUserClick && localElapsed >= clickAt
                ? Math.max(0, 1 - (localElapsed - clickAt) / 0.45)
                : 1;
            const vaultMode: CharacterActionMode = isWaitingUserClick
              ? walkT < 0.88
                ? 'walk'
                : 'idle'
              : walkT < 0.94
              ? 'walk'
              : 'surprise';
            drawAnimatedCharacter(
              ctx,
              boySpriteVault,
              bxVault,
              byVault,
              152,
              t,
              vaultMode,
              fadeOutBeforeCard * boxAlpha,
              targetBx >= prevBx ? 1 : -1
            );
          }

          // Enlarged Illustrated Secret Letter Card opens once the player clicks the mailbox (or automatically during video export)
          if (!isWaitingUserClick && localElapsed >= clickAt) {
            const popElapsed = localElapsed - clickAt;
            const popT = easeOutCubic(Math.min(1, popElapsed / 0.6));
            const bounceY = Math.sin(t * 3.5) * 2;
            const cardW = 1244;
            const cardH = 612;
            const cx = activePop.originX + (W / 2 - activePop.originX) * popT;
            const cy = activePop.originY + (390 - activePop.originY) * popT + bounceY;
            const scale = 0.32 + popT * 0.68;

            ctx.save();
            ctx.globalAlpha = boxAlpha;
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            // Parchment shadow & double-framed letter body
            ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
            ctx.fillRect(-cardW / 2 + 12, -cardH / 2 + 12, cardW, cardH);

            ctx.fillStyle = '#FFFBEB';
            ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
            ctx.strokeStyle = activePop.accent;
            ctx.lineWidth = 6;
            ctx.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH);
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(-cardW / 2 + 10, -cardH / 2 + 10, cardW - 20, cardH - 20);

            // Left Enlarged Live Animated Mini-Video (680x510, 4:3 — over 2.3x larger area!)
            const illX = -cardW / 2 + 22;
            const illW = 680;
            const illH = 510;
            const illY = -illH / 2;
            ctx.save();
            ctx.beginPath();
            ctx.rect(illX, illY, illW, illH);
            ctx.clip();
            drawSecretLetterAnimation(
              ctx,
              activeIdx as SecretLetterIndex,
              illX,
              illY,
              illW,
              illH,
              t
            );
            ctx.restore();

            // Crisp live video badge inside top-right corner of the visual box
            ctx.save();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.fillRect(illX + illW - 164, illY + 10, 152, 28);
            ctx.fillStyle = '#34D399';
            ctx.font = '700 13px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('▶ VIDEO MINH HỌA', illX + illW - 88, illY + 29);
            ctx.restore();

            ctx.strokeStyle = activePop.accent;
            ctx.lineWidth = 4.5;
            ctx.strokeRect(illX, illY, illW, illH);

            // Right Content Area with Large Wrapped Typography
            const textX = illX + illW + 26;
            const textMaxW = cardW / 2 - 24 - textX;
            ctx.font = '700 14px "IBM Plex Mono", monospace';
            const badgeW = Math.min(textMaxW, ctx.measureText(activePop.badge).width + 28);
            ctx.fillStyle = activePop.accent;
            ctx.fillRect(textX, -cardH / 2 + 28, badgeW, 34);
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'left';
            ctx.fillText(activePop.badge, textX + 14, -cardH / 2 + 50, textMaxW - 20);

            // Large Wrapped Serif Heading (never squished horizontally)
            ctx.font = '700 30px "Fraunces", Georgia, serif';
            ctx.fillStyle = '#0F172A';
            const titleLines = wrapTextLines(ctx, activePop.title, textMaxW);
            let titleY = -cardH / 2 + 100;
            for (const tLine of titleLines) {
              ctx.fillText(tLine, textX, titleY);
              titleY += 37;
            }

            // Divider line positioned cleanly below heading
            const dividerY = titleY - 18;
            ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(textX, dividerY);
            ctx.lineTo(textX + textMaxW, dividerY);
            ctx.stroke();

            // Large Multi-line Wrapped Content Lines
            let cursorY = dividerY + 36;
            const bodyItems = [
              {
                text: activePop.line1,
                font: '600 20.5px "Plus Jakarta Sans", sans-serif',
                color: '#1E293B',
                lh: 29,
              },
              {
                text: activePop.line2,
                font: '600 20.5px "Plus Jakarta Sans", sans-serif',
                color: '#1E293B',
                lh: 29,
              },
              {
                text: activePop.line3,
                font: '700 18.5px "IBM Plex Mono", monospace',
                color: '#047857',
                lh: 27,
              },
            ];

            for (const item of bodyItems) {
              ctx.font = item.font;
              ctx.fillStyle = item.color;
              const wrapped = wrapTextLines(ctx, item.text, textMaxW);
              for (const wLine of wrapped) {
                ctx.fillText(wLine, textX, cursorY);
                cursorY += item.lh;
              }
              cursorY += 16;
            }

            ctx.restore();
          }

          // Draw automated white pixel cursor ONLY during video export (during live playback the player clicks the mailbox directly!)
          if (isExportingRef.current) {
            ctx.save();
            ctx.translate(curX + 4, curY + 6);
            ctx.scale(cursorScale, cursorScale);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, 30);
            ctx.lineTo(8, 23);
            ctx.lineTo(14, 34);
            ctx.lineTo(19, 31);
            ctx.lineTo(13, 20);
            ctx.lineTo(23, 20);
            ctx.closePath();
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
            ctx.strokeStyle = '#0F172A';
            ctx.lineWidth = 2.5;
            ctx.lineJoin = 'round';
            ctx.stroke();
            ctx.restore();
          }
        }

        // b-6: Boy stands at Quầy Pha Chế looking at the 5 real items on counter
        // During live playback before solving/dismissing, let the user click directly via the interactive overlay (no auto-spoiler!); during video export, animate the cursor picking Giấm ăn
        if (beat.id.endsWith('-b-6') && (isExportingRef.current || barChoiceDismissedRef.current)) {
          const counterItems = [
            { label: 'Giấm ăn', x: 489, y: 392, tagY: 256, target: true },
            { label: 'Siro dâu', x: 653, y: 342, tagY: 222, target: false },
            { label: 'Nước lọc', x: 813, y: 396, tagY: 290, target: false },
            { label: 'Dầu ăn', x: 979, y: 372, tagY: 234, target: false },
            { label: 'Đường cát', x: 1137, y: 406, tagY: 304, target: false },
          ];
          const clickAt = 2.15;
          const picked = localElapsed >= clickAt;
          const vinegarSpot = counterItems[0];

          ctx.save();
          ctx.globalAlpha = boxAlpha;

          counterItems.forEach((item) => {
            const isChosen = picked && item.target;
            const tagW = isChosen ? 214 : 132;
            const tagH = 34;
            ctx.fillStyle = isChosen ? 'rgba(6, 95, 70, 0.96)' : 'rgba(15, 23, 42, 0.9)';
            ctx.fillRect(item.x - tagW / 2, item.tagY - 4, tagW, tagH);
            ctx.strokeStyle = isChosen ? '#34D399' : '#94A3B8';
            ctx.lineWidth = isChosen ? 3 : 2;
            ctx.strokeRect(item.x - tagW / 2, item.tagY - 4, tagW, tagH);

            ctx.font = '700 15px "IBM Plex Mono", monospace';
            ctx.fillStyle = isChosen ? '#6EE7B7' : '#F8FAFC';
            ctx.textAlign = 'center';
            ctx.fillText(
              isChosen ? '✓ GIẤM ĂN (CH₃COOH)' : item.label,
              item.x,
              item.tagY + 18
            );
          });

          // Glowing highlight frame directly around the real pixel Vinegar bottle once picked
          if (picked) {
            ctx.strokeStyle = '#34D399';
            ctx.lineWidth = 4;
            ctx.strokeRect(vinegarSpot.x - 56, vinegarSpot.y - 102, 112, 160);
          }

          // Animated Mouse Cursor gliding smoothly across counter items onto the real Giấm ăn bottle!
          const curMove = easeInOutSine(Math.max(0, Math.min(1, (localElapsed - 0.8) / 1.15)));
          const curStartX = 1120;
          const curStartY = 415;
          const curX = curStartX + (vinegarSpot.x - curStartX) * curMove;
          const curY = curStartY + (vinegarSpot.y - curStartY) * curMove - Math.sin(curMove * Math.PI) * 32;
          const isPress = localElapsed >= clickAt && localElapsed <= clickAt + 0.18;
          const clickRipple = Math.max(0, Math.min(1, (localElapsed - clickAt) / 0.55));

          if (clickRipple > 0 && clickRipple < 1) {
            ctx.strokeStyle = '#34D399';
            ctx.globalAlpha = 1 - clickRipple;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(vinegarSpot.x, vinegarSpot.y, 16 + clickRipple * 54, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.globalAlpha = 1;
          ctx.translate(curX, curY);
          ctx.scale(isPress ? 0.8 : 1, isPress ? 0.8 : 1);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 30);
          ctx.lineTo(8, 23);
          ctx.lineTo(14, 34);
          ctx.lineTo(19, 31);
          ctx.lineTo(13, 20);
          ctx.lineTo(23, 20);
          ctx.closePath();
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 2.5;
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.restore();
        }

        // b-7: Live fizzy CO2 bubbles dissolving CaCO3 scale inside the kettle as the boy pours vinegar!
        if (beat.id.endsWith('-b-7')) {
          ctx.save();
          for (let b = 0; b < 14; b++) {
            const phase = (t * 1.4 + b * 0.23) % 1;
            const bxBubble = 640 + Math.sin(b * 2.7 + t * 3) * 42;
            const byBubble = 490 - phase * 145;
            const br = 4 + (b % 4) * 2.2;
            ctx.globalAlpha = (1 - phase) * 0.85;
            ctx.fillStyle = b % 2 === 0 ? '#FFFFFF' : '#7DD3FC';
            ctx.beginPath();
            ctx.arc(bxBubble, byBubble, br, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 95, 70, 0.92)';
          ctx.fillRect(W / 2 - 295, 84, 590, 42);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 295, 84, 590, 42);
          ctx.font = '700 15px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText('CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O · Cặn tan sạch!', W / 2, 110);
          ctx.restore();
        }

        // b-8, b-9 & b-10: Sparkling celebration when Bác Mice & Bà Natri thank the boy (no knowledge/gold reward)
        if (beat.id.endsWith('-b-8') || beat.id.endsWith('-b-9') || beat.id.endsWith('-b-10')) {
          ctx.save();
          for (let s = 0; s < 8; s++) {
            const ang = (s / 8) * Math.PI * 2 + t * 1.6;
            const sx = 640 + Math.cos(ang) * 185;
            const sy = 385 + Math.sin(ang) * 90;
            ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 6 + s);
            ctx.fillStyle = '#FACC15';
            ctx.font = '700 20px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', sx, sy);
          }
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 95, 70, 0.94)';
          ctx.fillRect(W / 2 - 255, 84, 510, 40);
          ctx.strokeStyle = '#6EE7B7';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 255, 84, 510, 40);
          ctx.font = '700 15px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText('★ BÌNH ĐUN SẠCH BONG · BÁC MICE & BÀ NATRI CẢM ƠN! ★', W / 2, 109);
          ctx.restore();
        }
      }

      // Chapter 11 Live Animation: b-0 entrance, b-1 boyServeStrawberry illustration, b-2/b-3 girlStomachPain + shake, b-4 boy runs into bar & selects NaHCO3, b-5 girl sits at table drinking medicine, b-6 recovery heart celebration
      if (beat.chapterIndex === 10 && beat.kind !== 'title') {
        const boySprite = boySpriteRef.current;
        const girlSprite = girlSpriteRef.current;

        if (beat.id.endsWith('-b-0')) {
          // Inside Bà Natri's cafe: Boy stands near counter greeting while Young Woman walks in from the open right wooden door
          if (boySprite && boySprite.width > 0) {
            drawAnimatedCharacter(ctx, boySprite, 545, 556, 190, t, 'idle', 1, 1);
          }
          if (girlSprite && girlSprite.width > 0) {
            const p = easeInOutSine(rawProgress);
            const girlX = 1150 - p * (1150 - 805);
            const girlY = 468 + p * (578 - 468);
            const girlScale = 0.58 + p * 0.42;
            const girlAlpha = Math.min(1, p * 1.9);
            const girlH = 265 * girlScale;
            const girlMode: CharacterActionMode = p < 0.88 ? 'walk' : 'speak';
            drawAnimatedCharacter(ctx, girlSprite, girlX, girlY, girlH, t, girlMode, girlAlpha, -1);

            const labelY = girlY - girlH - 34;
            ctx.save();
            ctx.globalAlpha = girlAlpha;
            ctx.fillStyle = 'rgba(219, 39, 119, 0.94)';
            ctx.fillRect(girlX - 88, labelY, 176, 26);
            ctx.strokeStyle = '#FBCFE8';
            ctx.lineWidth = 2;
            ctx.strokeRect(girlX - 88, labelY, 176, 26);
            ctx.font = '700 12px "IBM Plex Mono", monospace';
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.fillText('Cô gái trẻ 💬', girlX, labelY + 17);
            ctx.restore();
          }
        } else if (beat.id.endsWith('-b-1')) {
          // b-1 shows full boyServeStrawberry illustration unobstructed with subtle strawberry badge
          const bxPill = 935;
          const byPill = 160 + Math.sin(t * 4.5) * 4;
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(219, 39, 119, 0.92)';
          ctx.fillRect(bxPill - 115, byPill, 230, 30);
          ctx.strokeStyle = '#FBCFE8';
          ctx.lineWidth = 2;
          ctx.strokeRect(bxPill - 115, byPill, 230, 30);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('🍓 Mang ly nước dâu phục vụ', bxPill, byPill + 20);
          ctx.restore();
        } else if (beat.id.endsWith('-b-2') || beat.id.endsWith('-b-3')) {
          // b-2 & b-3 show full girlStomachPain illustration with gentle screen shake
          const gx = 645 + Math.sin(t * 34) * 3.2;
          const gy = 252 + Math.sin(t * 6) * 3 + Math.cos(t * 27) * 2.1;
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(190, 18, 60, 0.92)';
          ctx.fillRect(gx - 108, gy, 216, 28);
          ctx.strokeStyle = '#FDA4AF';
          ctx.lineWidth = 2;
          ctx.strokeRect(gx - 108, gy, 216, 28);
          ctx.font = '700 12px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('😖 Ôm bụng đau dạ dày!', gx, gy + 18);
          ctx.restore();
        } else if (beat.id.endsWith('-b-4') && (isExportingRef.current || barStomachDismissedRef.current)) {
          // b-4: Boy stands at Quầy Pha Chế looking at 5 real items & Mouse Cursor clicks NaHCO3 box (matching Bác Mice's b-6!)
          const counterItems = [
            { label: 'Kẹo / Socola', x: 496, y: 398, tagY: 254, target: false },
            { label: 'Cocacola', x: 655, y: 394, tagY: 224, target: false },
            { label: 'NaHCO₃', x: 813, y: 386, tagY: 266, target: true },
            { label: 'Thuốc dạ dày', x: 979, y: 392, tagY: 228, target: false },
            { label: 'Thêm siro dâu', x: 1137, y: 348, tagY: 286, target: false },
          ];
          const clickAt = 2.05;
          const picked = localElapsed >= clickAt;
          const nahco3Spot = counterItems[2];

          ctx.save();
          ctx.globalAlpha = boxAlpha;

          counterItems.forEach((item) => {
            const isChosen = picked && item.target;
            const tagW = isChosen ? 176 : 140;
            const tagH = 34;
            ctx.fillStyle = isChosen ? 'rgba(6, 95, 70, 0.96)' : 'rgba(15, 23, 42, 0.9)';
            ctx.fillRect(item.x - tagW / 2, item.tagY - 4, tagW, tagH);
            ctx.strokeStyle = isChosen ? '#34D399' : '#94A3B8';
            ctx.lineWidth = isChosen ? 3 : 2;
            ctx.strokeRect(item.x - tagW / 2, item.tagY - 4, tagW, tagH);

            ctx.font = '700 14px "IBM Plex Mono", monospace';
            ctx.fillStyle = isChosen ? '#6EE7B7' : '#F8FAFC';
            ctx.textAlign = 'center';
            ctx.fillText(
              isChosen ? '✓ CHỌN NaHCO₃!' : item.label,
              item.x,
              item.tagY + 18
            );
          });

          if (picked) {
            ctx.strokeStyle = '#34D399';
            ctx.lineWidth = 4;
            ctx.strokeRect(nahco3Spot.x - 60, nahco3Spot.y - 86, 120, 146);
          }

          const curMove = easeInOutSine(Math.max(0, Math.min(1, (localElapsed - 0.75) / 1.15)));
          const curStartX = 1120;
          const curStartY = 415;
          const curX = curStartX + (nahco3Spot.x - curStartX) * curMove;
          const curY =
            curStartY +
            (nahco3Spot.y - curStartY) * curMove -
            Math.sin(curMove * Math.PI) * 32;
          const isPress = localElapsed >= clickAt && localElapsed <= clickAt + 0.18;
          const clickRipple = Math.max(0, Math.min(1, (localElapsed - clickAt) / 0.55));

          if (clickRipple > 0 && clickRipple < 1) {
            ctx.strokeStyle = '#34D399';
            ctx.globalAlpha = 1 - clickRipple;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(nahco3Spot.x, nahco3Spot.y, 16 + clickRipple * 54, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.globalAlpha = 1;
          ctx.translate(curX, curY);
          ctx.scale(isPress ? 0.8 : 1, isPress ? 0.8 : 1);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 30);
          ctx.lineTo(8, 23);
          ctx.lineTo(14, 34);
          ctx.lineTo(19, 31);
          ctx.lineTo(13, 20);
          ctx.lineTo(23, 20);
          ctx.closePath();
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 2.5;
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.restore();
        } else if (beat.id.endsWith('-b-5')) {
          // b-5: girl sits right at the cafe table and drinks the NaHCO3 medicine the boy brought
          const mx = 665;
          const my = 185 + Math.sin(t * 4) * 4;
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(14, 116, 144, 0.92)';
          ctx.fillRect(mx - 145, my, 290, 30);
          ctx.strokeStyle = '#BAE6FD';
          ctx.lineWidth = 2;
          ctx.strokeRect(mx - 145, my, 290, 30);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('💊 Uống thuốc NaHCO₃ dịu dạ dày...', mx, my + 20);
          ctx.restore();

          for (let s = 0; s < 6; s++) {
            const phase = (t * 0.6 + s * 0.19) % 1;
            const sx = 540 + s * 28 + Math.sin(t * 4 + s) * 8;
            const sy = 380 - phase * 110;
            ctx.save();
            ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.85;
            ctx.fillStyle = '#A7F3D0';
            ctx.font = '700 16px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', sx, sy);
            ctx.restore();
          }
        } else {
          // b-6: girlThankAtTable Special Recovery Celebration right at the cafe table!
          const drawHeart = (
            hx: number,
            hy: number,
            size: number,
            fill: string,
            stroke: string,
            alpha: number
          ) => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(hx, hy);
            ctx.scale(size / 20, size / 20);
            ctx.beginPath();
            ctx.moveTo(0, 6);
            ctx.bezierCurveTo(-12, -4, -12, -16, 0, -8);
            ctx.bezierCurveTo(12, -16, 12, -4, 0, 6);
            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          };

          const activeName = playerNameRef.current?.trim();
          const thankLabel = activeName ? `Cảm ơn ${activeName}!` : 'Cảm ơn cậu bé!';
          const gx = 655;
          const gy = 232 + Math.sin(t * 5) * 4;
          ctx.save();
          ctx.font = '700 12px "IBM Plex Mono", monospace';
          const thankW = Math.max(210, ctx.measureText(thankLabel).width + 64);
          ctx.fillStyle = 'rgba(225, 29, 72, 0.94)';
          ctx.fillRect(gx - thankW / 2, gy, thankW, 30);
          ctx.strokeStyle = '#FECDD3';
          ctx.lineWidth = 2;
          ctx.strokeRect(gx - thankW / 2, gy, thankW, 30);
          drawHeart(gx - thankW / 2 + 21, gy + 16, 12, '#FFFFFF', '#FFE4E6', 1);
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText(thankLabel, gx + 12, gy + 19);
          ctx.restore();

          const bxTag = 950;
          const byTag = 192 + Math.sin(t * 4.6 + 1) * 4;
          ctx.save();
          ctx.fillStyle = 'rgba(5, 150, 105, 0.94)';
          ctx.fillRect(bxTag - 72, byTag, 144, 26);
          ctx.strokeStyle = '#A7F3D0';
          ctx.lineWidth = 2;
          ctx.strokeRect(bxTag - 72, byTag, 144, 26);
          ctx.font = '700 12px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('Tuyệt vời! ★', bxTag, byTag + 17);
          ctx.restore();

          // Rising animated recovery hearts & golden celebration sparkles
          for (let h = 0; h < 7; h++) {
            const phase = (t * 0.55 + h * 0.17) % 1;
            const hx = 360 + h * 102 + Math.sin(t * 3 + h) * 14;
            const hy = 460 - phase * 230;
            const hAlpha = Math.sin(phase * Math.PI) * 0.92;
            drawHeart(hx, hy, 18 + (h % 3) * 4, '#F43F5E', '#FFE4E6', hAlpha);
          }
          for (let s = 0; s < 8; s++) {
            const ang = (s / 8) * Math.PI * 2 + t * 1.8;
            const sx = 640 + Math.cos(ang) * 265;
            const sy = 340 + Math.sin(ang) * 95;
            ctx.save();
            ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 6 + s);
            ctx.fillStyle = '#FACC15';
            ctx.font = '700 20px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', sx, sy);
            ctx.restore();
          }

          // Top-center Special Recovery Heart Celebration Banner
          const beatScale = 1 + Math.abs(Math.sin(t * 4.5)) * 0.18;
          const celebName = playerNameRef.current?.trim()
            ? playerNameRef.current.trim().toUpperCase()
            : 'CẬU BÉ';
          const celebText = `HỒI PHỤC HOÀN TOÀN · CẢM ƠN ${celebName} ĐÃ CHĂM SÓC TẬN TÌNH!`;
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          const celebW = Math.max(630, ctx.measureText(celebText).width + 88);
          ctx.fillStyle = 'rgba(6, 95, 70, 0.94)';
          ctx.fillRect(W / 2 - celebW / 2, 82, celebW, 44);
          ctx.strokeStyle = '#FDA4AF';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - celebW / 2, 82, celebW, 44);
          drawHeart(W / 2 - celebW / 2 + 32, 106, 20 * beatScale, '#F43F5E', '#FFFFFF', 1);
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText(celebText, W / 2 + 12, 109);
          ctx.restore();
        }
      }

      // Chapter 13 Live Animation: Morning glowing envelope -> 4 quiz runes -> Rainbow Key & Bà Natri gift -> Beam of light return
      if (beat.chapterIndex === 12 && beat.kind !== 'title') {
        if (beat.id.endsWith('-b-0') || beat.id.endsWith('-b-1') || beat.id.endsWith('-b-2')) {
          const pulse = 0.45 + 0.35 * Math.sin(t * 4.2);
          ctx.save();
          ctx.globalAlpha = pulse * boxAlpha;
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.arc(W * 0.45, H * 0.52, 54, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(180, 83, 9, 0.92)';
          ctx.fillRect(W / 2 - 210, 84, 420, 38);
          ctx.strokeStyle = '#FDE047';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 210, 84, 420, 38);
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FEF3C7';
          ctx.textAlign = 'center';
          ctx.fillText('✦ SÁNG HÔM SAU · PHONG THƯ PHÁT SÁNG ✦', W / 2, 108);
          ctx.restore();
        } else if (/-b-[3-6]$/.test(beat.id)) {
          const qTags: Record<string, string> = {
            'chuong-13-b-3': 'MẬT THƯ SỐ 1/4 · BÍ MẬT CHIẾC ẤM',
            'chuong-13-b-4': 'MẬT THƯ SỐ 2/4 · BÍ MẬT GIẤY QUỲ TÍM',
            'chuong-13-b-5': 'MẬT THƯ SỐ 3/4 · ĐỒ VẬT KIM LOẠI',
            'chuong-13-b-6': 'MẬT THƯ SỐ 4/4 · PHA LOÃNG AXIT AN TOÀN',
          };
          const tagLabel = qTags[beat.id] || 'THỬ THÁCH TRI THỨC AXIT';
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 95, 70, 0.94)';
          ctx.fillRect(W / 2 - 305, 84, 610, 40);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 305, 84, 610, 40);
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText(tagLabel, W / 2, 109);
          ctx.restore();
        } else if (beat.id.endsWith('-b-7') || beat.id.endsWith('-b-8')) {
          ctx.save();
          for (let s = 0; s < 10; s++) {
            const ang = (s / 10) * Math.PI * 2 + t * 1.9;
            const sx = W * 0.5 + Math.cos(ang) * 165;
            const sy = 250 + Math.sin(ang) * 75;
            ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 6 + s);
            ctx.fillStyle = s % 2 === 0 ? '#FACC15' : '#38BDF8';
            ctx.font = '700 20px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', sx, sy);
          }
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(180, 83, 9, 0.94)';
          ctx.fillRect(W / 2 - 315, 84, 630, 42);
          ctx.strokeStyle = '#FDE047';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 315, 84, 630, 42);
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FEF3C7';
          ctx.textAlign = 'center';
          const accumulatedKnowledge = Math.min(
            100,
            Math.max(0, 20 - videoKnowledgePenaltyRef.current) + 5
          );
          ctx.fillText(
            `🔑 CHÌA KHÓA CẦU VỒNG · +5 TRI THỨC (${accumulatedKnowledge}%) & +10 ĐỒNG VÀNG ★`,
            W / 2,
            110
          );
          ctx.restore();
        } else {
          // Portal return beam of light shimmer
          ctx.save();
          const grad = ctx.createLinearGradient(W / 2 - 110, 0, W / 2 + 110, 0);
          grad.addColorStop(0, 'rgba(253, 224, 71, 0)');
          grad.addColorStop(0.5, `rgba(253, 224, 71, ${0.22 + 0.1 * Math.sin(t * 4)})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(W / 2 - 110, 68, 220, H - 68);
          for (let p = 0; p < 10; p++) {
            const phase = (t * 0.9 + p * 0.13) % 1;
            const pxBeam = W / 2 + Math.sin(t * 5 + p) * 58;
            const pyBeam = 520 - phase * 360;
            ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.9;
            ctx.fillStyle = p % 2 === 0 ? '#FEF08A' : '#7DD3FC';
            ctx.font = '700 16px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', pxBeam, pyBeam);
          }
          ctx.restore();
        }
      }

      // Chapter 14 Live Animation: Sleeping Zzz with energy bar -> Minh wakes boy up -> thought about eco-trip
      if (beat.chapterIndex === 13 && beat.kind !== 'title') {
        if (beat.id.endsWith('-b-0')) {
          const zTexts = ['Z', 'z', 'z'];
          zTexts.forEach((ch, idx) => {
            const phase = (t * 0.55 + idx * 0.31) % 1;
            const zx = W * 0.57 + idx * 18 + Math.sin(t * 2 + idx) * 6;
            const zy = 295 - phase * 62;
            ctx.save();
            ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.9 * boxAlpha;
            ctx.font = `700 ${20 - idx * 3}px "IBM Plex Mono", monospace`;
            ctx.fillStyle = '#E0F2FE';
            ctx.fillText(ch, zx, zy);
            ctx.restore();
          });
        } else if (beat.id.endsWith('-b-9')) {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fillRect(W / 2 - 235, 84, 470, 38);
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.strokeRect(W / 2 - 235, 84, 470, 38);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#BAE6FD';
          ctx.textAlign = 'center';
          ctx.fillText('📖 Ôn lại Quần thể sinh vật tại Hiệu Sách Kỳ Diệu...', W / 2, 108);
          ctx.restore();
        }
      }

      // Chapter 15 Live Animation: Floating glowing green book "Khu Rừng Muôn Loài" -> System Ting -> Portal
      if (beat.chapterIndex === 14 && beat.kind !== 'title') {
        if (beat.id.endsWith('-b-2') || beat.id.endsWith('-b-3')) {
          const floatY = 178 + Math.sin(t * 3.5) * 4;
          const bookLabel = '✦ KHU RỪNG MUÔN LOÀI ✦';
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 18;
          ctx.font = '700 15px "IBM Plex Mono", monospace';
          const bw = ctx.measureText(bookLabel).width + 32;
          ctx.fillStyle = 'rgba(6, 78, 59, 0.94)';
          ctx.fillRect(365 - bw / 2, floatY, bw, 32);
          ctx.strokeStyle = '#6EE7B7';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(365 - bw / 2, floatY, bw, 32);
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText(bookLabel, 365, floatY + 21);
          ctx.restore();
        } else if (beat.id.endsWith('-b-4') || beat.id.endsWith('-b-5') || beat.id.endsWith('-b-6') || beat.id.endsWith('-b-7') || beat.id.endsWith('-b-8')) {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 78, 59, 0.94)';
          ctx.fillRect(W / 2 - 285, 84, 570, 40);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 285, 84, 570, 40);
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#A7F3D0';
          ctx.textAlign = 'center';
          ctx.fillText('✦ HỆ THỐNG · CHỦ ĐỀ: QUẦN THỂ SINH VẬT ✦', W / 2, 109);
          ctx.restore();
        } else if (beat.id.endsWith('-b-9')) {
          // Green forest portal shimmer
          ctx.save();
          for (let p = 0; p < 12; p++) {
            const phase = (t * 0.9 + p * 0.11) % 1;
            const ang = phase * Math.PI * 3 + p * 0.6;
            const pxPortal = W * 0.63 + Math.cos(ang) * (90 + (1 - phase) * 80);
            const pyPortal = H * 0.45 + Math.sin(ang) * (70 + (1 - phase) * 60);
            ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.9;
            ctx.fillStyle = p % 2 === 0 ? '#6EE7B7' : '#FDE047';
            ctx.font = '700 16px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', pxPortal, pyPortal);
          }
          ctx.restore();
        }
      }

      // Chapter 16 (Cảnh 2): White flash & pixel tiles dissolving into the vast forest + Knowledge Book HUD
      if (beat.chapterIndex === 15 && beat.kind !== 'title') {
        if (beat.id.endsWith('-b-0') && localElapsed < 1.1) {
          const flashAlpha = Math.max(0, 1 - localElapsed / 0.85);
          ctx.save();
          ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha})`;
          ctx.fillRect(0, 0, W, H);
          const pProgress = Math.min(1, localElapsed / 1.0);
          for (let pxTile = 0; pxTile < 24; pxTile++) {
            const tx = ((pxTile * 173) % (W - 60)) + 20;
            const ty = ((pxTile * 97) % (H - 180)) + 40;
            ctx.globalAlpha = (1 - pProgress) * 0.75;
            ctx.fillStyle = pxTile % 2 === 0 ? '#86EFAC' : '#FFFFFF';
            ctx.fillRect(tx, ty, 24, 24);
          }
          ctx.restore();
        }
        if (beat.id.endsWith('-b-1') || beat.id.endsWith('-b-2')) {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 78, 59, 0.94)';
          ctx.fillRect(W / 2 - 275, 84, 550, 38);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 275, 84, 550, 38);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ECFDF5';
          ctx.textAlign = 'center';
          ctx.fillText('📖 ĐÃ NHẬN SÁCH KIẾN THỨC: QUẦN THỂ SINH VẬT', W / 2, 108);
          ctx.restore();
        } else if (/-b-[3-6]$/.test(beat.id)) {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 78, 59, 0.94)';
          ctx.fillRect(W / 2 - 295, 84, 590, 38);
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 295, 84, 590, 38);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FEF3C7';
          ctx.textAlign = 'center';
          ctx.fillText('🐾 MÈO DẪN ĐƯỜNG · NHIỆM VỤ GIẢI CỨU KHU RỪNG', W / 2, 108);
          ctx.restore();
        }
      }

      // Equipped Forest World Outfit HUD Badge across Chương 2 Cảnh 2..7
      if (
        beat.chapterIndex >= 15 &&
        beat.chapterIndex <= 20 &&
        beat.kind !== 'title' &&
        beat.kind !== 'outro' &&
        ch2OutfitRef.current
      ) {
        const outfitLabel =
          ch2OutfitRef.current === 'ranger'
            ? 'TRANG PHỤC: ÁO CHOÀNG RỪNG'
            : ch2OutfitRef.current === 'knight'
            ? 'TRANG PHỤC: GIÁP HIỆP SĨ'
            : 'TRANG PHỤC: ĐỒNG PHỤC';
        ctx.save();
        ctx.globalAlpha = boxAlpha;
        ctx.font = '700 12px "IBM Plex Mono", monospace';
        const bw = ctx.measureText(outfitLabel).width + 26;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(28, 84, bw, 32);
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 84, bw, 32);
        ctx.fillStyle = '#FDE68A';
        ctx.textAlign = 'left';
        ctx.fillText(outfitLabel, 41, 105);
        ctx.restore();
      }

      // Chapter 18 (Cảnh 4): Centaur spellbook glow + +5 Wisdom badge
      if (beat.chapterIndex === 17 && beat.kind !== 'title') {
        if (/^chuong-18-b-(7|8|9|10|11)$/.test(beat.id)) {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(180, 83, 9, 0.94)';
          ctx.fillRect(W / 2 - 295, 84, 590, 40);
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 295, 84, 590, 40);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FEF3C7';
          ctx.textAlign = 'center';
          ctx.fillText('🔥⚡ SÁCH PHÉP THUẬT: LỬA VÀ SÉT · +5 ĐIỂM TRÍ TUỆ (30%)', W / 2, 109);
          ctx.restore();
        }
      }

      // Chapter 19 (Cảnh 5): Animated Fireballs & Lightning Bolts blasting swamp monsters!
      if (beat.chapterIndex === 18 && beat.kind !== 'title') {
        if (beat.id.endsWith('-b-2') || beat.id.endsWith('-b-3')) {
          ctx.save();
          // Glowing lightning bolt arcs across the swamp
          for (let b = 0; b < 3; b++) {
            const pulse = 0.5 + 0.5 * Math.sin(t * 14 + b * 2.1);
            ctx.globalAlpha = 0.65 * pulse;
            ctx.strokeStyle = b % 2 === 0 ? '#38BDF8' : '#FDE047';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(410, 410);
            ctx.lineTo(540 + b * 60, 355 + Math.sin(t * 20 + b) * 18);
            ctx.lineTo(680 + b * 95, 420 - b * 25);
            ctx.lineTo(840 + b * 110, 385 + b * 20);
            ctx.stroke();
          }
          // Animated fire sparks
          for (let f = 0; f < 10; f++) {
            const phase = (t * 1.8 + f * 0.17) % 1;
            const fx = 400 + phase * 580;
            const fy = 400 + Math.sin(phase * Math.PI * 3 + f) * 42;
            ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.9;
            ctx.fillStyle = f % 2 === 0 ? '#FB923C' : '#FACC15';
            ctx.fillRect(fx - 5, fy - 5, 10, 10);
          }
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(124, 45, 18, 0.94)';
          ctx.fillRect(W / 2 - 255, 84, 510, 38);
          ctx.strokeStyle = '#FB923C';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 255, 84, 510, 38);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFEDD5';
          ctx.textAlign = 'center';
          ctx.fillText('🔥⚡ SÁCH PHÉP THUẬT BÙNG NỔ · HẠ QUÁI VẬT ĐẦM LẦY!', W / 2, 108);
          ctx.restore();
        } else if (beat.id.endsWith('-b-4') || beat.id.endsWith('-b-5')) {
          ctx.save();
          ctx.globalAlpha = (0.38 + 0.18 * Math.sin(t * 3.5)) * boxAlpha;
          const aura = ctx.createRadialGradient(W * 0.68, H * 0.44, 14, W * 0.68, H * 0.44, 150);
          aura.addColorStop(0, 'rgba(236, 253, 245, 0.95)');
          aura.addColorStop(0.5, 'rgba(52, 211, 153, 0.45)');
          aura.addColorStop(1, 'rgba(52, 211, 153, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(W * 0.68, H * 0.44, 150, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Chapter 20 (Cảnh 6): Thần Rừng portal shimmer & 100% Max Wisdom badge
      if (beat.chapterIndex === 19 && beat.kind !== 'title') {
        if (/^chuong-20-b-[567]$/.test(beat.id)) {
          ctx.save();
          for (let s = 0; s < 12; s++) {
            const ang = (s / 12) * Math.PI * 2 + t * 1.4;
            const pxRing = W * 0.62 + Math.cos(ang) * 145;
            const pyRing = H * 0.42 + Math.sin(ang) * 95;
            ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 5 + s);
            ctx.fillStyle = s % 2 === 0 ? '#FEF08A' : '#6EE7B7';
            ctx.font = '700 18px "IBM Plex Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('✦', pxRing, pyRing);
          }
          ctx.globalAlpha = boxAlpha;
          ctx.fillStyle = 'rgba(6, 95, 70, 0.94)';
          ctx.fillRect(W / 2 - 315, 84, 630, 40);
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(W / 2 - 315, 84, 630, 40);
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FEF3C7';
          ctx.textAlign = 'center';
          ctx.fillText('✦ +20 ĐIỂM TRÍ TUỆ (100% TỐI ĐA) · CÁNH CỔNG ÁNH SÁNG ĐÃ MỞ! ✦', W / 2, 109);
          ctx.restore();
        }
      }

      // Chapter 21 (Cảnh 7): White transition back into sunlit classroom + Sinh học 8 completion
      if (beat.chapterIndex === 20 && beat.kind !== 'title' && beat.kind !== 'outro') {
        if (beat.id.endsWith('-b-0') && localElapsed < 1.0) {
          const whiteFade = Math.max(0, 1 - localElapsed / 0.85);
          ctx.save();
          ctx.fillStyle = `rgba(255, 255, 255, ${whiteFade})`;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = boxAlpha;
        ctx.fillStyle = 'rgba(6, 78, 59, 0.92)';
        ctx.fillRect(W / 2 - 275, 84, 550, 38);
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(W / 2 - 275, 84, 550, 38);
        ctx.font = '700 13px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#ECFDF5';
        ctx.textAlign = 'center';
        ctx.fillText('✦ THANH TRÍ TUỆ ĐẠT 100% · QUYỂN SINH HỌC 8 ✦', W / 2, 108);
        ctx.restore();
      }

      // Intro Cover / Chapter Title / Outro Card
      if (beat.kind === 'intro') {
        const isPausedIntroCover = !isPlayingRef.current && !isExportingRef.current;
        const effectiveAlpha = isPausedIntroCover ? 1 : boxAlpha;
        const slideUp = isPausedIntroCover ? 0 : (1 - fadeIn) * 14;

        ctx.save();
        ctx.globalAlpha = effectiveAlpha;
        ctx.textAlign = 'left';

        ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#6EE7B7';
        ctx.fillText('Cuộc phiêu lưu tri thức 2D Pixel · Chương mở đầu', 72, 202 + slideUp);

        ctx.font = '700 54px "Fraunces", Georgia, serif';
        ctx.fillStyle = '#FCD34D';
        ctx.fillText('Trang Sách Kỳ Diệu', 72, 264 + slideUp);

        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText('Chương mở đầu: Khi tri thức thức tỉnh', 72, 312 + slideUp);
        ctx.restore();
      } else if (beat.kind === 'title' || beat.kind === 'outro') {
        ctx.save();
        ctx.globalAlpha = boxAlpha;
        ctx.textAlign = 'center';

        const slideUp = (1 - fadeIn) * 14;

        ctx.font = '700 46px "Fraunces", Georgia, serif';
        ctx.fillStyle = '#FACC15';
        ctx.fillText(beat.chapterTitle, W / 2, H / 2 - 14 + slideUp);

        ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        drawSmoothFlowingText(
          ctx,
          beat.text,
          W / 2,
          H / 2 + 40,
          860,
          34,
          localElapsed,
          beat.durationSec,
          'center'
        );
        ctx.restore();
      } else if (beat.kind !== 'quest' && !(beat.chapterIndex === 9 && /-b-[0-4]$/.test(beat.id))) {
        // Bottom 16-bit Pixel RPG Dialogue Box (hidden during Chapter 10 Mật Thư cards so the large letter is clean and unobstructed)
        ctx.save();
        ctx.globalAlpha = boxAlpha;

        const boxW = W - 96;
        const boxH = 166;
        const bx = 48;
        const by = H - boxH - 30;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeStyle = beat.kind === 'score' ? '#EF4444' : '#38BDF8';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx, by, boxW, boxH);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 5, by + 5, boxW - 10, boxH - 10);

        const isDirectDialogue =
          beat.kind === 'dialogue' && beat.text.includes('"');
        const isBoySpeaking =
          isDirectDialogue && isProtagonistSpeaker(beat.speaker, playerNameRef.current);
        const isMomSpeaking = isDirectDialogue && beat.speaker === 'Mẹ';
        const isMinhSpeaking = isDirectDialogue && beat.speaker === 'Minh';
        const isCatSpeaking = isDirectDialogue && beat.speaker === 'Mèo Dẫn Đường';
        const isNatriSpeaking = isDirectDialogue && beat.speaker === 'Bà Natri';
        const isMiceSpeaking = isDirectDialogue && beat.speaker === 'Bác Mice';
        const isGirlSpeaking = isDirectDialogue && beat.speaker === 'Cô gái trẻ';
        const boySprite = boySpriteRef.current;
        const catSprite = catSpriteRef.current;
        const miceSprite = miceSpriteRef.current;
        const girlSprite = girlSpriteRef.current;
        const minhSprite = minhSpriteRef.current;
        const natriBackdrop = imagesRef.current[PIXEL_BACKDROPS.natriCafe];
        const hasMomPortrait =
          isMomSpeaking &&
          momImgRef.current &&
          momImgRef.current.complete &&
          momImgRef.current.naturalWidth > 0;
        const hasMinhPortrait = isMinhSpeaking && minhSprite && minhSprite.width > 0;
        const hasBoyPortrait = isBoySpeaking && boySprite && boySprite.width > 0;
        const hasCatPortrait = isCatSpeaking && catSprite && catSprite.width > 0;
        const hasNatriPortrait =
          isNatriSpeaking &&
          natriBackdrop &&
          natriBackdrop.complete &&
          natriBackdrop.naturalWidth > 0;
        const hasMicePortrait = isMiceSpeaking && miceSprite && miceSprite.width > 0;
        const hasGirlPortrait = isGirlSpeaking && girlSprite && girlSprite.width > 0;

        let textLeftOffset = 34;
        const pSize = 132;
        const pxPortrait = bx + 20;
        const pyPortrait = by + 17;
        if (hasMomPortrait && momImgRef.current) {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          const mImg = momImgRef.current;
          ctx.drawImage(
            mImg,
            0,
            mImg.naturalHeight * 0.04,
            mImg.naturalWidth,
            mImg.naturalHeight * 0.52,
            pxPortrait + 2,
            pyPortrait + 2,
            pSize - 4,
            pSize - 4
          );
          textLeftOffset = 172;
        } else if (hasNatriPortrait && natriBackdrop) {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#10B981';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          ctx.drawImage(
            natriBackdrop,
            natriBackdrop.naturalWidth * 0.205,
            natriBackdrop.naturalHeight * 0.285,
            natriBackdrop.naturalWidth * 0.11,
            natriBackdrop.naturalHeight * 0.215,
            pxPortrait + 2,
            pyPortrait + 2,
            pSize - 4,
            pSize - 4
          );
          textLeftOffset = 172;
        } else if (hasMicePortrait && miceSprite) {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          const srcH = Math.floor(miceSprite.height * 0.48);
          const srcW = miceSprite.width;
          const aspect = srcW / srcH;
          const drawH = pSize - 8;
          const drawW = Math.min(pSize - 8, drawH * aspect);
          const bob = Math.sin(t * 5) * 1.5;
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            miceSprite,
            0,
            0,
            srcW,
            srcH,
            pxPortrait + (pSize - drawW) / 2,
            pyPortrait + 4 + bob,
            drawW,
            drawH
          );
          ctx.restore();
          textLeftOffset = 172;
        } else if (hasGirlPortrait && girlSprite) {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#EC4899';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          const srcH = Math.floor(girlSprite.height * 0.52);
          const srcW = girlSprite.width;
          const aspect = srcW / srcH;
          const drawH = pSize - 8;
          const drawW = Math.min(pSize - 8, drawH * aspect);
          const bob = Math.sin(t * 5) * 1.5;
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            girlSprite,
            0,
            0,
            srcW,
            srcH,
            pxPortrait + (pSize - drawW) / 2,
            pyPortrait + 4 + bob,
            drawW,
            drawH
          );
          ctx.restore();
          textLeftOffset = 172;
        } else if (hasMinhPortrait && minhSprite) {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#0D9488';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          const srcH = Math.floor(minhSprite.height * 0.55);
          const srcW = minhSprite.width;
          const aspect = srcW / srcH;
          const drawH = pSize - 8;
          const drawW = Math.min(pSize - 8, drawH * aspect);
          const bob = Math.sin(t * 5) * 1.5;
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            minhSprite,
            0,
            0,
            srcW,
            srcH,
            pxPortrait + (pSize - drawW) / 2,
            pyPortrait + 4 + bob,
            drawW,
            drawH
          );
          ctx.restore();
          textLeftOffset = 172;
        } else if (hasCatPortrait && catSprite) {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          // Crop to the guide cat's friendly face, round glasses, and blue scarf
          const srcH = Math.floor(catSprite.height * 0.65);
          const srcW = catSprite.width;
          const aspect = srcW / srcH;
          const drawH = pSize - 8;
          const drawW = Math.min(pSize - 8, drawH * aspect);
          const bob = Math.sin(t * 5.5) * 1.5;
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            catSprite,
            0,
            0,
            srcW,
            srcH,
            pxPortrait + (pSize - drawW) / 2,
            pyPortrait + 4 + bob,
            drawW,
            drawH
          );
          ctx.restore();
          textLeftOffset = 172;
        } else if (hasBoyPortrait && boySprite) {
          const dressedImg =
            beat.chapterIndex >= 15 &&
            beat.chapterIndex <= 20 &&
            (ch2OutfitRef.current === 'ranger' || ch2OutfitRef.current === 'knight')
              ? imagesRef.current[
                  ch2OutfitRef.current === 'ranger'
                    ? PIXEL_BACKDROPS.ch2OutfitRanger
                    : PIXEL_BACKDROPS.ch2OutfitKnight
                ]
              : null;
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(pxPortrait, pyPortrait, pSize, pSize);
          ctx.strokeStyle =
            ch2OutfitRef.current === 'ranger' && beat.chapterIndex >= 15
              ? '#34D399'
              : ch2OutfitRef.current === 'knight' && beat.chapterIndex >= 15
              ? '#FACC15'
              : beat.chapterIndex === 5
              ? '#10B981'
              : '#38BDF8';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(pxPortrait, pyPortrait, pSize, pSize);

          if (dressedImg && dressedImg.complete && dressedImg.naturalWidth > 0) {
            ctx.save();
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(
              dressedImg,
              dressedImg.naturalWidth * 0.25,
              dressedImg.naturalHeight * 0.12,
              dressedImg.naturalWidth * 0.5,
              dressedImg.naturalHeight * 0.5,
              pxPortrait + 2,
              pyPortrait + 2,
              pSize - 4,
              pSize - 4
            );
            ctx.restore();
          } else {
            // Crop tightly to the boy's face & red-scarf collar so his expression is crisp and clear
            const srcH = Math.floor(boySprite.height * 0.54);
            const srcW = boySprite.width;
            const aspect = srcW / srcH;
            const drawH = pSize - 8;
            const drawW = Math.min(pSize - 8, drawH * aspect);
            const bob = Math.sin(t * 5) * 1.5;
            ctx.save();
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(
              boySprite,
              0,
              0,
              srcW,
              srcH,
              pxPortrait + (pSize - drawW) / 2,
              pyPortrait + 4 + bob,
              drawW,
              drawH
            );
            ctx.restore();
          }
          textLeftOffset = 172;
        }

        if (beat.kind === 'score') {
          ctx.fillStyle = '#DC2626';
          ctx.fillRect(bx + textLeftOffset, by - 20, 150, 36);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.strokeRect(bx + textLeftOffset, by - 20, 150, 36);
          ctx.font = '700 18px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText('4 / 10 ĐIỂM', bx + textLeftOffset + 75, by + 4);
        }

        if (beat.speaker) {
          ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
          const tagW = ctx.measureText(beat.speaker).width + 32;
          ctx.fillStyle =
            beat.speaker === 'Hệ thống'
              ? '#10B981'
              : isProtagonistSpeaker(beat.speaker, playerNameRef.current)
              ? '#0284C7'
              : beat.speaker === 'Minh'
              ? '#0D9488'
              : beat.speaker === 'Mèo Dẫn Đường'
              ? '#D97706'
              : beat.speaker === 'Bà Natri'
              ? '#059669'
              : beat.speaker === 'Bác Mice'
              ? '#B45309'
              : beat.speaker === 'Cô gái trẻ' || beat.speaker === 'Vị khách'
              ? '#DB2777'
              : beat.speaker === 'Mẹ'
              ? '#F59E0B'
              : '#475569';
          ctx.fillRect(bx + textLeftOffset, by - 18, tagW, 32);
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'left';
          ctx.fillText(beat.speaker, bx + textLeftOffset + 16, by + 3);
        }

        ctx.textAlign = 'left';
        if (beat.kind === 'sound') {
          ctx.font = '700 28px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#FACC15';
          drawSmoothFlowingText(
            ctx,
            beat.text,
            bx + textLeftOffset,
            by + 84,
            boxW - textLeftOffset - 36,
            34,
            localElapsed,
            beat.durationSec,
            'left'
          );
        } else {
          ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = '#F8FAFC';
          const maxLineW = boxW - textLeftOffset - 36;
          const lines = wrapTextLines(ctx, beat.text, maxLineW);
          const startY = lines.length >= 3 ? by + 48 : by + 64;
          drawSmoothFlowingText(
            ctx,
            beat.text,
            bx + textLeftOffset,
            startY,
            maxLineW,
            34,
            localElapsed,
            beat.durationSec,
            'left'
          );
        }

        ctx.restore();
      }

      // Bottom Video Progress Pixel Strip
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(48, H - 16, W - 96, 6);
      ctx.fillStyle = '#10B981';
      ctx.fillRect(48, H - 16, ((W - 96) * t) / totalDuration, 6);
    },
    [getBeatAtTime, totalDuration]
  );

  useEffect(() => {
    if (!imagesReady) return;
    drawFrame(currentTimeRef.current);
  }, [imagesReady, drawFrame]);

  useEffect(() => {
    if (!isPlaying || isExporting) return;
    let frameId = 0;
    let lastNow = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastNow) / 1000;
      lastNow = now;
      const nextTime = currentTimeRef.current + dt;

      if (nextTime >= totalDuration) {
        currentTimeRef.current = totalDuration;
        setCurrentTime(totalDuration);
        drawFrame(totalDuration);
        persistCurrentVideoProgress(totalDuration);
        setIsPlaying(false);
        return;
      }

      currentTimeRef.current = nextTime;
      setCurrentTime(nextTime);
      drawFrame(nextTime);

      if (Math.abs(nextTime - lastPersistStampRef.current) >= 0.5) {
        persistCurrentVideoProgress(nextTime);
      }

      const beat = getBeatAtTime(nextTime);
      if (lastBeatIdRef.current !== beat.id) {
        // Intro Interaction 1 (Cảnh 1): Alarm rings — let player silence alarm & put on red scarf
        if (beat.id === 'chuong-1-b-1' && !introMorningReadyRef.current) {
          const settled = Math.min(beat.startSec + 0.55, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          playBeatCue(beat);
          setIsPlaying(false);
          return;
        }

        // Intro Interaction 2 (Cảnh 2): Minh asks boy's score — let player pick boy's reply
        if (beat.id === 'chuong-2-b-5' && !introMinhChoiceRef.current) {
          isPlayingRef.current = false;
          currentTimeRef.current = beat.startSec;
          setCurrentTime(beat.startSec);
          drawFrame(beat.startSec);
          persistCurrentVideoProgress(beat.startSec);
          setIsPlaying(false);
          return;
        }

        // Intro Interaction 3 (Cảnh 3): Mom comforts boy in kitchen — pick boy's promise to Mom
        if (beat.id === 'chuong-3-b-6' && !introMomChoiceRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Intro Interaction 4 (Cảnh 4): Night study desk — try dragging knowledge into boy's head (fails -> wish!)
        if (beat.id === 'chuong-4-b-1' && !introCh4DragDoneRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Intro Interaction 5 (Cảnh 5): Classroom knowledge bars — decode what the % numbers mean
        if (beat.id === 'chuong-5-b-5' && !introEnergyDecodedRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Pause at System Awakening greeting (chuong-6-b-2) so player can enter their own name first
        if (
          beat.id === 'chuong-6-b-2' &&
          !playerNameRef.current?.trim() &&
          !nameGateDismissedRef.current
        ) {
          isPlayingRef.current = false;
          currentTimeRef.current = beat.startSec;
          setCurrentTime(beat.startSec);
          drawFrame(beat.startSec);
          persistCurrentVideoProgress(beat.startSec);
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
          }
          setIsPlaying(false);
          return;
        }

        // Intro Interaction 3 (Cảnh 7): Glowing Ancient Book "Vương Quốc Axit" — touch to trigger portal!
        if (beat.id === 'chuong-7-b-2' && !introBookTouchedRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Pause at Chapter 10 Storage Vault mailboxes (chuong-10-b-0..4) until the player clicks a mailbox directly!
        const vaultMatch = beat.chapterIndex === 9 ? beat.id.match(/^chuong-10-b-([0-4])$/) : null;
        if (vaultMatch) {
          const vIdx = Number(vaultMatch[1]);
          if (!vaultOpenedLettersRef.current[vIdx]) {
            const waitOffset = vIdx === 0 ? 0.9 : 0.25;
            const settled = Math.min(
              beat.startSec + waitOffset,
              beat.startSec + beat.durationSec * 0.45
            );
            isPlayingRef.current = false;
            currentTimeRef.current = settled;
            setCurrentTime(settled);
            drawFrame(settled);
            persistCurrentVideoProgress(settled);
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
            setIsPlaying(false);
            return;
          }
        }

        // Ensure all 5 mailboxes in Chapter 10 are opened before continuing to chuong-10-b-5
        if (beat.id === 'chuong-10-b-5') {
          const firstUnopened = vaultOpenedLettersRef.current.findIndex((opened) => !opened);
          if (firstUnopened !== -1) {
            const missingBeat = beats.find((b) => b.id === `chuong-10-b-${firstUnopened}`);
            if (missingBeat) {
              const waitOffset = firstUnopened === 0 ? 0.9 : 0.25;
              const settled = Math.min(
                missingBeat.startSec + waitOffset,
                missingBeat.startSec + missingBeat.durationSec * 0.45
              );
              isPlayingRef.current = false;
              currentTimeRef.current = settled;
              setCurrentTime(settled);
              lastBeatIdRef.current = missingBeat.id;
              drawFrame(settled);
              persistCurrentVideoProgress(settled);
              if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
              setIsPlaying(false);
              return;
            }
          }
        }

        lastBeatIdRef.current = beat.id;
        playBeatCue(beat);
        speakBeat(beat);
        if (beat.kind === 'outro') {
          triggerAppScreenShake('celebrate');
        }

        // Pause at Chapter 10 bar-counter item selection so the user chooses directly over full bar backdrop
        if (beat.chapterIndex === 9 && beat.id.endsWith('-b-6') && !barChoiceDismissedRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Pause at Chapter 11 bar-counter stomach-remedy selection so the user chooses directly over full bar backdrop
        if (beat.chapterIndex === 10 && beat.id.endsWith('-b-4') && !barStomachDismissedRef.current) {
          const settled = Math.min(beat.startSec + 0.65, beat.startSec + beat.durationSec * 0.5);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        const match = beat.id.match(/^chuong-13-b-([3-6])$/);
        if (match) {
          const qIdx = Number(match[1]) - 3;
          if (!videoQuizSolvedRef.current[qIdx] && !videoQuizDismissedRef.current[qIdx]) {
            isPlayingRef.current = false;
            setVideoQuizWrongIdx(null);
            drawFrame(nextTime);
            persistCurrentVideoProgress(nextTime);
            setIsPlaying(false);
            return;
          }
        }

        // Pause at Chapter 2 Cảnh 2 (chuong-16-b-6) so Mèo Dẫn Đường lets player choose Forest Outfit!
        if (beat.id === 'chuong-16-b-6' && !ch2OutfitRef.current) {
          const settled = Math.min(beat.startSec + 0.55, beat.startSec + beat.durationSec * 0.45);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Pause at Chapter 2 Forest Quizzes (Câu 1..7) until the player answers!
        const ch2QIdx = FOREST_POPULATION_QUESTIONS.findIndex((q) => q.beatId === beat.id);
        if (ch2QIdx !== -1 && !ch2QuizSolvedRef.current[ch2QIdx]) {
          const settled = Math.min(beat.startSec + 0.55, beat.startSec + beat.durationSec * 0.45);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          setCh2QuizWrongIdx(null);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }

        // Pause at Chapter 2 Cảnh 5 (Đầm lầy quái vật) so the player triggers Fire & Lightning spellbook!
        if (beat.id === 'chuong-19-b-2' && !ch2SwampClearedRef.current) {
          const settled = Math.min(beat.startSec + 0.45, beat.startSec + beat.durationSec * 0.4);
          isPlayingRef.current = false;
          currentTimeRef.current = settled;
          setCurrentTime(settled);
          drawFrame(settled);
          persistCurrentVideoProgress(settled);
          setIsPlaying(false);
          return;
        }
      }

      frameId = window.requestAnimationFrame(loop);
    };

    frameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frameId);
  }, [
    isPlaying,
    isExporting,
    totalDuration,
    drawFrame,
    getBeatAtTime,
    playBeatCue,
    speakBeat,
    persistCurrentVideoProgress,
  ]);

  const isBeatWaitingInteraction = useCallback((beat: VideoBeat): boolean => {
    if (beat.id === 'chuong-1-b-1' && !introMorningReadyRef.current) {
      return true;
    }
    if (beat.id === 'chuong-2-b-5' && !introMinhChoiceRef.current) {
      return true;
    }
    if (beat.id === 'chuong-3-b-6' && !introMomChoiceRef.current) {
      return true;
    }
    if (beat.id === 'chuong-4-b-1' && !introCh4DragDoneRef.current) {
      return true;
    }
    if (beat.id === 'chuong-5-b-5' && !introEnergyDecodedRef.current) {
      return true;
    }
    if (
      beat.id === 'chuong-6-b-2' &&
      !playerNameRef.current?.trim() &&
      !nameGateDismissedRef.current
    ) {
      return true;
    }
    if (beat.id === 'chuong-7-b-2' && !introBookTouchedRef.current) {
      return true;
    }
    const vaultMatch = beat.chapterIndex === 9 ? beat.id.match(/^chuong-10-b-([0-4])$/) : null;
    if (vaultMatch && !vaultOpenedLettersRef.current[Number(vaultMatch[1])]) {
      return true;
    }
    if (beat.chapterIndex === 9 && beat.id.endsWith('-b-6') && !barChoiceDismissedRef.current) {
      return true;
    }
    if (beat.chapterIndex === 10 && beat.id.endsWith('-b-4') && !barStomachDismissedRef.current) {
      return true;
    }
    const quizMatch = beat.id.match(/^chuong-13-b-([3-6])$/);
    if (quizMatch) {
      const qIdx = Number(quizMatch[1]) - 3;
      if (!videoQuizSolvedRef.current[qIdx] && !videoQuizDismissedRef.current[qIdx]) {
        return true;
      }
    }
    if (beat.id === 'chuong-16-b-6' && !ch2OutfitRef.current) {
      return true;
    }
    const ch2QIdx = FOREST_POPULATION_QUESTIONS.findIndex((q) => q.beatId === beat.id);
    if (ch2QIdx !== -1 && !ch2QuizSolvedRef.current[ch2QIdx]) {
      return true;
    }
    if (beat.id === 'chuong-19-b-2' && !ch2SwampClearedRef.current) {
      return true;
    }
    return false;
  }, []);

  const resetLocalVideoState = useCallback(() => {
    const emptyVault = [false, false, false, false, false];
    const emptyQuiz = [false, false, false, false];
    const emptyCh2Quiz = [false, false, false, false, false, false, false];
    currentTimeRef.current = 0;
    lastBeatIdRef.current = null;
    lastPersistStampRef.current = 0;

    vaultOpenedLettersRef.current = emptyVault;
    barChoicePickedRef.current = null;
    barChoiceSolvedRef.current = false;
    barChoiceDismissedRef.current = false;
    barStomachPickedRef.current = null;
    barStomachSolvedRef.current = false;
    barStomachDismissedRef.current = false;
    videoQuizSolvedRef.current = emptyQuiz;
    videoQuizDismissedRef.current = {};
    videoKnowledgePenaltyRef.current = 0;
    nameGateDismissedRef.current = false;
    introMorningReadyRef.current = false;
    introMinhChoiceRef.current = null;
    introMomChoiceRef.current = null;
    introCh4DragDoneRef.current = false;
    introEnergyDecodedRef.current = false;
    introBookTouchedRef.current = false;
    ch2BookClaimedRef.current = false;
    ch2QuizSolvedRef.current = emptyCh2Quiz;
    ch2SwampClearedRef.current = false;
    ch2OutfitRef.current = null;
    ch2PurchasedOutfitsRef.current = ['uniform'];

    setCurrentTime(0);
    setVaultOpenedLetters(emptyVault);
    setBarChoicePicked(null);
    setBarChoiceSolved(false);
    setBarChoiceDismissed(false);
    setBarStomachPicked(null);
    setBarStomachSolved(false);
    setBarStomachDismissed(false);
    setVideoQuizSolved(emptyQuiz);
    setVideoQuizDismissed({});
    setVideoQuizWrongIdx(null);
    setVideoQuizWrongTick(0);
    setVideoKnowledgePenalty(0);
    setNameGateDismissed(false);
    setForceNamePrompt(false);
    setIntroMorningReady(false);
    setIntroMinhChoice(null);
    setIntroMomChoice(null);
    setIntroCh4DragDone(false);
    setIntroEnergyDecoded(false);
    setVideoEnergyWrong(false);
    setIntroBookTouched(false);
    setCh2BookClaimed(false);
    setCh2QuizSolved(emptyCh2Quiz);
    setCh2QuizWrongIdx(null);
    setCh2SwampCleared(false);
    setCh2Outfit(null);
    setCh2PurchasedOutfits(['uniform']);
    setCh2ShopWarning(null);
    setReviewLetterModal(null);
    setVideoBackpackOpen(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const handleContinueFromSaved = useCallback(() => {
    if (isExportingRef.current) return;
    setShowStartOverlay(false);

    if (currentTimeRef.current >= totalDuration - 0.15) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
      lastBeatIdRef.current = null;
      drawFrame(0);
      setIsPlaying(true);
      return;
    }

    const currentBeat = getBeatAtTime(currentTimeRef.current);
    if (isBeatWaitingInteraction(currentBeat)) {
      lastBeatIdRef.current = currentBeat.id;
      setIsPlaying(false);
      drawFrame(currentTimeRef.current);
      return;
    }

    lastBeatIdRef.current = currentTimeRef.current > 0 ? currentBeat.id : null;
    setIsPlaying(true);
  }, [totalDuration, getBeatAtTime, isBeatWaitingInteraction, drawFrame]);

  const handleRestartFromStart = useCallback(
    (startImmediately = true) => {
      if (isExportingRef.current) return;
      resetLocalVideoState();
      onRestartAll?.();
      drawFrame(0);
      setShowStartOverlay(!startImmediately);
      setIsPlaying(startImmediately);
      if (startImmediately) {
        playMailboxClickSound();
      }
    },
    [resetLocalVideoState, onRestartAll, drawFrame]
  );

  const prevResetSignalRef = useRef(resetSignal);
  useEffect(() => {
    if (resetSignal > prevResetSignalRef.current) {
      prevResetSignalRef.current = resetSignal;
      resetLocalVideoState();
      setIsPlaying(false);
      setShowStartOverlay(true);
      drawFrame(0);
    }
  }, [resetSignal, resetLocalVideoState, drawFrame]);

  const prevResumeSignalRef = useRef(resumeSignal);
  useEffect(() => {
    if (resumeSignal > prevResumeSignalRef.current) {
      prevResumeSignalRef.current = resumeSignal;
      handleContinueFromSaved();
    }
  }, [resumeSignal, handleContinueFromSaved]);

  const handleTogglePlay = () => {
    if (isExporting) return;
    if (showStartOverlay) {
      handleContinueFromSaved();
      return;
    }
    if (currentTimeRef.current >= totalDuration - 0.1) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
      lastBeatIdRef.current = null;
    }
    const next = !isPlaying;
    setIsPlaying(next);
    if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleSeek = (t: number) => {
    if (isExporting) return;
    setShowStartOverlay(false);
    currentTimeRef.current = t;
    setCurrentTime(t);
    lastBeatIdRef.current = null;
    drawFrame(t);
    persistCurrentVideoProgress(t);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleJumpChapter = (chapterIndex: number) => {
    const firstBeat = beats.find((b) => b.chapterIndex === chapterIndex && b.kind !== 'intro');
    if (firstBeat) {
      handleSeek(firstBeat.startSec);
    }
  };

  const handleAdvanceNextBeat = useCallback(() => {
    if (isExportingRef.current) return;
    if (showStartOverlay) {
      handleContinueFromSaved();
      return;
    }
    const curBeat = getBeatAtTime(currentTimeRef.current);
    if (isBeatWaitingInteraction(curBeat)) {
      return;
    }
    const curIdx = beats.findIndex((b) => b.id === curBeat.id);
    const nextBeat = curIdx >= 0 ? beats[curIdx + 1] : undefined;
    if (!nextBeat) {
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    playMailboxClickSound();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setShowStartOverlay(false);
    lastBeatIdRef.current = null;
    currentTimeRef.current = nextBeat.startSec;
    setCurrentTime(nextBeat.startSec);
    drawFrame(nextBeat.startSec);
    persistCurrentVideoProgress(nextBeat.startSec);
    isPlayingRef.current = true;
    setIsPlaying(true);
  }, [
    beats,
    drawFrame,
    getBeatAtTime,
    handleContinueFromSaved,
    isBeatWaitingInteraction,
    persistCurrentVideoProgress,
    showStartOverlay,
  ]);

  const handleOpenIntroInteraction = (sceneNum: 1 | 2 | 3 | 4 | 5 | 6 | 7) => {
    if (isExporting) return;
    const beatIdMap: Record<1 | 2 | 3 | 4 | 5 | 6 | 7, string> = {
      1: 'chuong-1-b-1',
      2: 'chuong-2-b-5',
      3: 'chuong-3-b-6',
      4: 'chuong-4-b-1',
      5: 'chuong-5-b-5',
      6: 'chuong-6-b-2',
      7: 'chuong-7-b-2',
    };
    const targetBeat = beats.find((b) => b.id === beatIdMap[sceneNum]);
    if (!targetBeat) return;

    if (sceneNum === 1) {
      introMorningReadyRef.current = false;
      setIntroMorningReady(false);
    } else if (sceneNum === 2) {
      introMinhChoiceRef.current = null;
      setIntroMinhChoice(null);
    } else if (sceneNum === 3) {
      introMomChoiceRef.current = null;
      setIntroMomChoice(null);
    } else if (sceneNum === 4) {
      introCh4DragDoneRef.current = false;
      setIntroCh4DragDone(false);
    } else if (sceneNum === 5) {
      introEnergyDecodedRef.current = false;
      setIntroEnergyDecoded(false);
      setVideoEnergyWrong(false);
    } else if (sceneNum === 6) {
      nameGateDismissedRef.current = false;
      setNameGateDismissed(false);
      setForceNamePrompt(true);
    } else if (sceneNum === 7) {
      introBookTouchedRef.current = false;
      setIntroBookTouched(false);
    }

    const settled =
      sceneNum === 2 || sceneNum === 6
        ? targetBeat.startSec
        : Math.min(targetBeat.startSec + 0.65, targetBeat.startSec + targetBeat.durationSec * 0.5);

    isPlayingRef.current = false;
    setIsPlaying(false);
    setShowStartOverlay(false);
    currentTimeRef.current = settled;
    setCurrentTime(settled);
    lastBeatIdRef.current = targetBeat.id;
    drawFrame(settled);
    persistCurrentVideoProgress(settled);
    playMailboxClickSound();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleOpenCh1Interaction = (
    mode: 'vault' | 'vinegar' | 'stomach' | 'morning-quiz'
  ) => {
    if (isExporting) return;
    let targetBeatId = 'chuong-10-b-0';
    let waitOffset = 0.9;

    if (mode === 'vault') {
      const emptyVault = [false, false, false, false, false];
      vaultOpenedLettersRef.current = emptyVault;
      setVaultOpenedLetters(emptyVault);
      targetBeatId = 'chuong-10-b-0';
      waitOffset = 0.9;
    } else if (mode === 'vinegar') {
      setBarChoicePicked(null);
      setBarChoiceSolved(false);
      barChoiceDismissedRef.current = false;
      setBarChoiceDismissed(false);
      targetBeatId = 'chuong-10-b-6';
      waitOffset = 0.65;
    } else if (mode === 'stomach') {
      setBarStomachPicked(null);
      setBarStomachSolved(false);
      barStomachDismissedRef.current = false;
      setBarStomachDismissed(false);
      targetBeatId = 'chuong-11-b-4';
      waitOffset = 0.65;
    } else if (mode === 'morning-quiz') {
      const emptyQuiz = [false, false, false, false];
      videoQuizSolvedRef.current = emptyQuiz;
      setVideoQuizSolved(emptyQuiz);
      videoQuizDismissedRef.current = {};
      setVideoQuizDismissed({});
      setVideoQuizWrongIdx(null);
      targetBeatId = 'chuong-13-b-3';
      waitOffset = 0.65;
    }

    const targetBeat = beats.find((b) => b.id === targetBeatId);
    if (!targetBeat) return;

    const settled = Math.min(
      targetBeat.startSec + waitOffset,
      targetBeat.startSec + targetBeat.durationSec * 0.5
    );
    isPlayingRef.current = false;
    setIsPlaying(false);
    setShowStartOverlay(false);
    currentTimeRef.current = settled;
    setCurrentTime(settled);
    lastBeatIdRef.current = targetBeat.id;
    drawFrame(settled);
    persistCurrentVideoProgress(settled);
    playMailboxClickSound();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleExportVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas || isExporting) return;
    if (typeof MediaRecorder === 'undefined') {
      setExportError('Trình duyệt hiện tại chưa hỗ trợ xuất video trực tiếp.');
      return;
    }

    setExportError(null);
    setIsPlaying(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (exportedUrl) {
      URL.revokeObjectURL(exportedUrl);
      setExportedUrl(null);
    }

    setIsExporting(true);
    setExportProgress(0);
    currentTimeRef.current = 0;
    lastBeatIdRef.current = null;

    let audioDest: MediaStreamAudioDestinationNode | undefined;
    let exportBgmSource: AudioBufferSourceNode | null = null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      audioDest = audioCtxRef.current.createMediaStreamDestination();

      if (bgmEnabled) {
        try {
          const resp = await fetch(VIDEO_BGM_SRC);
          if (resp.ok) {
            const arrBuf = await resp.arrayBuffer();
            const decoded = await audioCtxRef.current.decodeAudioData(arrBuf);
            exportBgmSource = audioCtxRef.current.createBufferSource();
            exportBgmSource.buffer = decoded;
            exportBgmSource.loop = true;
            const bgmGain = audioCtxRef.current.createGain();
            bgmGain.gain.value = 0.08;
            exportBgmSource.connect(bgmGain);
            bgmGain.connect(audioDest);
          }
        } catch {
          exportBgmSource = null;
        }
      }
    } catch {
      audioDest = undefined;
    }

    const canvasStream = canvas.captureStream(30);
    const combinedTracks = [
      ...canvasStream.getVideoTracks(),
      ...(audioDest ? audioDest.stream.getAudioTracks() : []),
    ];
    const combinedStream = new MediaStream(combinedTracks);

    const preferredTypes = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';

    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(
      combinedStream,
      mimeType ? { mimeType, videoBitsPerSecond: 3_500_000 } : undefined
    );
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = () => {
      if (exportBgmSource) {
        try {
          exportBgmSource.stop();
        } catch {
          // ignore if already stopped
        }
      }
      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      setExportedUrl(url);
      setIsExporting(false);
      setExportProgress(100);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'trang-sach-ky-dieu-chuong-mo-dau.webm';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    recorder.start(250);
    if (exportBgmSource) {
      try {
        exportBgmSource.start(0);
      } catch {
        // ignore audio start error
      }
    }

    const startPerf = performance.now();
    const recordStep = (now: number) => {
      if (!isExportingRef.current) {
        if (recorder.state !== 'inactive') recorder.stop();
        return;
      }
      const elapsed = (now - startPerf) / 1000;
      const clamped = Math.min(totalDuration, elapsed);
      currentTimeRef.current = clamped;
      setCurrentTime(clamped);
      setExportProgress(Math.round((clamped / totalDuration) * 100));
      drawFrame(clamped);

      const beat = getBeatAtTime(clamped);
      if (lastBeatIdRef.current !== beat.id) {
        lastBeatIdRef.current = beat.id;
        playBeatCue(beat, audioDest);
      }

      if (elapsed >= totalDuration) {
        if (recorder.state !== 'inactive') recorder.stop();
        return;
      }
      window.requestAnimationFrame(recordStep);
    };

    window.requestAnimationFrame(recordStep);
  };

  const handleCancelExport = () => {
    setIsExporting(false);
    isExportingRef.current = false;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const activeBeat = getBeatAtTime(currentTime);
  const displayPlayerName = getDisplayPlayerName(playerName);
  const videoBackpackSnapshot =
    activeBeat.chapterIndex >= 6 && activeBeat.kind !== 'intro'
      ? buildStoryProgressBackpack({
          chapterIndex: activeBeat.chapterIndex,
          beatId: activeBeat.id,
          solvedBarVinegar: barChoiceSolved,
          solvedBarStomach: barStomachSolved,
          solvedMorningCount: videoQuizSolved.filter(Boolean).length,
          knowledgePenalty: videoKnowledgePenalty,
          ch2QuizSolved,
          ch2Outfit,
          ch2PurchasedOutfits,
          playerName,
        })
      : null;

  const handleOpenVideoBackpack = () => {
    playMailboxClickSound();
    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
    setVideoBackpackOpen(true);
  };

  return (
    <section
      id="video-cau-chuyen"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-16"
    >
      <div className="bg-white border border-sky-200 shadow-sm rounded-xl p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-sky-200/80">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-1.5">
              Phim ngắn tương tác · Thời lượng {formatTime(totalDuration)}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
              Phim ngắn Trang Sách Kỳ Diệu — Chương mở đầu
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
              Từ buổi sáng đến trường, khám phá Vương Quốc Axit cùng Mèo Dẫn Đường và Bà Natri, nhận Chìa Khóa Cầu Vồng trở về lớp học, đến khoảnh khắc cuốn sách xanh “Khu Rừng Muôn Loài” mở ra thế giới Quần thể sinh vật.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onChangePlayerName && (
              <button
                type="button"
                onClick={() => setShowNameEditor((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  playerName.trim()
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    : 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100'
                }`}
              >
                {playerName.trim() ? (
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
            {videoBackpackSnapshot && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 tabular-nums whitespace-nowrap shrink-0">
                  <span>Điểm tri thức: {videoBackpackSnapshot.knowledgePercent}%</span>
                </span>
                <button
                  type="button"
                  onClick={handleOpenVideoBackpack}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg bg-amber-50 text-amber-950 border border-amber-300 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Backpack className="w-4 h-4 text-amber-700" />
                  <span>Balo</span>
                  <span className="text-amber-400" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-800 tabular-nums">
                    <Coins className="w-3.5 h-3.5 text-amber-600" />
                    {videoBackpackSnapshot.gold} xu
                  </span>
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    ({videoBackpackSnapshot.items.length} món)
                  </span>
                </button>
              </>
            )}
            {!isExporting ? (
              <button
                type="button"
                onClick={handleExportVideo}
                disabled={!imagesReady}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 shadow-xs disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Xuất & Tải video (.webm)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCancelExport}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
              >
                <span>Đang ghi hình {exportProgress}% · Hủy</span>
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
                playerNameRef.current = name;
                playSuccessChimeSound();
                triggerAppScreenShake('celebrate');
                setShowNameEditor(false);
              }}
            />
          </div>
        )}

        {/* 16:9 HD Video Stage */}
        <div className="mt-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-950 relative">
          <canvas
            ref={canvasRef}
            width={1280}
            height={720}
            onClick={handleAdvanceNextBeat}
            title="Nhấn vào màn hình để qua đoạn nhanh"
            className="w-full h-auto block cursor-pointer"
          />

          {!isExporting &&
            !showStartOverlay &&
            activeBeat.kind !== 'outro' &&
            !isBeatWaitingInteraction(activeBeat) &&
            !(activeBeat.chapterIndex === 9 && /^chuong-10-b-[0-4]$/.test(activeBeat.id)) && (
              <button
                type="button"
                onClick={handleAdvanceNextBeat}
                aria-label="Qua đoạn tiếp theo ngay"
                className="absolute bottom-[5.2%] right-[4.6%] z-30 inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-slate-950/92 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-400/85 rounded-lg shadow-lg text-[10px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Qua đoạn →</span>
              </button>
            )}

          {videoBackpackSnapshot && !isExporting && activeBeat.kind !== 'title' && (
            <button
              type="button"
              onClick={handleOpenVideoBackpack}
              aria-label={`Mở balo của ${displayPlayerName} để xem tiền và vật phẩm`}
              className="absolute top-[12.5%] right-[3.4%] z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0F172A]/92 hover:bg-slate-800 text-amber-100 border-2 border-amber-400 shadow-lg text-[11px] sm:text-xs font-mono font-bold transition-transform hover:scale-[1.03] cursor-pointer"
            >
              <Backpack className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Balo</span>
              <span className="text-amber-300 tabular-nums">
                {videoBackpackSnapshot.gold} xu · {videoBackpackSnapshot.items.length} món
              </span>
            </button>
          )}

          {!isPlaying && !isExporting && showStartOverlay && (() => {
            const hasSavedCheckpoint = hasMeaningfulVideoProgress({
              currentTime,
              vaultOpenedLetters,
              barChoicePicked,
              barChoiceSolved,
              barChoiceDismissed,
              barStomachPicked,
              barStomachSolved,
              barStomachDismissed,
              videoQuizSolved,
              videoQuizDismissed,
              videoKnowledgePenalty,
              nameGateDismissed,
              introMorningReady,
              introMinhChoice,
              introMomChoice,
              introFormulaTapped: introCh4DragDone,
              introCh4DragDone,
              introEnergyDecoded,
              introBookTouched,
              ch2BookClaimed,
              ch2QuizSolved,
              ch2SwampCleared,
              ch2Outfit,
              ch2PurchasedOutfits,
            });

            const isIntroFrame = activeBeat.kind === 'intro';

            if (!hasSavedCheckpoint) {
              return (
                <div className="pointer-events-none absolute inset-0 z-40">
                  <div
                    className={`pointer-events-auto absolute flex flex-wrap items-center gap-2.5 sm:gap-3 ${
                      isIntroFrame
                        ? 'left-[5.6%] top-[51%] justify-start'
                        : 'inset-x-0 top-[62%] justify-center px-4'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={handleContinueFromSaved}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-emerald-200 shadow-lg transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-slate-950" />
                      <span>Chơi tiếp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRestartFromStart(true)}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-slate-950/90 hover:bg-slate-900 text-amber-300 border-2 border-amber-400 shadow-lg transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>Chơi lại</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                className={`absolute inset-0 z-40 flex flex-col px-4 ${
                  isIntroFrame
                    ? 'pointer-events-none'
                    : 'items-center justify-end bg-slate-950/35 pb-[10%]'
                }`}
              >
                <div
                  className={`pointer-events-auto flex flex-col gap-2.5 sm:gap-3 ${
                    isIntroFrame
                      ? 'absolute left-[5.6%] top-[50%] items-start text-left max-w-[46%]'
                      : 'items-center text-center'
                  }`}
                >
                  <div className="inline-flex flex-wrap items-center gap-1.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-slate-950/90 border border-emerald-400/80 text-[11px] sm:text-sm text-slate-100 shadow-lg">
                    <span className="text-emerald-300 font-semibold">Đang dừng tại:</span>
                    <strong className="text-white">{activeBeat.chapterTitle}</strong>
                    <span className="font-mono text-amber-300">({formatTime(currentTime)})</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handleContinueFromSaved}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-emerald-200 shadow-lg transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-slate-950" />
                      <span>Chơi tiếp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRestartFromStart(true)}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-slate-950/90 hover:bg-slate-900 text-amber-300 border-2 border-amber-400 shadow-lg transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>Chơi lại</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-1-b-1' &&
            !introMorningReady && (
              <div className="pointer-events-none absolute inset-x-0 top-[15%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-lg rounded-xl bg-slate-950/92 border-2 border-amber-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-amber-300">
                    TƯƠNG TÁC INTRO · CẢNH 1 (PHÒNG NGỦ BUỔI SÁNG)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Chuông báo thức đang reo vang khi cậu bé còn ngủ! Hãy tắt chuông để cậu bé bật dậy thay đồng phục đến trường.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        introMorningReadyRef.current = true;
                        setIntroMorningReady(true);
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                        const nextBeat = beats.find((b) => b.id === 'chuong-1-b-2');
                        if (nextBeat) {
                          currentTimeRef.current = nextBeat.startSec;
                          setCurrentTime(nextBeat.startSec);
                          lastBeatIdRef.current = null;
                          drawFrame(nextBeat.startSec);
                        }
                        setIsPlaying(true);
                      }}
                      className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer whitespace-nowrap"
                    >
                      Tắt chuông & Dậy thay đồ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        introMorningReadyRef.current = true;
                        setIntroMorningReady(true);
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      Bỏ qua
                    </button>
                  </div>
                </div>
              </div>
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-2-b-5' &&
            !introMinhChoice && (
              <div className="pointer-events-none absolute inset-x-0 top-[14%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-xl rounded-xl bg-slate-950/92 border-2 border-sky-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-sky-300">
                    TƯƠNG TÁC INTRO · CẢNH 2 (TRẢ LỜI BẠN MINH)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Bạn Minh vừa hỏi điểm bài kiểm tra KHTN. Chọn lời đáp của cậu bé:
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        introMinhChoiceRef.current = 'struggle';
                        setIntroMinhChoice('struggle');
                        playSuccessChimeSound();
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-sky-900/60 border border-sky-400/70 text-slate-100 cursor-pointer"
                    >
                      A. &quot;Tớ được 4 điểm... mấy mô hình tự nhiên khó hình dung quá.&quot;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        introMinhChoiceRef.current = 'curious';
                        setIntroMinhChoice('curious');
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-emerald-900/60 border border-emerald-400/70 text-slate-100 cursor-pointer"
                    >
                      B. &quot;Tớ được 4 điểm, nhưng giá mà được tự tay làm thí nghiệm thì hay biết mấy!&quot;
                    </button>
                  </div>
                </div>
              </div>
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-3-b-6' &&
            !introMomChoice && (
              <div className="pointer-events-none absolute inset-x-0 top-[14%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-xl rounded-xl bg-slate-950/92 border-2 border-amber-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-amber-300">
                    TƯƠNG TÁC INTRO · CẢNH 3 (TÂM SỰ CÙNG MẸ)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Mẹ vừa dịu dàng xoa đầu an ủi cậu bé trong gian bếp. Chọn lời đáp của cậu bé với mẹ:
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        introMomChoiceRef.current = 'experiment';
                        setIntroMomChoice('experiment');
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-emerald-900/60 border border-emerald-400/70 text-slate-100 cursor-pointer"
                    >
                      A. &quot;Dạ, giá mà con được tự tay làm thí nghiệm thì sẽ hiểu nhanh hơn nhiều ạ!&quot;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        introMomChoiceRef.current = 'review';
                        setIntroMomChoice('review');
                        playSuccessChimeSound();
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-sky-900/60 border border-sky-400/70 text-slate-100 cursor-pointer"
                    >
                      B. &quot;Dạ, con sẽ bình tĩnh học lại từng bước, không nản lòng đâu ạ!&quot;
                    </button>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        introMomChoiceRef.current = 'experiment';
                        setIntroMomChoice('experiment');
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      Bỏ qua
                    </button>
                  </div>
                </div>
              </div>
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-4-b-1' &&
            !introCh4DragDone && (
              <IntroDragKnowledgeMiniGame
                compactTopBarOffset
                onWishUnlocked={() => {
                  introCh4DragDoneRef.current = true;
                  setIntroCh4DragDone(true);
                  const nextBeat = beats.find((b) => b.id === 'chuong-4-b-2');
                  if (nextBeat) {
                    currentTimeRef.current = nextBeat.startSec;
                    setCurrentTime(nextBeat.startSec);
                    lastBeatIdRef.current = null;
                    drawFrame(nextBeat.startSec);
                  }
                  setIsPlaying(true);
                }}
                onSkip={() => {
                  introCh4DragDoneRef.current = true;
                  setIntroCh4DragDone(true);
                  const nextBeat = beats.find((b) => b.id === 'chuong-4-b-2');
                  if (nextBeat) {
                    currentTimeRef.current = nextBeat.startSec;
                    setCurrentTime(nextBeat.startSec);
                    lastBeatIdRef.current = null;
                    drawFrame(nextBeat.startSec);
                  }
                  setIsPlaying(true);
                }}
              />
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-5-b-5' &&
            !introEnergyDecoded && (
              <div className="pointer-events-none absolute inset-x-0 top-[14%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-xl rounded-xl bg-slate-950/92 border-2 border-sky-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-sky-300">
                    TƯƠNG TÁC INTRO · CẢNH 5 (GIẢI MÃ THANH NĂNG LƯỢNG)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Cô giáo đạt 100%, bạn Minh giỏi KHTN đạt 70%, còn cậu bé là 20%. Theo bạn, thanh phần trăm này biểu thị điều gì?
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        introEnergyDecodedRef.current = true;
                        setIntroEnergyDecoded(true);
                        setVideoEnergyWrong(false);
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-emerald-900/60 border border-emerald-400/70 text-slate-100 cursor-pointer"
                    >
                      A. Thanh Điểm Tri Thức Khoa học tự nhiên của mỗi người
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVideoEnergyWrong(true);
                        playErrorTapSound();
                      }}
                      className="text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-slate-900 hover:bg-rose-900/50 border border-slate-600 text-slate-100 cursor-pointer"
                    >
                      B. Số giờ ngủ đêm qua của từng người
                    </button>
                  </div>
                  {videoEnergyWrong && (
                    <p className="text-xs text-rose-300">
                      Chưa đúng rồi! Hãy để ý Cô giáo dạy KHTN đạt 100% và Minh giỏi KHTN đạt 70% nhé.
                    </p>
                  )}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        introEnergyDecodedRef.current = true;
                        setIntroEnergyDecoded(true);
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      Bỏ qua
                    </button>
                  </div>
                </div>
              </div>
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-6-b-2' &&
            ((!playerName.trim() && !nameGateDismissed) || forceNamePrompt) &&
            onChangePlayerName && (
              <div className="absolute inset-0 z-30 bg-slate-950/75 backdrop-blur-xs p-4 flex items-center justify-center">
                <div className="w-full max-w-xl">
                  <SystemAwakeningNameCard
                    darkTheme
                    autoFocus
                    playerName={playerName}
                    submitLabel="Xác nhận & Tiếp tục xem"
                    skipLabel="Để sau"
                    onConfirmName={(name) => {
                      onChangePlayerName(name);
                      playerNameRef.current = name;
                      setForceNamePrompt(false);
                      playSuccessChimeSound();
                      triggerAppScreenShake('celebrate');
                      lastBeatIdRef.current = null;
                      setIsPlaying(true);
                    }}
                    onSkip={() => {
                      nameGateDismissedRef.current = true;
                      setNameGateDismissed(true);
                      setForceNamePrompt(false);
                      setIsPlaying(true);
                    }}
                  />
                </div>
              </div>
            )}

          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-7-b-2' &&
            !introBookTouched && (
              <div className="pointer-events-none absolute inset-x-0 top-[16%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-lg rounded-xl bg-slate-950/92 border-2 border-emerald-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-emerald-300">
                    TƯƠNG TÁC INTRO · CẢNH 7 (TIỆM SÁCH MỘNG MƠ)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Quyển sách cổ &quot;Vương Quốc Axit&quot; đang tỏa ánh sáng xanh ngọc trên bục gỗ. Chạm tay vào bìa sách để mở cánh cổng!
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        introBookTouchedRef.current = true;
                        setIntroBookTouched(true);
                        playAllLettersVictorySound();
                        triggerAppScreenShake('celebrate');
                        const nextBeat = beats.find((b) => b.id === 'chuong-7-b-3');
                        if (nextBeat) {
                          currentTimeRef.current = nextBeat.startSec;
                          setCurrentTime(nextBeat.startSec);
                          lastBeatIdRef.current = null;
                          drawFrame(nextBeat.startSec);
                        }
                        setIsPlaying(true);
                      }}
                      className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer whitespace-nowrap"
                    >
                      Chạm tay mở sách “Vương Quốc Axit”
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        introBookTouchedRef.current = true;
                        setIntroBookTouched(true);
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      Bỏ qua
                    </button>
                  </div>
                </div>
              </div>
            )}

          {/* Interactive Chapter 10 Storage Vault: Click the 5 Glowing Mailboxes (chuong-10-b-0..4) */}
          {(() => {
            if (isExporting || showStartOverlay) return null;
            if (activeBeat.chapterIndex !== 9) return null;
            const vaultMatch = activeBeat.id.match(/^chuong-10-b-([0-4])$/);
            if (!vaultMatch) return null;

            const activeVaultIdx = Number(vaultMatch[1]);
            const isWaitingClick = !vaultOpenedLetters[activeVaultIdx];
            const openedCount = vaultOpenedLetters.filter(Boolean).length;

            const handleOpenVaultMailbox = (idx: number) => {
              const targetSpec = VAULT_MAILBOX_SPECS[idx];
              if (!targetSpec) return;

              if (vaultOpenedLettersRef.current[idx] && idx !== activeVaultIdx) {
                setReviewLetterModal({
                  id: targetSpec.letterId,
                  reason: `Xem lại ${targetSpec.badge} đã mở trong Nhà Kho Bí Ẩn.`,
                });
                playSecretLetterCollectSound();
                return;
              }

              const nextOpened = [...vaultOpenedLettersRef.current];
              nextOpened[idx] = true;
              vaultOpenedLettersRef.current = nextOpened;
              setVaultOpenedLetters(nextOpened);

              playMailboxClickSound();
              playSecretLetterCollectSound();
              if (nextOpened.every(Boolean)) {
                triggerAppScreenShake('celebrate');
              }

              const targetBeat = beats.find((b) => b.id === `chuong-10-b-${idx}`);
              if (targetBeat) {
                const clickAt = idx === 0 ? 2.45 : 1.15;
                const openSec = Math.min(
                  targetBeat.startSec + clickAt,
                  targetBeat.startSec + targetBeat.durationSec * 0.65
                );
                currentTimeRef.current = openSec;
                setCurrentTime(openSec);
                lastBeatIdRef.current = targetBeat.id;
                drawFrame(openSec);
                speakBeat(targetBeat);
                setIsPlaying(true);
              }
            };

            const nextUnopenedIdx = vaultOpenedLetters.findIndex((o) => !o);

            const handleNextAfterOpened = () => {
              const nextUnopened = vaultOpenedLettersRef.current.findIndex((o) => !o);
              if (nextUnopened !== -1) {
                const targetBeat = beats.find((b) => b.id === `chuong-10-b-${nextUnopened}`);
                if (targetBeat) {
                  const waitOffset = nextUnopened === 0 ? 0.9 : 0.25;
                  const settled = Math.min(
                    targetBeat.startSec + waitOffset,
                    targetBeat.startSec + targetBeat.durationSec * 0.45
                  );
                  isPlayingRef.current = false;
                  setIsPlaying(false);
                  handleSeek(settled);
                }
                return;
              }
              const barBeat = beats.find((b) => b.id === 'chuong-10-b-6');
              if (barBeat) {
                handleSeek(barBeat.startSec);
                setIsPlaying(true);
              }
            };

            if (!isWaitingClick) {
              return (
                <div className="absolute right-[3.5%] bottom-[4.8%] z-20 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setReviewLetterModal({
                        id: VAULT_MAILBOX_SPECS[activeVaultIdx].letterId,
                        reason: '',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1120]/92 hover:bg-slate-800 text-amber-200 border-2 border-amber-400 text-xs font-mono font-bold shadow-lg cursor-pointer transition-colors"
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    <span>Xem chi tiết</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextAfterOpened}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-emerald-300 text-xs font-mono font-bold shadow-lg cursor-pointer transition-colors"
                  >
                    <span>
                      {nextUnopenedIdx !== -1
                        ? `Hòm thư ${nextUnopenedIdx + 1} →`
                        : 'Ra Quầy Pha Chế →'}
                    </span>
                  </button>
                </div>
              );
            }

            return (
              <div className="absolute inset-0 z-20">
                {VAULT_MAILBOX_SPECS.map((spec, idx) => {
                  const isOpened = Boolean(vaultOpenedLetters[idx]);
                  const isTarget = idx === activeVaultIdx;
                  const leftPct = (spec.originX / 1280) * 100;
                  const topPct = (spec.originY / 720) * 100;

                  return (
                    <button
                      key={spec.suffix}
                      type="button"
                      onClick={() => handleOpenVaultMailbox(idx)}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      aria-label={
                        isOpened
                          ? `Xem lại Hòm thư ${idx + 1}: ${spec.shortSpot}`
                          : `Nhấp mở Hòm thư ${idx + 1}: ${spec.shortSpot}`
                      }
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 z-30 w-14 h-12 sm:w-20 sm:h-16 flex items-center justify-center rounded-xl transition-transform cursor-pointer focus:outline-none ${
                        isTarget
                          ? 'ring-2 ring-amber-300/90 bg-amber-300/10 hover:scale-110'
                          : isOpened
                          ? 'hover:ring-2 hover:ring-emerald-300/80 hover:scale-105'
                          : 'hover:ring-2 hover:ring-amber-300/80 hover:scale-105'
                      }`}
                    >
                      <span
                        className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono font-bold whitespace-nowrap border shadow-md transition-opacity ${
                          isTarget
                            ? 'opacity-100 bg-amber-400 text-slate-950 border-white'
                            : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 bg-[#0F172A]/95 text-amber-200 border-amber-400'
                        }`}
                      >
                        {isOpened ? `✓ Thư ${idx + 1}` : `Nhấp mở Thư ${idx + 1}`}
                      </span>

                      {isTarget && !isOpened && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-4 -right-3 flex items-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] animate-bounce"
                        >
                          <MousePointerClick className="w-5 h-5 fill-white text-slate-950" />
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Compact RPG prompt bar positioned cleanly below Mailbox 5 */}
                <div className="absolute left-[4.375%] right-[4.375%] bottom-[4.5%] z-20 border-2 border-amber-400 bg-[#0B1120]/94 px-3.5 sm:px-5 py-2.5 text-slate-100 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-mono text-[11px] font-bold text-amber-300">
                      ✦ LƯỢT CỦA BẠN · ĐÃ MỞ {openedCount}/5 HÒM THƯ MẬT THƯ
                    </p>
                    <p className="text-xs sm:text-sm text-slate-100 leading-snug">
                      Nhấp trực tiếp vào <strong className="text-amber-300">Hòm thư {activeVaultIdx + 1}</strong> ({VAULT_MAILBOX_SPECS[activeVaultIdx].shortSpot}) đang phát sáng hoặc chọn bất kỳ hòm thư 1–5 nào để {getDisplayPlayerName(playerName)} mở mật thư!
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {VAULT_MAILBOX_SPECS.map((spec, idx) => {
                      const isOpened = Boolean(vaultOpenedLetters[idx]);
                      const isTarget = idx === activeVaultIdx;
                      return (
                        <button
                          key={spec.suffix}
                          type="button"
                          onClick={() => handleOpenVaultMailbox(idx)}
                          aria-label={`Chọn Hòm thư ${idx + 1}`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono font-bold border-2 transition-colors cursor-pointer whitespace-nowrap ${
                            isOpened
                              ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 hover:bg-emerald-900'
                              : isTarget
                              ? 'bg-amber-400 border-white text-slate-950 hover:bg-amber-300'
                              : 'bg-slate-900 border-amber-400/70 text-amber-200 hover:bg-slate-800'
                          }`}
                        >
                          <Mail className="w-3 h-3 shrink-0" />
                          <span>{isOpened ? `${idx + 1}✓` : idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Interactive Bar-Counter 5-Item Selector at Chapter 10 (chuong-10-b-6) */}
          {(() => {
            if (isExporting || showStartOverlay) return null;
            if (!(activeBeat.chapterIndex === 9 && activeBeat.id.endsWith('-b-6'))) return null;
            if (barChoiceDismissed) return null;

            const barItems: {
              id: 'vinegar' | 'syrup' | 'water' | 'oil' | 'sugar';
              label: string;
              leftPct: number;
              tagTopPct: number;
            }[] = [
              { id: 'vinegar', label: 'Giấm ăn', leftPct: 38.2, tagTopPct: 35.0 },
              { id: 'syrup', label: 'Siro dâu', leftPct: 51.0, tagTopPct: 30.3 },
              { id: 'water', label: 'Nước lọc', leftPct: 63.5, tagTopPct: 39.7 },
              { id: 'oil', label: 'Dầu ăn', leftPct: 76.5, tagTopPct: 31.9 },
              { id: 'sugar', label: 'Đường cát', leftPct: 88.8, tagTopPct: 41.7 },
            ];

            const hintMap: Record<'vinegar' | 'syrup' | 'water' | 'oil' | 'sugar', string> = {
              vinegar:
                'Chính xác! Acetic acid (CH₃COOH) trong Giấm ăn phản ứng với cặn đá vôi CaCO₃, sủi bọt khí CO₂↑ làm sạch bình đun.',
              syrup:
                'Chưa đúng rồi! Siro dâu chỉ chứa đường và hương liệu, không phản ứng với đá vôi CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn dung dịch có vị chua tự nhiên mang tính acid!',
              water:
                'Chưa đúng rồi! Nước lọc (H₂O) trung tính không hòa tan được cặn đá vôi CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn dung dịch có tính acid nhẹ!',
              oil:
                'Chưa đúng rồi! Dầu ăn không có tính acid nên không phản ứng với CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn gia vị lỏng có vị chua tự nhiên!',
              sugar:
                'Chưa đúng rồi! Đường cát tạo vị ngọt chứ không phản ứng với CaCO₃. Gợi ý phương trình: CaCO₃ (cặn) + Acid (2H⁺) → Muối tan + CO₂↑ (khí) + H₂O — hãy chọn chất lỏng có tính acid yếu!',
            };

            const handlePickBarItem = (id: 'vinegar' | 'syrup' | 'water' | 'oil' | 'sugar') => {
              if (barChoiceSolved) return;
              setBarChoicePicked(id);
              if (id === 'vinegar') {
                setBarChoiceSolved(true);
                playAcidDropFizzSound();
                triggerAppScreenShake('celebrate');
              } else {
                setVideoKnowledgePenalty((n) => n + 1);
                playErrorTapSound();
                triggerAppScreenShake('error');
              }
            };

            const handleContinueAfterBar = () => {
              barChoiceDismissedRef.current = true;
              setBarChoiceDismissed(true);
              const nextBeat = beats.find((b) => b.id === 'chuong-10-b-7');
              if (nextBeat) {
                handleSeek(nextBeat.startSec);
              }
              setIsPlaying(true);
            };

            return (
              <div className="absolute inset-0 z-20">
                {/* 5 Crisp RPG Pixel Labels + Direct Clickable Illustrated Items Beneath (Zero Bottle Borders) */}
                {barItems.map((item) => {
                  const isRightPicked = barChoiceSolved && item.id === 'vinegar';
                  const isWrongPicked = !barChoiceSolved && barChoicePicked === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={barChoiceSolved}
                      onClick={() => handlePickBarItem(item.id)}
                      style={{ left: `${item.leftPct}%`, top: `${item.tagTopPct}%` }}
                      aria-label={`Chọn ${item.label} trên quầy pha chế`}
                      className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer disabled:cursor-default focus:outline-none"
                    >
                      <span
                        className={`px-2.5 py-1 text-[11px] sm:text-xs font-mono font-bold border-2 whitespace-nowrap transition-colors flex items-center gap-1 ${
                          isRightPicked
                            ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                            : isWrongPicked
                            ? 'bg-red-950/95 border-red-400 text-red-200'
                            : 'bg-[#0F172A]/90 border-slate-400 text-slate-100 group-hover:border-amber-300 group-hover:text-amber-200'
                        }`}
                      >
                        {isRightPicked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {isWrongPicked && <XCircle className="w-3.5 h-3.5 text-red-400" />}
                        <span>{isRightPicked ? '✓ GIẤM ĂN (CH₃COOH)' : item.label}</span>
                      </span>
                      {/* Transparent hit target directly over the illustrated bottle/jar below */}
                      <span
                        aria-hidden="true"
                        className="mt-1 w-14 sm:w-20 h-20 sm:h-28 bg-transparent"
                      />
                    </button>
                  );
                })}

                {/* RPG Dialogue Box aligned identically to canvas dialogue frame */}
                <div className="absolute left-[4.375%] right-[4.375%] bottom-[6.67%] min-h-[20.5%] border-2 border-sky-400 bg-[#0B1120]/95 px-4 sm:px-5 py-3 text-slate-100 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-bold text-amber-300">
                      {barChoiceSolved
                        ? '✦ CHÍNH XÁC! ĐÃ CHỌN GIẤM ĂN (CH₃COOH)'
                        : barChoicePicked
                        ? '✦ CHƯA ĐÚNG (-1% ĐIỂM TRI THỨC) · XEM MẬT THƯ & GỢI Ý CHO BẠN'
                        : '✦ LƯỢT CỦA BẠN · NHẤP TRỰC TIẾP VÀO VẬT PHẨM TRÊN QUẦY PHA CHẾ'}
                    </p>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        barChoiceSolved
                          ? 'text-emerald-200'
                          : barChoicePicked
                          ? 'text-amber-100'
                          : 'text-slate-100'
                      }`}
                    >
                      {barChoicePicked
                        ? hintMap[barChoicePicked]
                        : 'Trên quầy bày sẵn Giấm ăn, Siro dâu, Nước lọc, Dầu ăn và Đường cát. Hãy nhấp chọn trực tiếp vật phẩm phù hợp để tẩy sạch cặn đá vôi CaCO₃ trong bình đun!'}
                    </p>
                  </div>

                  {!barChoiceSolved && barChoicePicked && (
                    <button
                      type="button"
                      onClick={() =>
                        setReviewLetterModal({
                          id: 'letter-5',
                          focus: 'kettle-caco3',
                          reason: 'Hãy đọc gợi ý để tự chọn lại dung dịch tẩy cặn phù hợp cho Bác Mice.',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <ScrollText className="w-3.5 h-3.5" />
                      <span>Xem gợi ý Mật Thư 5</span>
                    </button>
                  )}

                  {barChoiceSolved && (
                    <button
                      type="button"
                      onClick={handleContinueAfterBar}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      Tiếp tục xem {displayPlayerName} đổ giấm →
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Interactive Bar-Counter 5-Item Selector at Chapter 11 (chuong-11-b-4) */}
          {(() => {
            if (isExporting || showStartOverlay) return null;
            if (!(activeBeat.chapterIndex === 10 && activeBeat.id.endsWith('-b-4'))) return null;
            if (barStomachDismissed) return null;

            const barItems: {
              id: 'candy' | 'cola' | 'nahco3' | 'medicine' | 'lemon';
              label: string;
              leftPct: number;
              tagTopPct: number;
            }[] = [
              { id: 'candy', label: 'Kẹo / Socola', leftPct: 38.75, tagTopPct: 34.7 },
              { id: 'cola', label: 'Cocacola', leftPct: 51.17, tagTopPct: 30.6 },
              { id: 'nahco3', label: 'NaHCO₃', leftPct: 63.52, tagTopPct: 36.4 },
              { id: 'medicine', label: 'Thuốc dạ dày', leftPct: 76.48, tagTopPct: 31.1 },
              { id: 'lemon', label: 'Thêm siro dâu', leftPct: 88.83, tagTopPct: 39.2 },
            ];

            const hintMap: Record<'candy' | 'cola' | 'nahco3' | 'medicine' | 'lemon', string> = {
              candy:
                'Chưa đúng rồi! Kẹo / Socola không thể trung hòa lượng acid HCl dư trong dạ dày. Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn chất có tính kiềm nhẹ!',
              cola:
                'Chưa đúng rồi! Nước ngọt có gas còn làm dạ dày khó chịu hơn khi dư acid. Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn chất hoặc thuốc có tính kiềm nhẹ!',
              nahco3:
                'Chính xác! Baking Soda (NaHCO₃) phản ứng trung hòa lượng axit HCl dư trong dạ dày (NaHCO₃ + HCl → NaCl + H₂O + CO₂↑), giúp cô gái dịu cơn đau nhanh chóng!',
              medicine:
                'Chính xác! Thuốc đau dạ dày chứa thành phần kiềm nhẹ giúp trung hòa lượng axit HCl dư thừa và làm dịu niêm mạc dạ dày ngay lập tức!',
              lemon:
                'Chưa đúng rồi! Thêm siro dâu chua ngọt làm dạ dày rát hơn. Gợi ý phương trình: HCl (acid dư) + Chất kiềm nhẹ (HCO₃⁻ / OH⁻) → Muối + H₂O (+ CO₂↑) — hãy chọn chất có tính kiềm nhẹ!',
            };

            const handlePickStomachItem = (
              id: 'candy' | 'cola' | 'nahco3' | 'medicine' | 'lemon'
            ) => {
              if (barStomachSolved) return;
              setBarStomachPicked(id);
              if (id === 'nahco3' || id === 'medicine') {
                setBarStomachSolved(true);
                playAcidDropFizzSound();
                triggerAppScreenShake('celebrate');
              } else {
                setVideoKnowledgePenalty((n) => n + 1);
                playErrorTapSound();
                triggerAppScreenShake('error');
              }
            };

            const handleContinueAfterStomachBar = () => {
              barStomachDismissedRef.current = true;
              setBarStomachDismissed(true);
              const nextBeat = beats.find((b) => b.id === 'chuong-11-b-5');
              if (nextBeat) {
                handleSeek(nextBeat.startSec);
              }
              setIsPlaying(true);
            };

            return (
              <div className="absolute inset-0 z-20">
                {barItems.map((item) => {
                  const isRightPicked =
                    barStomachSolved && barStomachPicked === item.id;
                  const isWrongPicked =
                    !barStomachSolved && barStomachPicked === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={barStomachSolved}
                      onClick={() => handlePickStomachItem(item.id)}
                      style={{ left: `${item.leftPct}%`, top: `${item.tagTopPct}%` }}
                      aria-label={`Chọn ${item.label} trên quầy pha chế`}
                      className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer disabled:cursor-default focus:outline-none"
                    >
                      <span
                        className={`px-2.5 py-1 text-[11px] sm:text-xs font-mono font-bold border-2 whitespace-nowrap transition-colors flex items-center gap-1 ${
                          isRightPicked
                            ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                            : isWrongPicked
                            ? 'bg-red-950/95 border-red-400 text-red-200'
                            : 'bg-[#0F172A]/90 border-slate-400 text-slate-100 group-hover:border-amber-300 group-hover:text-amber-200'
                        }`}
                      >
                        {isRightPicked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {isWrongPicked && <XCircle className="w-3.5 h-3.5 text-red-400" />}
                        <span>{isRightPicked ? `✓ CHỌN ${item.label}!` : item.label}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 w-14 sm:w-20 h-20 sm:h-28 bg-transparent"
                      />
                    </button>
                  );
                })}

                <div className="absolute left-[4.375%] right-[4.375%] bottom-[6.67%] min-h-[20.5%] border-2 border-sky-400 bg-[#0B1120]/95 px-4 sm:px-5 py-3 text-slate-100 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-bold text-amber-300">
                      {barStomachSolved
                        ? '✦ CHÍNH XÁC! GIÚP CÔ GÁI DỊU ĐAU DẠ DÀY'
                        : barStomachPicked
                        ? '✦ CHƯA ĐÚNG (-1% ĐIỂM TRI THỨC) · XEM MẬT THƯ & GỢI Ý CHO BẠN'
                        : '✦ LƯỢT CỦA BẠN · NHẤP CHỌN NGUYÊN LIỆU TRUNG HÒA AXIT DẠ DÀY'}
                    </p>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        barStomachSolved
                          ? 'text-emerald-200'
                          : barStomachPicked
                          ? 'text-amber-100'
                          : 'text-slate-100'
                      }`}
                    >
                      {barStomachPicked
                        ? hintMap[barStomachPicked]
                        : 'Cô gái đang bị dư axit dạ dày (HCl). Hãy nhấp chọn trực tiếp vật phẩm trên quầy giúp cô trung hòa lượng axit dư!'}
                    </p>
                  </div>

                  {!barStomachSolved && barStomachPicked && (
                    <button
                      type="button"
                      onClick={() =>
                        setReviewLetterModal({
                          id: 'letter-5',
                          focus: 'stomach-hcl',
                          reason: 'Hãy đọc gợi ý để tự chọn cách làm dịu dạ dày bị dư axit HCl.',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <ScrollText className="w-3.5 h-3.5" />
                      <span>Xem gợi ý Mật Thư 5</span>
                    </button>
                  )}

                  {barStomachSolved && (
                    <button
                      type="button"
                      onClick={handleContinueAfterStomachBar}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      Tiếp tục xem cô gái uống thuốc →
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Interactive Quiz Overlay when video reaches Chapter 13 Mật thư 1..4 */}
          {(() => {
            if (isExporting || showStartOverlay) return null;
            const match = activeBeat.id.match(/^chuong-13-b-([3-6])$/);
            if (!match) return null;
            const qIdx = Number(match[1]) - 3;
            if (videoQuizDismissed[qIdx]) return null;

            const handleSelectOption = (optIdx: number) => {
              const q = ACID_THEORY_CHALLENGES[qIdx];
              if (!q || videoQuizSolved[qIdx]) return;
              if (optIdx === q.correctIndex) {
                const next = [...videoQuizSolved];
                next[qIdx] = true;
                setVideoQuizSolved(next);
                setVideoQuizWrongIdx(null);
                setVideoQuizReactionTrigger((n) => n + 1);
                if (next.every(Boolean)) {
                  playAllLettersVictorySound();
                  triggerAppScreenShake('celebrate');
                } else {
                  playAcidDropFizzSound();
                }
              } else {
                setVideoQuizWrongIdx(optIdx);
                setVideoQuizWrongTick((n) => n + 1);
                setVideoKnowledgePenalty((n) => n + 1);
                playErrorTapSound();
                triggerAppScreenShake('error');
              }
            };

            const handleContinueVideo = () => {
              setVideoQuizDismissed((prev) => ({ ...prev, [qIdx]: true }));
              const nextBeatId = `chuong-13-b-${qIdx + 4}`;
              const nextBeat = beats.find((b) => b.id === nextBeatId);
              if (nextBeat) {
                handleSeek(nextBeat.startSec);
              }
              setIsPlaying(true);
            };

            return (
              <div className="mt-4 lg:mt-0 lg:absolute lg:inset-0 z-20 lg:bg-slate-950/75 lg:p-4 lg:overflow-y-auto flex items-start lg:items-center justify-center">
                <div className="w-full max-w-5xl my-auto">
                  <MorningRpgChallengeStage
                    questions={ACID_THEORY_CHALLENGES}
                    activeIdx={qIdx}
                    solvedList={videoQuizSolved}
                    wrongIdx={videoQuizWrongIdx}
                    wrongTick={videoQuizWrongTick}
                    reactionTrigger={videoQuizReactionTrigger}
                    knowledgePercent={
                      videoBackpackSnapshot?.knowledgePercent ??
                      Math.max(0, 20 - videoKnowledgePenalty)
                    }
                    playerName={playerName}
                    onOpenRelatedLetter={(letterId) =>
                      setReviewLetterModal({
                        id: letterId,
                        focus: getHintFocusForChallenge(ACID_THEORY_CHALLENGES[qIdx]?.id || ''),
                        reason: 'Hãy đọc gợi ý dưới đây để tự suy luận và chọn lại đáp án.',
                      })
                    }
                    onSelectQuestion={(idx) => {
                      setVideoQuizDismissed((prev) => ({ ...prev, [idx]: false }));
                      isPlayingRef.current = false;
                      setIsPlaying(false);
                      const targetBeat = beats.find((b) => b.id === `chuong-13-b-${idx + 3}`);
                      if (targetBeat) handleSeek(targetBeat.startSec);
                      setVideoQuizWrongIdx(null);
                    }}
                    onSelectOption={handleSelectOption}
                    onReplayReaction={() => {
                      setVideoQuizReactionTrigger((n) => n + 1);
                      playAcidDropFizzSound();
                    }}
                    onNextStep={handleContinueVideo}
                    nextButtonLabel={
                      qIdx < ACID_THEORY_CHALLENGES.length - 1
                        ? 'Câu tiếp theo'
                        : 'Tiếp tục xem kết thúc phim'
                    }
                  />
                </div>
              </div>
            );
          })()}

          {/* Interactive Chapter 2 Cảnh 2: Mèo Dẫn Đường shop — ordered cheapest (0 xu) to most expensive (8 xu), deducts gold & dresses boy immediately */}
          {(() => {
            if (isPlaying || isExporting || showStartOverlay) return null;
            if (activeBeat.id !== 'chuong-16-b-6') return null;

            const currentGold = videoBackpackSnapshot?.gold ?? 10;
            const hasBoughtPaidOutfit = ch2PurchasedOutfits.some((id) => id !== 'uniform');
            const selectedOpt = CH2_FOREST_OUTFITS.find((o) => o.id === ch2Outfit) ?? null;

            const handlePickOutfit = (optId: Ch2OutfitId, price: number) => {
              const alreadyOwned = ch2PurchasedOutfitsRef.current.includes(optId);
              if (!alreadyOwned && currentGold < price) {
                setCh2ShopWarning(
                  `Không đủ Tiền Vàng! Bộ này giá ${price} xu nhưng bạn chỉ còn ${currentGold} xu.`
                );
                playErrorTapSound();
                triggerAppScreenShake('error');
                return;
              }
              setCh2ShopWarning(null);
              if (!alreadyOwned) {
                const nextPurchased = [...ch2PurchasedOutfitsRef.current, optId];
                ch2PurchasedOutfitsRef.current = nextPurchased;
                setCh2PurchasedOutfits(nextPurchased);
              }
              ch2OutfitRef.current = optId;
              ch2BookClaimedRef.current = true;
              setCh2Outfit(optId);
              setCh2BookClaimed(true);
              playSuccessChimeSound();
              triggerAppScreenShake('celebrate');
              drawFrame(currentTimeRef.current);
              persistCurrentVideoProgress(currentTimeRef.current);
            };

            const handleContinueAfterOutfit = () => {
              const curIdx = beats.findIndex((b) => b.id === activeBeat.id);
              const nextBeat = curIdx >= 0 ? beats[curIdx + 1] : undefined;
              if (nextBeat) {
                handleSeek(nextBeat.startSec);
              }
              setIsPlaying(true);
            };

            return (
              <div className="mt-4 lg:mt-0 lg:absolute lg:inset-x-0 lg:bottom-0 z-20 lg:bg-gradient-to-t lg:from-slate-950/90 lg:via-slate-950/45 lg:to-transparent lg:px-4 lg:pb-3 flex items-end justify-center">
                <div className="w-full max-w-3xl rounded-xl bg-slate-950/94 border-2 border-emerald-400 p-3 sm:p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-amber-300">
                      ✦ CỬA HÀNG MÈO DẪN ĐƯỜNG · RẺ → MẮC ✦
                    </span>
                    <div className="flex items-center gap-2 font-mono text-xs text-amber-200 tabular-nums">
                      <span className="inline-flex items-center gap-1 font-bold">
                        <Coins className="w-3.5 h-3.5 text-amber-400" />
                        Hiện có: {currentGold} xu
                      </span>
                      {hasBoughtPaidOutfit && (
                        <button
                          type="button"
                          onClick={() => {
                            ch2PurchasedOutfitsRef.current = ['uniform'];
                            ch2OutfitRef.current = null;
                            setCh2PurchasedOutfits(['uniform']);
                            setCh2Outfit(null);
                            setCh2ShopWarning(null);
                            playMailboxClickSound();
                            drawFrame(currentTimeRef.current);
                            persistCurrentVideoProgress(currentTimeRef.current);
                          }}
                          className="px-2 py-0.5 text-[11px] font-semibold rounded border border-amber-400/70 bg-slate-900 hover:bg-slate-800 text-amber-200 cursor-pointer whitespace-nowrap"
                        >
                          Chọn lại (10 xu)
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-white">
                    Mèo Dẫn Đường: &quot;Trước tiên, bạn muốn mua trang phục nào? Mua xong sẽ thay ngay lên người cậu nhé!&quot;
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CH2_FOREST_OUTFITS.map((opt) => {
                      const active = ch2Outfit === opt.id;
                      const isOwned = ch2PurchasedOutfits.includes(opt.id);
                      const canAfford = isOwned || currentGold >= opt.price;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handlePickOutfit(opt.id, opt.price)}
                          className={`text-left rounded-lg border-2 p-2 transition-colors cursor-pointer flex flex-col justify-between gap-1.5 ${
                            active
                              ? 'bg-emerald-700/95 border-amber-300 text-white shadow-md'
                              : !canAfford
                              ? 'bg-slate-900/70 border-slate-700 text-slate-400'
                              : 'bg-slate-900 hover:bg-emerald-950/85 border-slate-600 hover:border-emerald-400 text-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={opt.thumbImg}
                              alt={opt.title}
                              referrerPolicy="no-referrer"
                              className="w-11 h-11 rounded object-cover object-top border border-emerald-400/60 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-white leading-tight truncate">
                                {opt.title}
                              </p>
                              <p className="font-mono text-[11px] font-bold text-amber-300 tabular-nums mt-0.5">
                                {opt.tierLabel}
                              </p>
                            </div>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-snug">
                            {opt.subtitle}
                          </p>
                          <span
                            className={`inline-flex items-center justify-center px-2 py-1 rounded text-[11px] font-bold whitespace-nowrap ${
                              active
                                ? 'bg-emerald-950 text-amber-300 border border-amber-300/60'
                                : isOwned
                                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                                : canAfford
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                            }`}
                          >
                            {active
                              ? '✓ Đang mặc'
                              : isOwned
                              ? 'Đã mua · Mặc ngay'
                              : `Mua & mặc · ${opt.price} xu`}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {ch2ShopWarning && (
                    <p className="text-xs text-rose-200 bg-rose-950/90 border border-rose-400/80 rounded-lg px-3 py-1.5 font-medium">
                      {ch2ShopWarning}
                    </p>
                  )}

                  {selectedOpt && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <p className="text-xs sm:text-sm text-emerald-200 font-medium flex-1 min-w-[200px]">
                        {selectedOpt.reply}
                      </p>
                      <button
                        type="button"
                        onClick={handleContinueAfterOutfit}
                        className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Tiếp tục gặp Thần Sóc →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Interactive Chapter 2 Forest World Quizzes (Câu 1..7: Thần Sóc, Nhân Mã, Thần Rừng) */}
          {(() => {
            if (isExporting || showStartOverlay) return null;
            const ch2QIdx = FOREST_POPULATION_QUESTIONS.findIndex(
              (q) => q.beatId === activeBeat.id
            );
            if (ch2QIdx === -1) return null;
            const q = FOREST_POPULATION_QUESTIONS[ch2QIdx];
            const solved = Boolean(ch2QuizSolved[ch2QIdx]);
            if (solved && isPlaying) return null;

            const handlePickOption = (optIdx: number) => {
              if (solved) return;
              if (optIdx === q.correctIndex) {
                const next = [...ch2QuizSolvedRef.current];
                next[ch2QIdx] = true;
                ch2QuizSolvedRef.current = next;
                setCh2QuizSolved(next);
                setCh2QuizWrongIdx(null);
                const isMilestone =
                  ch2QIdx === 1 || ch2QIdx === 3 || (ch2QIdx >= 4 && next[4] && next[5] && next[6]);
                if (isMilestone) {
                  playAllLettersVictorySound();
                  triggerAppScreenShake('celebrate');
                } else {
                  playSuccessChimeSound();
                }
              } else {
                setCh2QuizWrongIdx(optIdx);
                playErrorTapSound();
                triggerAppScreenShake('error');
              }
            };

            const handleContinueAfterCh2Q = () => {
              const curIdx = beats.findIndex((b) => b.id === activeBeat.id);
              const nextBeat = curIdx >= 0 ? beats[curIdx + 1] : undefined;
              if (nextBeat) {
                handleSeek(nextBeat.startSec);
              }
              setIsPlaying(true);
            };

            return (
              <div className="mt-4 lg:mt-0 lg:absolute lg:inset-0 z-20 lg:bg-slate-950/78 lg:p-4 flex items-center justify-center">
                <div className="w-full max-w-xl rounded-xl bg-slate-950/95 border-2 border-emerald-400 p-4 sm:p-5 shadow-2xl text-slate-100 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-amber-300">
                      ✦ {q.guardianName.toUpperCase()} · {q.numberLabel.toUpperCase()} ✦
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300 tabular-nums">
                      Đã giải {ch2QuizSolved.filter(Boolean).length}/7 câu
                    </span>
                  </div>

                  {q.situationNote && (
                    <p className="text-xs text-sky-200 bg-sky-950/70 border border-sky-400/50 rounded-lg px-3 py-1.5 italic">
                      {q.situationNote}
                    </p>
                  )}

                  <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isRight = solved && optIdx === q.correctIndex;
                      const isWrong = !solved && ch2QuizWrongIdx === optIdx;
                      return (
                        <button
                          key={opt.letter}
                          type="button"
                          disabled={solved}
                          onClick={() => handlePickOption(optIdx)}
                          className={`text-left px-3.5 py-2 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${
                            isRight
                              ? 'bg-emerald-600 text-white border-emerald-300 font-semibold'
                              : isWrong
                              ? 'bg-rose-950/90 text-rose-200 border-rose-400'
                              : 'bg-slate-900 hover:bg-emerald-950/80 border-slate-600 hover:border-emerald-400 text-slate-100'
                          }`}
                        >
                          <span className="font-mono font-bold text-amber-300 mr-1.5">
                            {opt.letter}.
                          </span>
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>

                  {ch2QuizWrongIdx !== null && !solved && (
                    <div className="p-3 rounded-lg bg-rose-950/85 border border-rose-400/80 text-xs text-rose-100 space-y-1">
                      <p className="font-bold text-amber-300">{q.wrongDialogue}</p>
                      <p>{q.wrongExplanations[ch2QuizWrongIdx]}</p>
                      <p className="text-emerald-200 font-medium pt-0.5">
                        Gợi ý: {q.rightCue}
                      </p>
                    </div>
                  )}

                  {solved && (
                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                      <p className="text-xs sm:text-sm text-emerald-200 font-medium">
                        {q.rightDialogue}
                      </p>
                      <button
                        type="button"
                        onClick={handleContinueAfterCh2Q}
                        className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Tiếp tục →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Interactive Chapter 2 Cảnh 5: Swamp Monsters Fire & Lightning Spell Trigger */}
          {!isPlaying &&
            !isExporting &&
            !showStartOverlay &&
            activeBeat.id === 'chuong-19-b-2' &&
            !ch2SwampCleared && (
              <div className="pointer-events-none absolute inset-x-0 top-[15%] z-30 flex justify-center px-4">
                <div className="pointer-events-auto w-full max-w-lg rounded-xl bg-slate-950/94 border-2 border-amber-400 p-4 shadow-2xl text-slate-100 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-amber-300">
                    ✦ TƯƠNG TÁC CẢNH 5 · ĐẦM LẦY QUÁI VẬT ✦
                  </p>
                  <p className="text-xs sm:text-sm text-slate-100">
                    Quái vật pixel từ dưới đầm lầy đen ngòm đang bao quanh! Hãy mở Sách phép thuật: Lửa và Sét mà Nhân Mã vừa trao!
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        ch2SwampClearedRef.current = true;
                        setCh2SwampCleared(true);
                        playAllLettersVictorySound();
                        triggerAppScreenShake('celebrate');
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer whitespace-nowrap"
                    >
                      🔥⚡ Mở sách tung phép Lửa &amp; Sét!
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        ch2SwampClearedRef.current = true;
                        setCh2SwampCleared(true);
                        lastBeatIdRef.current = activeBeat.id;
                        setIsPlaying(true);
                      }}
                      className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      Bỏ qua
                    </button>
                  </div>
                </div>
              </div>
            )}
        </div>

        {/* Video Transport & Timeline Controls */}
        <div className="mt-4 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-600 tabular-nums w-11">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Thanh thời gian video"
              min={0}
              max={totalDuration}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="flex-1 science-slider"
            />
            <span className="font-mono text-xs text-slate-500 tabular-nums w-11 text-right">
              {formatTime(totalDuration)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={isExporting}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Tạm dừng' : 'Chơi tiếp'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleRestartFromStart(true)}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Chơi lại</span>
              </button>

              {!isExporting &&
                activeBeat.kind !== 'outro' &&
                !isBeatWaitingInteraction(activeBeat) && (
                  <button
                    type="button"
                    onClick={handleAdvanceNextBeat}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Qua đoạn →</span>
                  </button>
                )}

              {onToggleBgm && (
                <button
                  type="button"
                  onClick={onToggleBgm}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    bgmEnabled
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {bgmEnabled ? <Music className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{bgmEnabled ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setAudioEnabled((a) => !a)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{audioEnabled ? 'Hiệu ứng 16-bit: Bật' : 'Hiệu ứng 16-bit: Tắt'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !voiceEnabled;
                  setVoiceEnabled(next);
                  if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  voiceEnabled
                    ? 'bg-sky-50 border-sky-300 text-sky-800'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{voiceEnabled ? 'Giọng đọc: Bật' : 'Giọng đọc: Tắt'}</span>
              </button>
            </div>

            {/* Chapter Jump Buttons: Phần Intro (1-7) · Chương 1 (Nhà Bà Natri) · Chương 2 (Vài ngày sau) */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => handleJumpChapter(0)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeBeat.chapterIndex <= 6 && activeBeat.kind !== 'intro'
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'bg-amber-50 text-amber-950 border border-amber-300 hover:bg-amber-100'
                }`}
              >
                Phần Intro (1–7):
              </button>

              {(
                [
                  { num: 1, chIdx: 0, label: 'Cảnh 1 · Báo thức' },
                  { num: 2, chIdx: 1, label: 'Cảnh 2 · Bạn Minh' },
                  { num: 3, chIdx: 2, label: 'Cảnh 3 · Mẹ' },
                  { num: 4, chIdx: 3, label: 'Cảnh 4 · Kéo kiến thức' },
                  { num: 5, chIdx: 4, label: 'Cảnh 5 · Thanh %' },
                  { num: 6, chIdx: 5, label: 'Cảnh 6 · Đặt tên' },
                  { num: 7, chIdx: 6, label: 'Cảnh 7 · Mở sách' },
                ] as const
              ).map((item) => {
                const isActive = activeBeat.chapterIndex === item.chIdx && activeBeat.kind !== 'intro';
                return (
                  <button
                    key={item.num}
                    type="button"
                    disabled={isExporting}
                    onClick={() => handleOpenIntroInteraction(item.num)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-semibold shadow-xs'
                        : 'bg-amber-50/90 text-amber-950 border border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {STORY_CHAPTERS.map((ch, idx) => {
                if (ch.storyPart === 'intro' || idx <= 6) return null;
                const isPart2 = ch.storyPart === 2 || idx >= 13;
                const active = activeBeat.chapterIndex === idx && activeBeat.kind !== 'intro';

                if (idx === 9) {
                  const inVault = active && !activeBeat.id.endsWith('-b-6') && !activeBeat.id.endsWith('-b-7') && !activeBeat.id.endsWith('-b-8') && !activeBeat.id.endsWith('-b-9') && !activeBeat.id.endsWith('-b-10');
                  const inBar = active && activeBeat.id.endsWith('-b-6');
                  return (
                    <React.Fragment key={ch.id}>
                      <button
                        type="button"
                        disabled={isExporting}
                        onClick={() => handleOpenCh1Interaction('vault')}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          inVault
                            ? 'bg-sky-600 text-white font-semibold shadow-xs'
                            : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                        }`}
                      >
                        Cảnh 3a · Bấm 5 Mật thư
                      </button>
                      <button
                        type="button"
                        disabled={isExporting}
                        onClick={() => handleOpenCh1Interaction('vinegar')}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          inBar
                            ? 'bg-sky-600 text-white font-semibold shadow-xs'
                            : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                        }`}
                      >
                        Cảnh 3b · Chọn đồ tẩy cặn
                      </button>
                    </React.Fragment>
                  );
                }

                if (idx === 10) {
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      disabled={isExporting}
                      onClick={() => handleOpenCh1Interaction('stomach')}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-sky-600 text-white font-semibold shadow-xs'
                          : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      Cảnh 4 · Chọn thuốc dạ dày
                    </button>
                  );
                }

                if (idx === 12) {
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      disabled={isExporting}
                      onClick={() => handleOpenCh1Interaction('morning-quiz')}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-sky-600 text-white font-semibold shadow-xs'
                          : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      Cảnh 6 · 4 Mật thư sáng
                    </button>
                  );
                }

                return (
                  <React.Fragment key={ch.id}>
                    {idx === 7 && (
                      <span
                        aria-hidden="true"
                        className="mx-1 text-xs font-semibold text-sky-700 whitespace-nowrap"
                      >
                        · Chương 1 (Nhà Bà Natri):
                      </span>
                    )}
                    {idx === 13 && (
                      <span
                        aria-hidden="true"
                        className="mx-1 text-xs font-semibold text-emerald-700 whitespace-nowrap"
                      >
                        · Chương 2 (Vài ngày sau):
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={() => handleJumpChapter(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? isPart2
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-sky-600 text-white shadow-xs'
                          : isPart2
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                          : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {isPart2
                        ? idx === 13
                          ? 'Cảnh 1a · Lớp học'
                          : idx === 14
                          ? 'Cảnh 1b · Mở sách'
                          : `Cảnh ${idx - 13} · ${ch.title}`
                        : `Cảnh ${idx - 6}`}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {exportError && (
            <p className="text-xs text-red-600 pt-1">{exportError}</p>
          )}

          {exportedUrl && (
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-emerald-900">
                Video <strong>Trang Sách Kỳ Diệu</strong> đã được xuất thành công và tải về máy của bạn.
              </p>
              <a
                href={exportedUrl}
                download="trang-sach-ky-dieu-chuong-mo-dau.webm"
                className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 whitespace-nowrap shrink-0"
              >
                Tải lại tệp video (.webm)
              </a>
            </div>
          )}
        </div>
      </div>

      {videoBackpackSnapshot && (
        <BoyBackpackModal
          isOpen={videoBackpackOpen}
          onClose={() => setVideoBackpackOpen(false)}
          gold={videoBackpackSnapshot.gold}
          collectedChapterTitle={videoBackpackSnapshot.collectedChapterTitle}
          knowledgePercent={videoBackpackSnapshot.knowledgePercent}
          playerName={playerName}
          ch2Outfit={ch2Outfit}
          items={videoBackpackSnapshot.items}
          contextLabel={activeBeat.chapterTitle}
        />
      )}

      {reviewLetterModal && (() => {
        const reviewLetter = SECRET_LETTER_CARDS.find((l) => l.id === reviewLetterModal.id);
        if (!reviewLetter) return null;
        return (
          <SecretLetterInfographicModal
            letter={reviewLetter}
            visualMode={reviewVisualMode}
            onChangeVisualMode={setReviewVisualMode}
            unlockedIds={SECRET_LETTER_CARDS.map((l) => l.id)}
            onNavigateLetter={(nextId) =>
              setReviewLetterModal((prev) => (prev ? { ...prev, id: nextId } : null))
            }
            reviewReason={reviewLetterModal.reason || undefined}
            hintFocus={reviewLetterModal.focus}
            closeButtonLabel={reviewLetterModal.reason ? 'Quay lại sửa đáp án' : 'Đóng'}
            onClose={() => setReviewLetterModal(null)}
          />
        );
      })()}
    </section>
  );
};
