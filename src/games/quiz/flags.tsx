/**
 * Locally drawn SVG flags (no external images). Each flag is built from simple shapes:
 * stripes, crosses, stars, discs and crescents. Proportions follow each flag's
 * official aspect ratio where practical; national coats of arms are omitted, so only
 * countries whose flags are recognisable without arms (or that have a civil flag without them) are included.
 */
import type { ReactNode } from 'react';

export type Continent = 'Europe' | 'Asia' | 'Africa' | 'North America' | 'South America' | 'Oceania';
export type FlagDef = {
  code: string;
  name: string;
  capital: string;
  continent: Continent;
  /** 1 = very well known, 2 = moderately known, 3 = harder */
  tier: 1 | 2 | 3;
  w: number;
  h: number;
  draw: (uid: string) => ReactNode;
};

/* ---------- shape helpers ---------- */
const stripes = (dir: 'h' | 'v', colors: string[], w: number, h: number, weights?: number[]) => {
  const wt = weights ?? colors.map(() => 1);
  const total = wt.reduce((a, b) => a + b, 0);
  let acc = 0;
  return colors.map((c, i) => {
    const start = (acc / total) * (dir === 'h' ? h : w);
    acc += wt[i];
    const size = (wt[i] / total) * (dir === 'h' ? h : w);
    return dir === 'h' ? (
      <rect key={`s${i}`} x={0} y={start} width={w} height={size + 0.02} fill={c} />
    ) : (
      <rect key={`s${i}`} x={start} y={0} width={size + 0.02} height={h} fill={c} />
    );
  });
};
const H = (colors: string[], w: number, h: number, weights?: number[]) => stripes('h', colors, w, h, weights);
const V = (colors: string[], w: number, h: number, weights?: number[]) => stripes('v', colors, w, h, weights);
const R = (x: number, y: number, w: number, h: number, fill: string, key?: string) => <rect key={key} x={x} y={y} width={w} height={h} fill={fill} />;

function starPoints(cx: number, cy: number, r: number, n = 5, rot = 0, inner = 0.382) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = ((-90 + rot) * Math.PI) / 180 + (i * Math.PI) / n;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(3)},${(cy + rr * Math.sin(a)).toFixed(3)}`);
  }
  return pts.join(' ');
}
const Star = (cx: number, cy: number, r: number, fill: string, opts: { n?: number; rot?: number; inner?: number; key?: string; stroke?: string; sw?: number } = {}) => (
  <polygon key={opts.key} points={starPoints(cx, cy, r, opts.n ?? 5, opts.rot ?? 0, opts.inner ?? (opts.n === 7 ? 0.44 : 0.382))} fill={fill} stroke={opts.stroke} strokeWidth={opts.sw} />
);
/** Five-pointed star drawn as interlaced lines ({5/2} pentagram outline). */
const Pentagram = (cx: number, cy: number, r: number, color: string, sw: number) => {
  const p = [0, 2, 4, 1, 3].map((k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    return `${(cx + r * Math.cos(a)).toFixed(3)},${(cy + r * Math.sin(a)).toFixed(3)}`;
  });
  return <polygon points={p.join(' ')} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="miter" />;
};
const Disc = (cx: number, cy: number, r: number, fill: string, key?: string) => <circle key={key} cx={cx} cy={cy} r={r} fill={fill} />;
/** Crescent: disc (cx,cy,r) with a disc (ix,iy,ir) cut out. */
const Crescent = (uid: string, cx: number, cy: number, r: number, ix: number, iy: number, ir: number, fill: string) => (
  <g>
    <defs>
      <mask id={`${uid}-cr`}>
        <rect x={cx - r - 1} y={cy - r - 1} width={2 * r + 2} height={2 * r + 2} fill="#fff" />
        <circle cx={ix} cy={iy} r={ir} fill="#000" />
      </mask>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={fill} mask={`url(#${uid}-cr)`} />
  </g>
);
const Tri = (pts: [number, number][], fill: string, key?: string) => <polygon key={key} points={pts.map((p) => p.join(',')).join(' ')} fill={fill} />;

