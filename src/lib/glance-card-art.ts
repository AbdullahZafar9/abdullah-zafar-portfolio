import { profileHighlights } from "@/data/profile";
import { siteConfig } from "@/data/site";

/**
 * Paints the holographic card faces in the browser from the live theme tokens,
 * so the card stays in the site palette in both light and dark themes. Each
 * face is one plain surface: no frames, borders, or divider lines.
 */

export interface GlanceArtwork {
  front: string;
  back: string;
}

type Rgb = [number, number, number];

interface Palette {
  dark: boolean;
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  foreground: string;
  foregroundSecondary: string;
  muted: string;
  accentText: string;
  accentRgb: Rgb;
  sans: string;
  mono: string;
}

const FACE_WIDTH = 1024;
const FACE_HEIGHT = 1440;
const PHOTO_SRC = "/images/profile/abdullah-zafar.webp";
const LOCATION = "Islamabad, Pakistan";
const PADDING_X = 84;
const PHOTO_HEIGHT = FACE_WIDTH;

let colorProbe: CanvasRenderingContext2D | null | undefined;

function getColorProbe() {
  if (colorProbe === undefined) {
    colorProbe = document.createElement("canvas").getContext("2d");
  }
  return colorProbe;
}

function parseRgb(value: string, fallback: Rgb): Rgb {
  const ctx = getColorProbe();
  if (!ctx) return fallback;
  try {
    ctx.fillStyle = "#000000";
    ctx.fillStyle = value;
    const resolved = ctx.fillStyle;
    if (resolved.startsWith("#")) {
      const n = Number.parseInt(resolved.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
    const parts = resolved.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return fallback;
    return [
      Number(parts[0]) / 255,
      Number(parts[1]) / 255,
      Number(parts[2]) / 255,
    ];
  } catch {
    return fallback;
  }
}

function rgba(rgb: Rgb, alpha = 1) {
  const [r, g, b] = rgb;
  return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${alpha})`;
}

function readPalette(): Palette {
  const computed = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    computed.getPropertyValue(name).trim() || fallback;
  const dark = document.documentElement.classList.contains("dark");

  return {
    dark,
    background: read("--background", dark ? "#060713" : "#f5f2fa"),
    backgroundSecondary: read("--background-secondary", dark ? "#0c0e20" : "#ebe6f5"),
    surface: read("--surface", dark ? "#11142b" : "#ffffff"),
    surfaceElevated: read("--surface-elevated", dark ? "#171b36" : "#ffffff"),
    foreground: read("--foreground", dark ? "#f6f4ff" : "#141126"),
    foregroundSecondary: read("--foreground-secondary", dark ? "#c7c3e2" : "#393553"),
    muted: read("--muted", dark ? "#a6a1c9" : "#565270"),
    accentText: read("--accent-text", dark ? "#c4b5fd" : "#5b21b6"),
    accentRgb: parseRgb(read("--accent", dark ? "#a78bfa" : "#6d28d9"), [0.65, 0.55, 0.98]),
    sans: read("--font-manrope", "sans-serif"),
    mono: read("--font-jetbrains-mono", "monospace"),
  };
}

function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: {
    font: string;
    color: string;
    tracking: number;
    align?: "left" | "right" | "center";
  }
) {
  const { font, color, tracking, align = "left" } = options;
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = "alphabetic";
  const characters = Array.from(text);
  const widths = characters.map((character) => ctx.measureText(character).width);
  const total =
    widths.reduce((sum, width) => sum + width, 0) +
    tracking * Math.max(0, characters.length - 1);
  let cursor =
    align === "right" ? x - total : align === "center" ? x - total / 2 : x;
  characters.forEach((character, index) => {
    ctx.fillText(character, cursor, y);
    cursor += widths[index] + tracking;
  });
  ctx.restore();
  return total;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string
) {
  ctx.save();
  ctx.font = font;
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  ctx.restore();
  return lines;
}

function paintCardBase(ctx: CanvasRenderingContext2D, palette: Palette) {
  const { dark } = palette;
  const gradient = ctx.createLinearGradient(0, 0, FACE_WIDTH, FACE_HEIGHT);
  if (dark) {
    gradient.addColorStop(0, palette.backgroundSecondary);
    gradient.addColorStop(0.5, palette.background);
    gradient.addColorStop(1, palette.backgroundSecondary);
  } else {
    gradient.addColorStop(0, palette.surface);
    gradient.addColorStop(0.55, palette.background);
    gradient.addColorStop(1, palette.backgroundSecondary);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, FACE_WIDTH, FACE_HEIGHT);

  const glow = ctx.createRadialGradient(
    FACE_WIDTH * 0.84,
    FACE_HEIGHT * 0.08,
    0,
    FACE_WIDTH * 0.84,
    FACE_HEIGHT * 0.08,
    720
  );
  glow.addColorStop(0, rgba(palette.accentRgb, dark ? 0.2 : 0.12));
  glow.addColorStop(1, rgba(palette.accentRgb, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, FACE_WIDTH, FACE_HEIGHT);
}

function paintFront(
  ctx: CanvasRenderingContext2D,
  palette: Palette,
  photo: HTMLImageElement | null
) {
  // The card is one plain surface: a full-bleed square photo on top and a
  // dedicated caption area below it for the name and location, with no inset
  // tile, border, divider, or text over the photo.
  paintCardBase(ctx, palette);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, FACE_WIDTH, PHOTO_HEIGHT);
  ctx.clip();
  if (photo) {
    const scale = Math.max(FACE_WIDTH / photo.width, PHOTO_HEIGHT / photo.height);
    const width = photo.width * scale;
    const height = photo.height * scale;
    ctx.drawImage(
      photo,
      (FACE_WIDTH - width) / 2,
      (PHOTO_HEIGHT - height) / 2,
      width,
      height
    );
  } else {
    const initials = siteConfig.name
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2);
    ctx.fillStyle = palette.accentText;
    ctx.font = `600 220px ${palette.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials, FACE_WIDTH / 2, PHOTO_HEIGHT / 2);
  }
  ctx.restore();

  ctx.save();
  ctx.fillStyle = palette.foreground;
  ctx.font = `600 84px ${palette.sans}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(siteConfig.name, PADDING_X, 1216);
  ctx.restore();

  drawTracked(ctx, LOCATION.toUpperCase(), PADDING_X, 1300, {
    font: `500 28px ${palette.mono}`,
    color: palette.muted,
    tracking: 5,
  });
}

function paintBack(ctx: CanvasRenderingContext2D, palette: Palette) {
  paintCardBase(ctx, palette);
  const { mono, sans } = palette;
  const maxTextWidth = FACE_WIDTH - PADDING_X * 2;

  drawTracked(ctx, "AT A GLANCE", PADDING_X, 162, {
    font: `500 34px ${mono}`,
    color: palette.accentText,
    tracking: 8,
  });

  const valueFont = `600 66px ${sans}`;
  const detailFont = `400 46px ${sans}`;
  const valueLineHeight = 78;
  const detailLineHeight = 60;

  const blocks = profileHighlights.map((item, index) => {
    const valueLines = wrapText(ctx, item.value, maxTextWidth, valueFont);
    const detailLines = wrapText(ctx, item.detail, maxTextWidth, detailFont);
    const height =
      64 + valueLines.length * valueLineHeight + 14 + detailLines.length * detailLineHeight;
    return {
      index: String(index + 1).padStart(2, "0"),
      label: item.label.toUpperCase(),
      valueLines,
      detailLines,
      height,
    };
  });

  const top = 238;
  const bottom = FACE_HEIGHT - 72;
  const available = bottom - top;
  const totalHeight = blocks.reduce((sum, block) => sum + block.height, 0);
  const gap =
    blocks.length > 1
      ? Math.min(100, Math.max(52, (available - totalHeight) / (blocks.length - 1)))
      : 0;
  const contentHeight = totalHeight + gap * Math.max(0, blocks.length - 1);
  let cursorY = top + Math.max(0, (available - contentHeight) / 2);

  blocks.forEach((block) => {
    const startY = cursorY;
    drawTracked(ctx, block.index, PADDING_X, startY + 32, {
      font: `500 32px ${mono}`,
      color: palette.accentText,
      tracking: 4,
    });
    drawTracked(ctx, block.label, PADDING_X + 88, startY + 32, {
      font: `500 32px ${mono}`,
      color: palette.muted,
      tracking: 5,
    });

    let y = startY + 64;
    ctx.save();
    ctx.font = valueFont;
    ctx.fillStyle = palette.foreground;
    ctx.textBaseline = "alphabetic";
    block.valueLines.forEach((line) => {
      ctx.fillText(line, PADDING_X, y + 60);
      y += valueLineHeight;
    });
    y += 14;
    ctx.font = detailFont;
    ctx.fillStyle = palette.foregroundSecondary;
    block.detailLines.forEach((line) => {
      ctx.fillText(line, PADDING_X, y + 46);
      y += detailLineHeight;
    });
    ctx.restore();

    cursorY += block.height + gap;
  });
}

function loadPhoto(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = PHOTO_SRC;
  });
}

async function waitForFonts(palette: Palette) {
  if (!("fonts" in document)) return;
  try {
    await Promise.all([
      document.fonts.load(`400 43px ${palette.sans}`),
      document.fonts.load(`500 34px ${palette.mono}`),
      document.fonts.load(`600 60px ${palette.sans}`),
      document.fonts.ready,
    ]);
  } catch {
    // Rendering with available fonts is an acceptable fallback.
  }
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export async function buildGlanceArtwork(): Promise<GlanceArtwork | null> {
  const palette = readPalette();
  const [photo] = await Promise.all([loadPhoto(), waitForFonts(palette)]);
  const frontCanvas = makeCanvas(FACE_WIDTH, FACE_HEIGHT);
  const backCanvas = makeCanvas(FACE_WIDTH, FACE_HEIGHT);
  const frontCtx = frontCanvas.getContext("2d");
  const backCtx = backCanvas.getContext("2d");
  if (!frontCtx || !backCtx) return null;

  paintFront(frontCtx, palette, photo);
  paintBack(backCtx, palette);

  return {
    front: frontCanvas.toDataURL("image/jpeg", 0.92),
    back: backCanvas.toDataURL("image/jpeg", 0.92),
  };
}
