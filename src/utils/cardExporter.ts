// High-resolution 1200x630 PNG New Year 2027 Greeting Card Generator for VNU-AIRC

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function exportAircGreetingCard(
  senderName: string,
  customWish: string
): Promise<void> {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Velvet crimson gradient background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#1B0708');
  bg.addColorStop(0.5, '#4A1514');
  bg.addColorStop(1, '#1A0809');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Radial festive spotlight
  const glow = ctx.createRadialGradient(width * 0.5, height * 0.32, 30, width * 0.5, height * 0.4, 540);
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.24)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative neural-star constellation in corners
  ctx.strokeStyle = 'rgba(243, 220, 155, 0.16)';
  ctx.lineWidth = 1;
  const points = [
    [90, 95], [175, 130], [120, 210], [220, 180],
    [1110, 95], [1025, 135], [1085, 215], [980, 185],
    [100, 520], [190, 495], [1095, 520], [1005, 495],
  ];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i][0] - points[j][0];
      const dy = points[i][1] - points[j][1];
      if (Math.hypot(dx, dy) < 130) {
        ctx.beginPath();
        ctx.moveTo(points[i][0], points[i][1]);
        ctx.lineTo(points[j][0], points[j][1]);
        ctx.stroke();
      }
    }
  }
  ctx.fillStyle = '#F3DC9B';
  for (const [x, y] of points) {
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Double gold borders
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.72)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, width - 48, height - 48);
  ctx.strokeStyle = 'rgba(243, 220, 155, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Ivory medallion for official AIRC logo
  const cx = width / 2;
  const logoY = 124;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, logoY, 54, 0, Math.PI * 2);
  ctx.fillStyle = '#FAF6F0';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#D4AF37';
  ctx.stroke();
  ctx.restore();

  const logo = await loadImage('./images/logo-airc.png');
  if (logo) {
    ctx.drawImage(logo, cx - 42, logoY - 42, 84, 84);
  } else {
    ctx.fillStyle = '#7F2B28';
    ctx.font = 'bold 24px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AIRC', cx, logoY + 8);
  }

  // Top subtitle
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F3DC9B';
  ctx.font = '600 16px "Be Vietnam Pro", sans-serif';
  ctx.fillText('XUÂN ĐINH MÙI 2027  •  20 NĂM HÌNH THÀNH & PHÁT TRIỂN (2007 – 2027)', cx, 212);

  // Main greeting title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 46px "Playfair Display", Georgia, serif';
  ctx.fillText('Chúc Mừng Năm Mới 2027', cx, 272);

  // Center name
  ctx.fillStyle = '#D4AF37';
  ctx.font = '600 20px "Be Vietnam Pro", sans-serif';
  ctx.fillText('TRUNG TÂM NGHIÊN CỨU TIÊN TIẾN QUỐC TẾ VỀ TRÍ TUỆ NHÂN TẠO ỨNG DỤNG — VNU-AIRC', cx, 314);

  // Divider
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 180, 342);
  ctx.lineTo(cx + 180, 342);
  ctx.stroke();

  // Custom wish body
  const safeWish =
    customWish.trim() ||
    'Kính chúc Thầy Cô, các nhà khoa học, kỹ sư và đại gia đình VNU-AIRC một năm mới Đinh Mùi 2027 An Khang – Thịnh Vượng – Bứt Phá vươn tầm quốc tế!';
  ctx.fillStyle = '#FAF6F0';
  ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
  const lines = wrapText(ctx, `“${safeWish}”`, 900);
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, 392 + idx * 36);
  });

  // Sender signature
  const safeSender = senderName.trim() || 'Thành viên Đại gia đình VNU-AIRC';
  ctx.fillStyle = '#F3DC9B';
  ctx.font = '600 18px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`— ${safeSender} —`, cx, 554);

  // Footer
  ctx.fillStyle = 'rgba(250, 246, 240, 0.6)';
  ctx.font = '400 13px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Viện Công nghệ Thông tin (VNU-ITI) • Đại học Quốc gia Hà Nội • KEY TO SUCCESS', cx, 586);

  // Download PNG
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = 'Thiep-Chuc-Tet-2027-VNU-AIRC.png';
  link.href = dataUrl;
  link.click();
}
