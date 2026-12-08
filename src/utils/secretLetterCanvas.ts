export type SecretLetterIndex = 0 | 1 | 2 | 3 | 4;

/**
 * Renders a crisp 60fps 2D Canvas chemistry mini-video demonstration for Mật Thư 1..5
 * inside a rectangular viewport (x, y, w, h). Used seamlessly in both StoryVideoStudio
 * (including WebM video export) and AcidKingdomAdventure's interactive Secret Letter modal.
 */
export function drawSecretLetterAnimation(
  ctx: CanvasRenderingContext2D,
  letterIdx: SecretLetterIndex,
  x: number,
  y: number,
  w: number,
  h: number,
  t: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  // Warm parchment / laboratory backdrop filling the entire target viewport
  if (letterIdx === 2) {
    // Dark metallic industrial lab frame for Mật Thư 3
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    const gridStep = Math.max(28, w / 12);
    for (let gx = x + gridStep; gx < x + w; gx += gridStep) {
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
  } else {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, '#FFFBEB');
    grad.addColorStop(1, '#FEF3C7');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
  }

  // Subtle corner frame ornament along full viewport edges
  ctx.strokeStyle =
    letterIdx === 0
      ? '#10B981'
      : letterIdx === 1
      ? '#0EA5E9'
      : letterIdx === 2
      ? '#EF4444'
      : letterIdx === 3
      ? '#A855F7'
      : '#F59E0B';
  ctx.lineWidth = Math.max(2, Math.min(4, w / 160));
  const pad = Math.max(6, Math.round(w * 0.018));
  ctx.strokeRect(x + pad, y + pad, w - pad * 2, h - pad * 2);

  // Proportionally scale the crisp 280x210 illustration stage to fill the enlarged viewport!
  const baseW = 280;
  const baseH = 210;
  const scale = Math.min(w / baseW, h / baseH);
  const offsetX = x + (w - baseW * scale) / 2;
  const offsetY = y + (h - baseH * scale) / 2;
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  // Use normalized local stage coordinates (0, 0, 280, 210)
  x = 0;
  y = 0;
  w = baseW;
  h = baseH;

  // =========================================================================
  // MẬT THƯ 1: Lemon + Vinegar dripping into water & splitting into H⁺ orbs
  // =========================================================================
  if (letterIdx === 0) {
    // Title pill
    ctx.fillStyle = 'rgba(6, 95, 70, 0.9)';
    ctx.fillRect(x + 14, y + 14, w - 28, 22);
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#ECFDF5';
    ctx.textAlign = 'center';
    ctx.fillText('MINH HỌA: VỊ CHUA TỰ NHIÊN & PHÂN LẬP H⁺', x + w / 2, y + 29);

    // Sliced lemon (left top)
    const lemX = x + w * 0.25;
    const lemY = y + h * 0.34;
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(lemX, lemY, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#CA8A04';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(lemX, lemY, 18, 0, Math.PI * 2);
    ctx.fill();
    // Leaf
    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.ellipse(lemX + 18, lemY - 20, 9, 4.5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#854D0E';
    ctx.fillText('Chanh (Citric)', lemX, lemY + 38);

    // Vinegar bottle (right top)
    const vinX = x + w * 0.75;
    const vinY = y + h * 0.34;
    ctx.fillStyle = '#D97706';
    ctx.fillRect(vinX - 15, vinY - 12, 30, 32);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(vinX - 11, vinY - 6, 22, 22);
    ctx.fillStyle = '#92400E';
    ctx.fillRect(vinX - 7, vinY - 24, 14, 12);
    ctx.fillStyle = '#78350F';
    ctx.fillRect(vinX - 5, vinY - 29, 10, 6);
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#78350F';
    ctx.fillText('Giấm (Acetic)', vinX, vinY + 36);

    // Falling drops from Lemon & Vinegar into central Beaker
    const dropCycle = (t * 1.1) % 1;
    const dropY = y + h * 0.45 + dropCycle * (h * 0.22);
    ctx.fillStyle = '#EAB308';
    ctx.beginPath();
    ctx.arc(lemX + 18 * dropCycle, dropY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.arc(vinX - 18 * dropCycle, dropY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Central Beaker with Water & Dissociating H+ Cation Orbs
    const bkX = x + w * 0.5;
    const bkY = y + h * 0.77;
    const bkW = w * 0.44;
    const bkH = h * 0.3;
    ctx.fillStyle = 'rgba(186, 230, 253, 0.65)';
    ctx.fillRect(bkX - bkW / 2, bkY - bkH / 2 + 12, bkW, bkH - 12);
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bkX - bkW / 2, bkY - bkH / 2, bkW, bkH);

    // Glowing H+ orbs bouncing and rising gently inside & above solution
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.65 + i * 0.19) % 1;
      const ox = bkX - bkW * 0.34 + ((i * 23) % (bkW * 0.68)) + Math.sin(t * 3 + i) * 5;
      const oy = bkY + bkH * 0.25 - p * (bkH * 0.95);
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(ox, oy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText('H⁺', ox, oy + 3.5);
    }
  }

  // =========================================================================
  // MẬT THƯ 2: Three Test Tubes actively dissociating HCl, HNO3, H2SO4
  // =========================================================================
  if (letterIdx === 1) {
    ctx.fillStyle = 'rgba(3, 105, 161, 0.92)';
    ctx.fillRect(x + 14, y + 14, w - 28, 22);
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#F0F9FF';
    ctx.textAlign = 'center';
    ctx.fillText('SƠ ĐỒ PHÂN LẬP ION TRONG DUNG DỊCH', x + w / 2, y + 29);

    const tubes = [
      { label: 'HCl', anion: 'Cl⁻', color: '#38BDF8', anionCol: '#10B981', hCount: 1 },
      { label: 'HNO₃', anion: 'NO₃⁻', color: '#818CF8', anionCol: '#6366F1', hCount: 1 },
      { label: 'H₂SO₄', anion: 'SO₄²⁻', color: '#C084FC', anionCol: '#A855F7', hCount: 2 },
    ];

    // Wooden rack bar
    ctx.fillStyle = '#78350F';
    ctx.fillRect(x + 24, y + h * 0.63, w - 48, 10);
    ctx.fillRect(x + 28, y + h * 0.85, w - 56, 8);

    tubes.forEach((tube, idx) => {
      const tx = x + w * (0.22 + idx * 0.28);
      const tyTop = y + h * 0.34;
      const tyBot = y + h * 0.82;
      const tw = 34;

      // Liquid inside tube
      ctx.fillStyle = tube.color;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(tx - tw / 2 + 2, tyTop + 26, tw - 4, tyBot - tyTop - 28);
      ctx.globalAlpha = 1;

      // Glass tube outline
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(tx - tw / 2, tyTop, tw, tyBot - tyTop);
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(tx - tw / 2 - 4, tyTop - 4, tw + 8, 6);

      // Rising H+ glowing orbs & H2 bubbles
      for (let b = 0; b < 3; b++) {
        const bp = (t * 0.8 + b * 0.33 + idx * 0.2) % 1;
        const bx = tx + Math.sin(t * 4 + b + idx) * 8;
        const by = tyBot - 16 - bp * (tyBot - tyTop - 6);
        ctx.fillStyle = '#06B6D4';
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 8px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText('H⁺', bx, by + 3);
      }

      // Floating anion crystal near bottom
      const bobAn = Math.sin(t * 3 + idx) * 3;
      ctx.fillStyle = tube.anionCol;
      ctx.fillRect(tx - 15, tyBot - 26 + bobAn, 30, 17);
      ctx.font = '700 9px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(tube.anion, tx, tyBot - 14 + bobAn);

      // Tube name below rack
      ctx.font = '700 12px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#0F172A';
      ctx.fillText(tube.label, tx, y + h - 10);
    });
  }

  // =========================================================================
  // MẬT THƯ 3: Dropper turning Purple Litmus RED + Metal fizzing H₂↑
  // =========================================================================
  if (letterIdx === 2) {
    ctx.fillStyle = 'rgba(185, 28, 28, 0.92)';
    ctx.fillRect(x + 14, y + 14, w - 28, 22);
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#FEF2F2';
    ctx.textAlign = 'center';
    ctx.fillText('THÍ NGHIỆM: QUỲ TÍM HÓA ĐỎ & KIM LOẠI + H₂↑', x + w / 2, y + 29);

    // LEFT SIDE: Litmus paper reaction
    const lx = x + w * 0.26;
    const ly = y + h * 0.72;
    const cycle = (t * 0.42) % 1; // 0..0.35 drop falling, 0.35..1 spreading red

    // Dropper tip
    ctx.fillStyle = '#94A3B8';
    ctx.beginPath();
    ctx.moveTo(lx - 7, y + 48);
    ctx.lineTo(lx + 7, y + 48);
    ctx.lineTo(lx, y + 72);
    ctx.closePath();
    ctx.fill();

    if (cycle < 0.4) {
      const dp = cycle / 0.4;
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(lx, y + 74 + dp * (ly - y - 82), 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Porcelain dish
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 10, 44, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Purple litmus strip turning progressively bright RED from center!
    const stripW = 58;
    const stripH = 14;
    ctx.fillStyle = '#9333EA';
    ctx.fillRect(lx - stripW / 2, ly - stripH / 2, stripW, stripH);

    const redSpread = cycle >= 0.35 ? Math.min(1, (cycle - 0.35) / 0.45) : 0;
    if (redSpread > 0) {
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(
        lx - (stripW * redSpread) / 2,
        ly - stripH / 2,
        stripW * redSpread,
        stripH
      );
    }
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#FCA5A5';
    ctx.fillText('Quỳ tím → ĐỎ', lx, y + h - 14);

    // Divider line
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y + 46);
    ctx.lineTo(x + w * 0.5, y + h - 14);
    ctx.stroke();

    // RIGHT SIDE: Zinc / Mg strip in Acid tube fizzing H2↑ bubbles!
    const rx = x + w * 0.74;
    const rtTop = y + h * 0.3;
    const rtBot = y + h * 0.82;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(rx - 22, rtTop + 20, 44, rtBot - rtTop - 22);
    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(rx - 22, rtTop, 44, rtBot - rtTop);

    // Metal strip (Zn / Mg)
    ctx.fillStyle = '#CBD5E1';
    ctx.save();
    ctx.translate(rx, rtBot - 28);
    ctx.rotate(-0.22);
    ctx.fillRect(-5, -24, 10, 42);
    ctx.restore();

    // Vigorous rising H2 gas bubbles
    for (let b = 0; b < 9; b++) {
      const bp = (t * 1.15 + b * 0.14) % 1;
      const bx = rx + Math.sin(t * 7 + b * 2) * 12;
      const by = rtBot - 18 - bp * (rtBot - rtTop + 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 1 - bp * 0.65;
      ctx.beginPath();
      ctx.arc(bx, by, 2.5 + (b % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#7DD3FC';
    ctx.fillText('Zn/Mg + HCl → H₂↑', rx, y + h - 14);
  }

  // =========================================================================
  // MẬT THƯ 4: H2SO4 Industrial Gears + Human Stomach HCl Digestion
  // =========================================================================
  if (letterIdx === 3) {
    ctx.fillStyle = 'rgba(126, 34, 206, 0.92)';
    ctx.fillRect(x + 14, y + 14, w - 28, 22);
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#FAF5FF';
    ctx.textAlign = 'center';
    ctx.fillText('CÔNG NGHIỆP H₂SO₄ & SINH HỌC DẠ DÀY HCl', x + w / 2, y + 29);

    // LEFT: Spinning Industrial Gear + Golden H2SO4 Flask
    const gx = x + w * 0.25;
    const gy = y + h * 0.56;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(t * 1.4);
    ctx.fillStyle = '#64748B';
    for (let tooth = 0; tooth < 8; tooth++) {
      ctx.save();
      ctx.rotate((tooth * Math.PI) / 4);
      ctx.fillRect(-5, -34, 10, 12);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#7C2D12';
    ctx.fillText('H₂SO₄ Vua hóa chất', gx, y + h - 14);

    // RIGHT: Glowing Stomach shape with pulsing HCl waves
    const sx = x + w * 0.72;
    const sy = y + h * 0.56;
    ctx.fillStyle = '#FDA4AF';
    ctx.strokeStyle = '#BE123C';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 36, 26, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Blue digestive HCl sparkles inside stomach
    for (let p = 0; p < 5; p++) {
      const px = sx - 16 + p * 8;
      const py = sy + Math.sin(t * 5 + p) * 6;
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#0369A1';
    ctx.fillText('HCl', sx, sy - 6);
    ctx.fillStyle = '#881337';
    ctx.fillText('Dạ dày tiêu hóa', sx, y + h - 14);

    // Center caution triangle
    const cx = x + w * 0.5;
    const cy = y + h * 0.56;
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 18);
    ctx.lineTo(cx - 17, cy + 14);
    ctx.lineTo(cx + 17, cy + 14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = '700 14px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#0F172A';
    ctx.fillText('!', cx, cy + 10);
  }

  // =========================================================================
  // MẬT THƯ 5: Copper Kettle descaling CaCO3 + Protective Glove & Safe Pouring
  // =========================================================================
  if (letterIdx === 4) {
    ctx.fillStyle = 'rgba(180, 83, 9, 0.94)';
    ctx.fillRect(x + 14, y + 14, w - 28, 22);
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#FEF3C7';
    ctx.textAlign = 'center';
    ctx.fillText('GIẤM TẨY CẶN CaCO₃ & QUY TẮC AN TOÀN', x + w / 2, y + 29);

    // Animated Vinegar pouring into Kettle dissolving white CaCO3 scale
    const kx = x + w * 0.28;
    const ky = y + h * 0.64;
    const cleanCycle = (t * 0.35) % 1; // scale shrinks from 1 -> 0.05!
    const scaleThickness = Math.max(2, (1 - cleanCycle) * 14);

    // Copper kettle body
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(kx - 30, ky - 24, 60, 48);
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(kx - 30, ky - 24, 60, 48);

    // White CaCO3 crust dissolving at bottom
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(kx - 26, ky + 22 - scaleThickness, 52, scaleThickness);

    // Fizzing CO2 bubbles rising
    for (let b = 0; b < 7; b++) {
      const bp = (t * 1.3 + b * 0.18) % 1;
      const bx = kx - 18 + b * 6;
      const by = ky + 14 - bp * 46;
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 1 - bp * 0.6;
      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#7C2D12';
    ctx.fillText('Giấm tan cặn CaCO₃', kx, y + h - 14);

    // RIGHT: Safe slow drop of acid into water beaker + Blue Safety Glove
    const sx = x + w * 0.74;
    const sy = y + h * 0.68;
    ctx.fillStyle = 'rgba(186, 230, 253, 0.7)';
    ctx.fillRect(sx - 24, sy - 8, 48, 28);
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx - 24, sy - 20, 48, 40);

    // Slow acid drop falling safely into water
    const dropP = (t * 0.9) % 1;
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(sx, y + 54 + dropP * (sy - y - 60), 4, 0, Math.PI * 2);
    ctx.fill();

    // Blue Safety Glove badge
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(sx - 20, y + 44, 16, 14);
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#0F172A';
    ctx.fillText('Rót acid → nước', sx, y + h - 14);
  }

  ctx.restore();
}