/** Nordic cross: bars [x0,x1] and [y0,y1] across the whole flag. */
const Nordic = (w: number, h: number, bg: string, x0: number, x1: number, y0: number, y1: number, col: string, inner?: [number, number, number, number, string]) => (
  <>
    {R(0, 0, w, h, bg)}
    {R(x0, 0, x1 - x0, h, col)}
    {R(0, y0, w, y1 - y0, col)}
    {inner && R(inner[0], 0, inner[1] - inner[0], h, inner[4])}
    {inner && R(0, inner[2], w, inner[3] - inner[2], inner[4])}
  </>
);

/** Union Flag drawn in a 60×30 box, placed at (x, y) with size (w, h). */
const UnionJack = (uid: string, x = 0, y = 0, w = 60, h = 30) => (
  <svg x={x} y={y} width={w} height={h} viewBox="0 0 60 30" preserveAspectRatio="none">
    <defs>
      <clipPath id={`${uid}-uj`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
    </defs>
    <rect width="60" height="30" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${uid}-uj)`} stroke="#C8102E" strokeWidth="4" />
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
  </svg>
);

const MAPLE =
  'M4890 4430l-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z';

function usStars() {
  const out: ReactNode[] = [];
  const Hs = 8.233;
  for (let row = 0; row < 9; row++) {
    const n = row % 2 === 0 ? 6 : 5;
    for (let k = 0; k < n; k++) {
      const x = row % 2 === 0 ? Hs * (1 + 2 * k) : Hs * (2 + 2 * k);
      out.push(Star(x, 7 * (row + 1), 4, '#fff', { key: `${row}-${k}` }));
    }
  }
  return out;
}

/* ---------- flag list ---------- */
export const FLAGS: FlagDef[] = [
  // Europe
  { code: 'fr', name: 'France', capital: 'Paris', continent: 'Europe', tier: 1, w: 30, h: 20, draw: () => V(['#0055A4', '#FFFFFF', '#EF4135'], 30, 20) },
  { code: 'it', name: 'Italy', capital: 'Rome', continent: 'Europe', tier: 1, w: 30, h: 20, draw: () => V(['#009246', '#FFFFFF', '#CE2B37'], 30, 20) },
  { code: 'ie', name: 'Ireland', capital: 'Dublin', continent: 'Europe', tier: 2, w: 30, h: 15, draw: () => V(['#169B62', '#FFFFFF', '#FF883E'], 30, 15) },
  { code: 'be', name: 'Belgium', capital: 'Brussels', continent: 'Europe', tier: 2, w: 30, h: 26, draw: () => V(['#000000', '#FDDA24', '#EF3340'], 30, 26) },
  { code: 'ro', name: 'Romania', capital: 'Bucharest', continent: 'Europe', tier: 3, w: 30, h: 20, draw: () => V(['#002B7F', '#FCD116', '#CE1126'], 30, 20) },
  { code: 'de', name: 'Germany', capital: 'Berlin', continent: 'Europe', tier: 1, w: 30, h: 18, draw: () => H(['#000000', '#DD0000', '#FFCE00'], 30, 18) },
  { code: 'nl', name: 'Netherlands', capital: 'Amsterdam', continent: 'Europe', tier: 2, w: 30, h: 20, draw: () => H(['#AE1C28', '#FFFFFF', '#21468B'], 30, 20) },
  { code: 'ru', name: 'Russia', capital: 'Moscow', continent: 'Europe', tier: 1, w: 30, h: 20, draw: () => H(['#FFFFFF', '#0039A6', '#D52B1E'], 30, 20) },
  { code: 'at', name: 'Austria', capital: 'Vienna', continent: 'Europe', tier: 2, w: 30, h: 20, draw: () => H(['#ED2939', '#FFFFFF', '#ED2939'], 30, 20) },
  { code: 'hu', name: 'Hungary', capital: 'Budapest', continent: 'Europe', tier: 3, w: 30, h: 15, draw: () => H(['#CE2939', '#FFFFFF', '#477050'], 30, 15) },
  { code: 'bg', name: 'Bulgaria', capital: 'Sofia', continent: 'Europe', tier: 3, w: 30, h: 18, draw: () => H(['#FFFFFF', '#00966E', '#D62612'], 30, 18) },
  { code: 'lt', name: 'Lithuania', capital: 'Vilnius', continent: 'Europe', tier: 3, w: 30, h: 18, draw: () => H(['#FDB913', '#006A44', '#C1272D'], 30, 18) },
  { code: 'ee', name: 'Estonia', capital: 'Tallinn', continent: 'Europe', tier: 3, w: 33, h: 21, draw: () => H(['#0072CE', '#000000', '#FFFFFF'], 33, 21) },
  { code: 'lv', name: 'Latvia', capital: 'Riga', continent: 'Europe', tier: 3, w: 30, h: 15, draw: () => H(['#9E3039', '#FFFFFF', '#9E3039'], 30, 15, [2, 1, 2]) },
  { code: 'lu', name: 'Luxembourg', capital: 'Luxembourg City', continent: 'Europe', tier: 3, w: 30, h: 18, draw: () => H(['#EA141D', '#FFFFFF', '#51ADDA'], 30, 18) },
  { code: 'ua', name: 'Ukraine', capital: 'Kyiv', continent: 'Europe', tier: 2, w: 30, h: 20, draw: () => H(['#0057B7', '#FFD700'], 30, 20) },
  { code: 'pl', name: 'Poland', capital: 'Warsaw', continent: 'Europe', tier: 2, w: 32, h: 20, draw: () => H(['#FFFFFF', '#DC143C'], 32, 20) },
  { code: 'es', name: 'Spain', capital: 'Madrid', continent: 'Europe', tier: 1, w: 30, h: 20, draw: () => H(['#AA151B', '#F1BF00', '#AA151B'], 30, 20, [1, 2, 1]) },
  { code: 'se', name: 'Sweden', capital: 'Stockholm', continent: 'Europe', tier: 1, w: 16, h: 10, draw: () => Nordic(16, 10, '#006AA7', 5, 7, 4, 6, '#FECC00') },
  { code: 'dk', name: 'Denmark', capital: 'Copenhagen', continent: 'Europe', tier: 2, w: 37, h: 28, draw: () => Nordic(37, 28, '#C8102E', 12, 16, 12, 16, '#FFFFFF') },
  { code: 'fi', name: 'Finland', capital: 'Helsinki', continent: 'Europe', tier: 2, w: 18, h: 11, draw: () => Nordic(18, 11, '#FFFFFF', 5, 8, 4, 7, '#002F6C') },
  { code: 'no', name: 'Norway', capital: 'Oslo', continent: 'Europe', tier: 2, w: 22, h: 16, draw: () => Nordic(22, 16, '#BA0C2F', 6, 10, 6, 10, '#FFFFFF', [7, 9, 7, 9, '#00205B']) },
  { code: 'is', name: 'Iceland', capital: 'Reykjavík', continent: 'Europe', tier: 3, w: 25, h: 18, draw: () => Nordic(25, 18, '#02529C', 7, 11, 7, 11, '#FFFFFF', [8, 10, 8, 10, '#DC1E35']) },
  {
    code: 'ch', name: 'Switzerland', capital: 'Bern', continent: 'Europe', tier: 1, w: 32, h: 32,
    draw: () => (<>{R(0, 0, 32, 32, '#DA291C')}{R(13, 6, 6, 20, '#FFFFFF')}{R(6, 13, 20, 6, '#FFFFFF')}</>),
  },
  {
    code: 'gr', name: 'Greece', capital: 'Athens', continent: 'Europe', tier: 2, w: 27, h: 18,
    draw: () => (<>{H(['#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF'], 27, 18)}{R(0, 0, 10, 10, '#0D5EAF')}{R(4, 0, 2, 10, '#FFFFFF')}{R(0, 4, 10, 2, '#FFFFFF')}</>),
  },
  { code: 'gb', name: 'United Kingdom', capital: 'London', continent: 'Europe', tier: 1, w: 60, h: 30, draw: (u) => UnionJack(u) },
  {
    code: 'cz', name: 'Czech Republic', capital: 'Prague', continent: 'Europe', tier: 3, w: 30, h: 20,
    draw: () => (<>{H(['#FFFFFF', '#D7141A'], 30, 20)}{Tri([[0, 0], [15, 10], [0, 20]], '#11457E')}</>),
  },
  // Asia
  { code: 'jp', name: 'Japan', capital: 'Tokyo', continent: 'Asia', tier: 1, w: 30, h: 20, draw: () => (<>{R(0, 0, 30, 20, '#FFFFFF')}{Disc(15, 10, 6, '#BC002D')}</>) },
  { code: 'bd', name: 'Bangladesh', capital: 'Dhaka', continent: 'Asia', tier: 2, w: 50, h: 30, draw: () => (<>{R(0, 0, 50, 30, '#006A4E')}{Disc(22.5, 15, 10, '#F42A41')}</>) },
  {
    code: 'in', name: 'India', capital: 'New Delhi', continent: 'Asia', tier: 1, w: 30, h: 20,
    draw: () => (
      <>
        {H(['#FF9933', '#FFFFFF', '#138808'], 30, 20)}
        <circle cx={15} cy={10} r={2.6} fill="none" stroke="#000080" strokeWidth={0.35} />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * Math.PI) / 12;
          return <line key={i} x1={15} y1={10} x2={15 + 2.5 * Math.cos(a)} y2={10 + 2.5 * Math.sin(a)} stroke="#000080" strokeWidth={0.12} />;
        })}
        {Disc(15, 10, 0.5, '#000080')}
      </>
    ),
  },
  { code: 'id', name: 'Indonesia', capital: 'Jakarta', continent: 'Asia', tier: 2, w: 30, h: 20, draw: () => H(['#CE1126', '#FFFFFF'], 30, 20) },
  { code: 'th', name: 'Thailand', capital: 'Bangkok', continent: 'Asia', tier: 2, w: 30, h: 20, draw: () => H(['#A51931', '#F4F5F8', '#2D2A4A', '#F4F5F8', '#A51931'], 30, 20, [1, 1, 2, 1, 1]) },
  { code: 'vn', name: 'Vietnam', capital: 'Hanoi', continent: 'Asia', tier: 2, w: 30, h: 20, draw: () => (<>{R(0, 0, 30, 20, '#DA251D')}{Star(15, 10, 6, '#FFFF00')}</>) },
  {
    code: 'cn', name: 'China', capital: 'Beijing', continent: 'Asia', tier: 1, w: 30, h: 20,
    draw: () => (
      <>
        {R(0, 0, 30, 20, '#EE1C25')}
        {Star(5, 5, 3, '#FFFF00')}
        {Star(10, 2, 1, '#FFFF00', { rot: 23 })}
        {Star(12, 4, 1, '#FFFF00', { rot: 46 })}
        {Star(12, 7, 1, '#FFFF00', { rot: 70 })}
        {Star(10, 9, 1, '#FFFF00', { rot: 21 })}
      </>
    ),
  },
  {
    code: 'pk', name: 'Pakistan', capital: 'Islamabad', continent: 'Asia', tier: 2, w: 30, h: 20,
    draw: (u) => (<>{R(0, 0, 30, 20, '#01411C')}{R(0, 0, 7.5, 20, '#FFFFFF')}{Crescent(u, 18.75, 10, 6, 20.4, 8.4, 5.3, '#FFFFFF')}{Star(21.6, 7.3, 1.9, '#FFFFFF', { rot: 40 })}</>),
  },
  {
    code: 'tr', name: 'Turkey', capital: 'Ankara', continent: 'Asia', tier: 1, w: 30, h: 20,
    draw: (u) => (<>{R(0, 0, 30, 20, '#E30A17')}{Crescent(u, 10, 10, 5, 11.25, 10, 4, '#FFFFFF')}{Star(16.1, 10, 2.5, '#FFFFFF', { rot: -90 })}</>),
  },
  {
    code: 'il', name: 'Israel', capital: 'Jerusalem', continent: 'Asia', tier: 2, w: 220, h: 160,
    draw: () => (
      <>
        {R(0, 0, 220, 160, '#FFFFFF')}
        {R(0, 15, 220, 25, '#0038B8')}
        {R(0, 120, 220, 25, '#0038B8')}
        <polygon points={starPoints(110, 80, 30, 3, 0, 1).split(' ').filter((_, i) => i % 2 === 0).join(' ')} fill="none" stroke="#0038B8" strokeWidth={5.5} />
        <polygon points={starPoints(110, 80, 30, 3, 60, 1).split(' ').filter((_, i) => i % 2 === 0).join(' ')} fill="none" stroke="#0038B8" strokeWidth={5.5} />
      </>
    ),
  },
  { code: 'ae', name: 'United Arab Emirates', capital: 'Abu Dhabi', continent: 'Asia', tier: 2, w: 24, h: 12, draw: () => (<>{H(['#00732F', '#FFFFFF', '#000000'], 24, 12)}{R(0, 0, 6, 12, '#FF0000')}</>) },
  { code: 'kw', name: 'Kuwait', capital: 'Kuwait City', continent: 'Asia', tier: 3, w: 24, h: 12, draw: () => (<>{H(['#007A3D', '#FFFFFF', '#CE1126'], 24, 12)}{Tri([[0, 0], [6, 4], [6, 8], [0, 12]], '#000000')}</>) },
  { code: 'ye', name: 'Yemen', capital: "Sana'a", continent: 'Asia', tier: 3, w: 30, h: 20, draw: () => H(['#CE1126', '#FFFFFF', '#000000'], 30, 20) },
  { code: 'am', name: 'Armenia', capital: 'Yerevan', continent: 'Asia', tier: 3, w: 30, h: 15, draw: () => H(['#D90012', '#0033A0', '#F2A800'], 30, 15) },
  { code: 'la', name: 'Laos', capital: 'Vientiane', continent: 'Asia', tier: 3, w: 30, h: 20, draw: () => (<>{H(['#CE1126', '#002868', '#CE1126'], 30, 20, [1, 2, 1])}{Disc(15, 10, 4, '#FFFFFF')}</>) },
  { code: 'mm', name: 'Myanmar', capital: 'Naypyidaw', continent: 'Asia', tier: 3, w: 30, h: 20, draw: () => (<>{H(['#FECB00', '#34B233', '#EA2839'], 30, 20)}{Star(15, 10.9, 7.4, '#FFFFFF')}</>) },
  {
    code: 'mv', name: 'Maldives', capital: 'Malé', continent: 'Asia', tier: 3, w: 30, h: 20,
    draw: (u) => (<>{R(0, 0, 30, 20, '#D21034')}{R(5, 5, 20, 10, '#007E3A')}{Crescent(u, 16, 10, 3.4, 17.3, 10, 2.9, '#FFFFFF')}</>),
  },
  // Africa
  { code: 'ng', name: 'Nigeria', capital: 'Abuja', continent: 'Africa', tier: 1, w: 36, h: 18, draw: () => V(['#008751', '#FFFFFF', '#008751'], 36, 18) },
  { code: 'ml', name: 'Mali', capital: 'Bamako', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => V(['#14B53A', '#FCD116', '#CE1126'], 30, 20) },
  { code: 'gn', name: 'Guinea', capital: 'Conakry', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => V(['#CE1126', '#FCD116', '#009460'], 30, 20) },
  { code: 'ci', name: "Côte d'Ivoire", capital: 'Yamoussoukro', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => V(['#F77F00', '#FFFFFF', '#009E60'], 30, 20) },
  { code: 'ga', name: 'Gabon', capital: 'Libreville', continent: 'Africa', tier: 3, w: 32, h: 24, draw: () => H(['#009E60', '#FCD116', '#3A75C4'], 32, 24) },
  { code: 'sl', name: 'Sierra Leone', capital: 'Freetown', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => H(['#1EB53A', '#FFFFFF', '#0072C6'], 30, 20) },
  { code: 'bw', name: 'Botswana', capital: 'Gaborone', continent: 'Africa', tier: 3, w: 36, h: 24, draw: () => (<>{R(0, 0, 36, 24, '#75AADB')}{R(0, 9, 36, 6, '#FFFFFF')}{R(0, 10, 36, 4, '#000000')}</>) },
  { code: 'gh', name: 'Ghana', capital: 'Accra', continent: 'Africa', tier: 2, w: 30, h: 20, draw: () => (<>{H(['#CE1126', '#FCD116', '#006B3F'], 30, 20)}{Star(15, 10.4, 3.3, '#000000')}</>) },
  {
    code: 'et', name: 'Ethiopia', capital: 'Addis Ababa', continent: 'Africa', tier: 2, w: 30, h: 15,
    draw: () => (<>{H(['#078930', '#FCDD09', '#DA121A'], 30, 15)}{Disc(15, 7.5, 4.5, '#0F47AF')}{Pentagram(15, 7.7, 3.4, '#FCDD09', 0.45)}</>),
  },
  { code: 'sn', name: 'Senegal', capital: 'Dakar', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => (<>{V(['#00853F', '#FDEF42', '#E31B23'], 30, 20)}{Star(15, 10.3, 3, '#00853F')}</>) },
  { code: 'cm', name: 'Cameroon', capital: 'Yaoundé', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => (<>{V(['#007A5E', '#CE1126', '#FCD116'], 30, 20)}{Star(15, 10.3, 3, '#FCD116')}</>) },
  { code: 'so', name: 'Somalia', capital: 'Mogadishu', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => (<>{R(0, 0, 30, 20, '#4189DD')}{Star(15, 10.5, 5, '#FFFFFF')}</>) },
  { code: 'ma', name: 'Morocco', capital: 'Rabat', continent: 'Africa', tier: 2, w: 30, h: 20, draw: () => (<>{R(0, 0, 30, 20, '#C1272D')}{Pentagram(15, 10.6, 5.2, '#006233', 0.8)}</>) },
  { code: 'bj', name: 'Benin', capital: 'Porto-Novo', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => (<>{R(12, 0, 18, 10, '#FCD116')}{R(12, 10, 18, 10, '#E8112D')}{R(0, 0, 12, 20, '#008751')}</>) },
  { code: 'mg', name: 'Madagascar', capital: 'Antananarivo', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => (<>{R(10, 0, 20, 10, '#FC3D32')}{R(10, 10, 20, 10, '#007E3A')}{R(0, 0, 10, 20, '#FFFFFF')}</>) },
  { code: 'mu', name: 'Mauritius', capital: 'Port Louis', continent: 'Africa', tier: 3, w: 30, h: 20, draw: () => H(['#EA2839', '#1A206D', '#FFD500', '#00A551'], 30, 20) },
  {
    code: 'dz', name: 'Algeria', capital: 'Algiers', continent: 'Africa', tier: 2, w: 30, h: 20,
    draw: (u) => (<>{V(['#006233', '#FFFFFF'], 30, 20)}{Crescent(u, 15, 10, 5, 16.25, 10, 4, '#D21034')}{Star(17, 10, 2.3, '#D21034', { rot: -90 })}</>),
  },
  {
    code: 'tn', name: 'Tunisia', capital: 'Tunis', continent: 'Africa', tier: 3, w: 30, h: 20,
    draw: (u) => (<>{R(0, 0, 30, 20, '#E70013')}{Disc(15, 10, 5, '#FFFFFF')}{Crescent(u, 14.6, 10, 3.75, 15.6, 10, 3, '#E70013')}{Star(16.2, 10, 2.1, '#E70013', { rot: -90 })}</>),
  },
  // North America (incl. Central America & Caribbean)
  {
    code: 'us', name: 'United States', capital: 'Washington, D.C.', continent: 'North America', tier: 1, w: 247, h: 130,
    draw: () => (
      <>
        {H(Array.from({ length: 13 }, (_, i) => (i % 2 === 0 ? '#B22234' : '#FFFFFF')), 247, 130)}
        {R(0, 0, 98.8, 70, '#3C3B6E')}
        {usStars()}
      </>
    ),
  },
  {
    code: 'ca', name: 'Canada', capital: 'Ottawa', continent: 'North America', tier: 1, w: 9600, h: 4800,
    draw: () => (<>{R(0, 0, 9600, 4800, '#FFFFFF')}{R(0, 0, 2400, 4800, '#D52B1E')}{R(7200, 0, 2400, 4800, '#D52B1E')}<path d={MAPLE} fill="#D52B1E" /></>),
  },
  {
    code: 'cu', name: 'Cuba', capital: 'Havana', continent: 'North America', tier: 2, w: 40, h: 20,
    draw: () => (<>{H(['#002A8F', '#FFFFFF', '#002A8F', '#FFFFFF', '#002A8F'], 40, 20)}{Tri([[0, 0], [17.32, 10], [0, 20]], '#CF142B')}{Star(5.8, 10, 3, '#FFFFFF')}</>),
  },
  {
    code: 'pa', name: 'Panama', capital: 'Panama City', continent: 'North America', tier: 3, w: 30, h: 20,
    draw: () => (<>{R(0, 0, 15, 10, '#FFFFFF')}{R(15, 0, 15, 10, '#DA121A')}{R(0, 10, 15, 10, '#072357')}{R(15, 10, 15, 10, '#FFFFFF')}{Star(7.5, 5, 2.2, '#072357')}{Star(22.5, 15, 2.2, '#DA121A')}</>),
  },
  {
    code: 'jm', name: 'Jamaica', capital: 'Kingston', continent: 'North America', tier: 2, w: 24, h: 12,
    draw: () => (
      <>
        {R(0, 0, 24, 12, '#009B3A')}
        {Tri([[0, 0], [12, 6], [0, 12]], '#000000')}
        {Tri([[24, 0], [12, 6], [24, 12]], '#000000')}
        <path d="M0,0 L24,12 M24,0 L0,12" stroke="#FED100" strokeWidth={1.6} />
      </>
    ),
  },
  { code: 'bs', name: 'The Bahamas', capital: 'Nassau', continent: 'North America', tier: 3, w: 24, h: 12, draw: () => (<>{H(['#00778B', '#FFC72C', '#00778B'], 24, 12)}{Tri([[0, 0], [10.4, 6], [0, 12]], '#000000')}</>) },
  {
    code: 'hn', name: 'Honduras', capital: 'Tegucigalpa', continent: 'North America', tier: 3, w: 36, h: 18,
    draw: () => (<>{H(['#0073CF', '#FFFFFF', '#0073CF'], 36, 18)}{[[18, 9], [13.5, 7.3], [13.5, 10.7], [22.5, 7.3], [22.5, 10.7]].map(([x, y], i) => Star(x, y, 1.1, '#0073CF', { key: `s${i}` }))}</>),
  },
  { code: 'cr', name: 'Costa Rica', capital: 'San José', continent: 'North America', tier: 3, w: 30, h: 18, draw: () => H(['#002B7F', '#FFFFFF', '#CE1126', '#FFFFFF', '#002B7F'], 30, 18, [1, 1, 2, 1, 1]) },
  // South America
  {
    code: 'br', name: 'Brazil', capital: 'Brasília', continent: 'South America', tier: 1, w: 20, h: 14,
    draw: (u) => (
      <>
        {R(0, 0, 20, 14, '#009C3B')}
        {Tri([[1.7, 7], [10, 1.7], [18.3, 7], [10, 12.3]], '#FFDF00')}
        {Disc(10, 7, 3.5, '#002776')}
        <defs>
          <clipPath id={`${u}-br`}>
            <circle cx={10} cy={7} r={3.5} />
          </clipPath>
        </defs>
        <path d="M6,6.4 Q10.5,5.2 14.2,8.6" stroke="#FFFFFF" strokeWidth={0.55} fill="none" clipPath={`url(#${u}-br)`} />
      </>
    ),
  },
  {
    code: 'ar', name: 'Argentina', capital: 'Buenos Aires', continent: 'South America', tier: 1, w: 30, h: 19,
    draw: () => (<>{H(['#74ACDF', '#FFFFFF', '#74ACDF'], 30, 19)}{Star(15, 9.5, 2.9, '#F6B40E', { n: 16, inner: 0.62 })}{Disc(15, 9.5, 1.5, '#F6B40E')}</>),
  },
  { code: 'co', name: 'Colombia', capital: 'Bogotá', continent: 'South America', tier: 2, w: 30, h: 20, draw: () => H(['#FCD116', '#003893', '#CE1126'], 30, 20, [2, 1, 1]) },
  { code: 'pe', name: 'Peru', capital: 'Lima', continent: 'South America', tier: 2, w: 30, h: 20, draw: () => V(['#D91023', '#FFFFFF', '#D91023'], 30, 20) },
  { code: 'bo', name: 'Bolivia', capital: 'Sucre', continent: 'South America', tier: 3, w: 33, h: 22, draw: () => H(['#D52B1E', '#F9E300', '#007934'], 33, 22) },
  {
    code: 'cl', name: 'Chile', capital: 'Santiago', continent: 'South America', tier: 2, w: 30, h: 20,
    draw: () => (<>{H(['#FFFFFF', '#D52B1E'], 30, 20)}{R(0, 0, 10, 10, '#0039A6')}{Star(5, 5.2, 2.6, '#FFFFFF')}</>),
  },
  {
    code: 'uy', name: 'Uruguay', capital: 'Montevideo', continent: 'South America', tier: 3, w: 27, h: 18,
    draw: () => (
      <>
        {H(Array.from({ length: 9 }, (_, i) => (i % 2 === 0 ? '#FFFFFF' : '#0038A8')), 27, 18)}
        {R(0, 0, 10, 10, '#FFFFFF')}
        {Star(5, 5, 3.4, '#FCD116', { n: 16, inner: 0.6 })}
        {Disc(5, 5, 1.7, '#FCD116')}
      </>
    ),
  },
  // Oceania
  {
    code: 'au', name: 'Australia', capital: 'Canberra', continent: 'Oceania', tier: 1, w: 60, h: 30,
    draw: (u) => (
      <>
        {R(0, 0, 60, 30, '#012169')}
        {UnionJack(u, 0, 0, 30, 15)}
        {Star(15, 22.5, 4.5, '#FFFFFF', { n: 7 })}
        {Star(45, 25.5, 2, '#FFFFFF', { n: 7 })}
        {Star(37.5, 14.4, 2, '#FFFFFF', { n: 7 })}
        {Star(45, 4.6, 2, '#FFFFFF', { n: 7 })}
        {Star(51.8, 12.6, 2, '#FFFFFF', { n: 7 })}
        {Star(48.4, 17.4, 1.1, '#FFFFFF')}
      </>
    ),
  },
  {
    code: 'nz', name: 'New Zealand', capital: 'Wellington', continent: 'Oceania', tier: 1, w: 60, h: 30,
    draw: (u) => (
      <>
        {R(0, 0, 60, 30, '#012169')}
        {UnionJack(u, 0, 0, 30, 15)}
        {[[45, 6.5, 1.9], [39.5, 13.8, 1.9], [50.6, 12.3, 1.6], [45, 24, 2.2]].map(([x, y, r], i) => Star(x, y, r, '#C8102E', { key: `n${i}`, stroke: '#FFFFFF', sw: 0.5 }))}
      </>
    ),
  },
  {
    code: 'ws', name: 'Samoa', capital: 'Apia', continent: 'Oceania', tier: 3, w: 40, h: 20,
    draw: () => (
      <>
        {R(0, 0, 40, 20, '#CE1126')}
        {R(0, 0, 20, 10, '#002B7F')}
        {[[10, 2.3, 1.2], [6.4, 5, 1.2], [13.4, 4.5, 1.05], [10, 8, 1.35], [11.7, 6, 0.6]].map(([x, y, r], i) => Star(x, y, r, '#FFFFFF', { key: `w${i}` }))}
      </>
    ),
  },
  { code: 'pw', name: 'Palau', capital: 'Ngerulmud', continent: 'Oceania', tier: 3, w: 40, h: 25, draw: () => (<>{R(0, 0, 40, 25, '#4AADD6')}{Disc(17.5, 12.5, 7.5, '#FFDE00')}</>) },
  {
    code: 'fm', name: 'Micronesia', capital: 'Palikir', continent: 'Oceania', tier: 3, w: 38, h: 20,
    draw: () => (<>{R(0, 0, 38, 20, '#75B2DD')}{[[19, 4.5], [19, 15.5], [13.5, 10], [24.5, 10]].map(([x, y], i) => Star(x, y, 2, '#FFFFFF', { key: `m${i}` }))}</>),
  },
  { code: 'nr', name: 'Nauru', capital: 'Yaren (de facto)', continent: 'Oceania', tier: 3, w: 48, h: 24, draw: () => (<>{R(0, 0, 48, 24, '#002B7F')}{R(0, 11, 48, 2, '#FFC61E')}{Star(12, 17.6, 3.6, '#FFFFFF', { n: 12, inner: 0.55 })}</>) },
  {
    code: 'to', name: 'Tonga', capital: "Nuku'alofa", continent: 'Oceania', tier: 3, w: 48, h: 24,
    draw: () => (<>{R(0, 0, 48, 24, '#C10000')}{R(0, 0, 20, 12, '#FFFFFF')}{R(8.75, 1.75, 2.5, 8.5, '#C10000')}{R(5.75, 4.75, 8.5, 2.5, '#C10000')}</>),
  },
];

export const CONTINENTS: Continent[] = ['Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'];

export function FlagImage({ flag, className, uid }: { flag: FlagDef; className?: string; uid: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${flag.w} ${flag.h}`} role="img" aria-label="Flag to identify" preserveAspectRatio="xMidYMid meet">
      {flag.draw(`${uid}-${flag.code}`)}
    </svg>
  );
}
