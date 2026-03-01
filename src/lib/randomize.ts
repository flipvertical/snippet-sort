export interface BlockPosition {
  id: number;
  x: number;
  y: number;
}

const BLOCK_WIDTH = 300;
const BLOCK_HEIGHT = 130;
const PADDING = 30;

export function randomizePositions(
  blockIds: number[],
  canvasWidth = 3000,
  canvasHeight = 2000
): BlockPosition[] {
  const count = blockIds.length;
  if (count === 0) return [];

  const cols = Math.ceil(Math.sqrt(count * (canvasWidth / canvasHeight)));
  const rows = Math.ceil(count / cols);

  const cellW = canvasWidth / cols;
  const cellH = canvasHeight / rows;

  // Shuffle order
  const shuffled = [...blockIds].sort(() => Math.random() - 0.5);

  return shuffled.map((id, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    const centerX = col * cellW + cellW / 2;
    const centerY = row * cellH + cellH / 2;

    const maxJitterX = (cellW - BLOCK_WIDTH - PADDING) / 2;
    const maxJitterY = (cellH - BLOCK_HEIGHT - PADDING) / 2;

    const jitterX = maxJitterX > 0 ? (Math.random() - 0.5) * 2 * maxJitterX : 0;
    const jitterY = maxJitterY > 0 ? (Math.random() - 0.5) * 2 * maxJitterY : 0;

    const x = Math.max(PADDING, centerX - BLOCK_WIDTH / 2 + jitterX);
    const y = Math.max(PADDING, centerY - BLOCK_HEIGHT / 2 + jitterY);

    return { id, x, y };
  });
}
