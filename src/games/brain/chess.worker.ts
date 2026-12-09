import { chooseMove, type AiLevel } from './chessAi';

self.onmessage = (e: MessageEvent<{ fen: string; level: AiLevel; id: number }>) => {
  const { fen, level, id } = e.data;
  const move = chooseMove(fen, level);
  (self as unknown as Worker).postMessage({ id, move });
};
