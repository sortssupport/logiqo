import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { paintScene, randomEdges, renderPiece, SCENES, type SceneId } from './jigsawArt';
import './jigsaw.css';

const IMG_W = 600, IMG_H = 400;
const GRIDS: Record<number, [number, number]> = { 12: [3, 4], 24: [4, 6], 48: [6, 8], 100: [10, 10] }; // rows, cols
type Piece = { id: number; r: number; c: number; x: number; y: number; rot: number; locked: boolean; z: number; url: string; w: number; h: number; m: number };

function layout(portrait: boolean) {
  return portrait ? { AW: 680, AH: 1000, FX: 40, FY: 30 } : { AW: 1100, AH: 640, FX: 250, FY: 30 };
}

export default function Jigsaw() {
  const [scene, setScene] = useState<SceneId>('mountains');
  const [count, setCount] = useState(24);
  const [rotate, setRotate] = useState(false);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [preview, setPreview] = useState(true);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const [portrait, setPortrait] = useState(false);
  const [scale, setScale] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const zTop = useRef(1);
  const drag = useRef<null | { id: number; ox: number; oy: number; sx: number; sy: number; moved: boolean; el: HTMLElement }>(null);
  const [secs, resetSecs] = useStopwatch(started && !done);
  const L = layout(portrait);
  const imgUrl = useMemo(() => (typeof document !== 'undefined' ? paintScene(scene, IMG_W, IMG_H).toDataURL() : ''), [scene]);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const p = w < 640;
      setPortrait(p);
      setScale(w / layout(p).AW);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const build = () => {
    const [rows, cols] = GRIDS[count];
    const img = paintScene(scene, IMG_W, IMG_H);
    const edges = randomEdges(rows, cols);
    const { AW, AH, FX, FY } = layout(portrait);
    const list: Piece[] = [];
    let id = 0;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const p = renderPiece(img, r, c, rows, cols, edges);
        // scatter outside the frame where possible
        let x = 0, y = 0;
        for (let tries = 0; tries < 25; tries++) {
          x = Math.random() * (AW - p.w);
          y = Math.random() * (AH - p.h);
          const insideFrame = x + p.w > FX && x < FX + IMG_W && y + p.h > FY && y < FY + IMG_H;
          if (!insideFrame) break;
        }
        list.push({ id: id++, r, c, x, y, rot: rotate ? [90, 180, 270][Math.floor(Math.random() * 3)] : 0, locked: false, z: id, url: p.url, w: p.w, h: p.h, m: p.m });
      }
    zTop.current = list.length + 1;
    setPieces(list);
    setDone(false);
    setStarted(true);
    resetSecs();
  };

  // rebuild when settings change
  useEffect(() => {
    if (started) build();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, count, rotate, portrait]);

  const target = (p: Piece) => {
    const [rows, cols] = GRIDS[count];
    const pw = IMG_W / cols, ph = IMG_H / rows;
    return { x: L.FX + p.c * pw - p.m, y: L.FY + p.r * ph - p.m };
  };

  const onDown = (e: React.PointerEvent, p: Piece) => {
    if (p.locked || done) return;
    e.preventDefault();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    zTop.current++;
    el.style.zIndex = String(zTop.current);
    drag.current = { id: p.id, ox: p.x, oy: p.y, sx: e.clientX, sy: e.clientY, moved: false, el };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.sx) / scale, dy = (e.clientY - d.sy) / scale;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    d.el.style.left = `${(d.ox + dx) * scale}px`;
    d.el.style.top = `${(d.oy + dy) * scale}px`;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const dx = (e.clientX - d.sx) / scale, dy = (e.clientY - d.sy) / scale;
    {
      const next = pieces.map((p) => {
        if (p.id !== d.id) return p;
        let np = { ...p, z: zTop.current };
        if (!d.moved) {
          if (rotate) np.rot = (np.rot + 90) % 360;
        } else {
          np.x = Math.max(-p.w / 2, Math.min(L.AW - p.w / 2, p.x + dx));
          np.y = Math.max(-p.h / 2, Math.min(L.AH - p.h / 2, p.y + dy));
        }
        const t = target(np);
        const snapDist = Math.max(14, (IMG_W / GRIDS[count][1]) * 0.22);
        if (np.rot === 0 && Math.hypot(np.x - t.x, np.y - t.y) < snapDist) {
          np = { ...np, x: t.x, y: t.y, locked: true, z: 0 };
          sfx.pop();
        } else if (d.moved) sfx.click();
        return np;
      });
      setPieces(next);
      if (next.every((p) => p.locked)) {
        setDone(true);
        sfx.win();
      }
    }
  };

  const placed = pieces.filter((p) => p.locked).length;
  return (
    <GameShell
      title="Jigsaw Puzzle"
      sound
      width="wide"
      stats={[
        { label: 'Placed', value: `${placed}/${pieces.length || count}`, tone: 'accent' },
        { label: 'Time', value: formatTime(secs) },
      ]}
      toolbar={
        <>
          <Segmented label="Pieces" options={[12, 24, 48, 100] as const} value={count} onChange={setCount} />
          <Segmented label="Rotation" options={[{ value: 0, label: 'Off' }, { value: 1, label: 'On' }]} value={rotate ? 1 : 0} onChange={(v) => setRotate(!!v)} />
          <Button onClick={() => setPreview((p) => !p)}>{preview ? '🙈 Hide guide' : '👁 Show guide'}</Button>
          <Button variant="primary" onClick={build} style={{ marginLeft: 'auto' }}>
            {started ? '↻ Restart' : '▶ Start'}
          </Button>
        </>
      }
      instructions={
        <ul>
          <li>Pick a picture and a piece count (12, 24, 48 or 100), then press <b>Start</b>.</li>
          <li>Drag pieces with the mouse or your finger. Drop a piece close to its correct spot and it snaps into place and locks.</li>
          <li>With <b>Rotation</b> on, pieces start turned; click or tap a piece (without dragging) to rotate it 90°. A piece only snaps when it is upright.</li>
          <li>The faint guide image inside the frame and the thumbnail help you — hide the guide for more challenge.</li>
          <li>The puzzle is complete when every piece is placed.</li>
        </ul>
      }
    >
      <div className="jig-pictures">
        {SCENES.map((s) => (
          <button key={s.id} className={`jig-thumb ${scene === s.id ? 'active' : ''}`} onClick={() => setScene(s.id)} title={s.name}>
            <SceneThumb id={s.id} />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div ref={wrapRef} className="jig-wrap" style={{ height: L.AH * scale }} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <div className="jig-frame" style={{ left: L.FX * scale, top: L.FY * scale, width: IMG_W * scale, height: IMG_H * scale, backgroundImage: preview ? `url(${imgUrl})` : undefined }} />
        {pieces.map((p) => (
          <img
            key={p.id}
            src={p.url}
            alt=""
            draggable={false}
            className={`jig-piece ${p.locked ? 'locked' : ''}`}
            style={{ left: p.x * scale, top: p.y * scale, width: p.w * scale, height: p.h * scale, transform: `rotate(${p.rot}deg)`, zIndex: p.locked ? 1 : p.z + 2 }}
            onPointerDown={(e) => onDown(e, p)}
          />
        ))}
        {!started && (
          <Overlay title="🧩 Jigsaw Puzzle" subtitle={`${SCENES.find((s) => s.id === scene)!.name} · ${count} pieces${rotate ? ' · rotation on' : ''}`}>
            <Button variant="primary" size="lg" onClick={build}>Start puzzle</Button>
          </Overlay>
        )}
        {done && (
          <Overlay title="🎉 Puzzle complete!" subtitle={`${count} pieces in ${formatTime(secs)}`}>
            <Button variant="primary" onClick={build}>Play again</Button>
            <Button onClick={() => { const i = SCENES.findIndex((s) => s.id === scene); setScene(SCENES[(i + 1) % SCENES.length].id); }}>Next picture →</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}

function SceneThumb({ id }: { id: SceneId }) {
  const url = useMemo(() => paintScene(id, 150, 100).toDataURL(), [id]);
  return <img src={url} alt="" />;
}
