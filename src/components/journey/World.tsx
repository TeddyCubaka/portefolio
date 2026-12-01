import type { ReactNode } from "react";
import "../../styles/world.css";

export type WorldChapter = "header" | "about" | "career" | "skills" | "contact";

export const worldWaypoints: Record<WorldChapter, [number, number][]> = {
  header: [[16, 83], [38, 79], [65, 73]],
  about: [[12, 82], [23, 78], [36, 81], [49, 76], [62, 79], [75, 73], [84, 76]],
  career: [[14, 81], [45, 70], [34, 59], [82, 52]],
  skills: [[15, 77], [32, 62], [52, 54], [72, 52], [81, 68]],
  contact: [[81, 69], [61, 80]],
};

interface WorldProps {
  chapter: WorldChapter;
  step: number;
  children?: ReactNode;
}

function WorldDefinitions() {
  return (
    <defs>
      <linearGradient id="world-sky" x1="500" y1="0" x2="500" y2="800" gradientUnits="userSpaceOnUse"><stop stopColor="#faf4e6" /><stop offset=".6" stopColor="#f3e5c8" /><stop offset="1" stopColor="#e5c58e" /></linearGradient>
      <linearGradient id="world-evening" x1="500" y1="0" x2="500" y2="800" gradientUnits="userSpaceOnUse"><stop stopColor="#f3e3c7" /><stop offset=".65" stopColor="#edc98f" /><stop offset="1" stopColor="#cf8f65" /></linearGradient>
      <linearGradient id="world-space" x1="0" y1="0" x2="1000" y2="800" gradientUnits="userSpaceOnUse"><stop stopColor="#2e221f" /><stop offset=".55" stopColor="#39282a" /><stop offset="1" stopColor="#634232" /></linearGradient>
      <linearGradient id="world-planet" x1="540" y1="490" x2="810" y2="800" gradientUnits="userSpaceOnUse"><stop stopColor="#d9a266" /><stop offset=".45" stopColor="#b97750" /><stop offset="1" stopColor="#654831" /></linearGradient>
      <radialGradient id="world-sun-glow"><stop stopColor="#efb93c" stopOpacity=".35" /><stop offset="1" stopColor="#efb93c" stopOpacity="0" /></radialGradient>
      <pattern id="world-woven" x="0" y="0" width="72" height="36" patternUnits="userSpaceOnUse"><path d="m0 18 18-18 18 18-18 18ZM36 18 54 0l18 18-18 18Z" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="m9 18 9-9 9 9-9 9Zm36 0 9-9 9 9-9 9Z" fill="currentColor" opacity=".36" /></pattern>
      <pattern id="world-earth-dots" width="19" height="17" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.1" fill="#352116" opacity=".12" /><circle cx="14" cy="12" r=".7" fill="#352116" opacity=".12" /></pattern>
      <pattern id="world-sky-dots" width="29" height="29" patternUnits="userSpaceOnUse"><circle cx="8" cy="7" r=".7" fill="#8c6b44" opacity=".15" /></pattern>
      <filter id="world-soft-shadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#352116" floodOpacity=".1" /></filter>
    </defs>
  );
}

function Sun({ evening = false }: { evening?: boolean }) {
  return (
    <g className="world-sun" transform="translate(792 167)">
      <circle r="139" fill="url(#world-sun-glow)" />
      <circle r="66" fill={evening ? "#db9b4b" : "#efb93c"} />
      <circle r="79" fill="none" stroke="#a87637" strokeWidth="1" opacity=".34" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <path key={angle} d="M0-97v-10" stroke="#ae7d40" strokeWidth="1.4" strokeLinecap="round" transform={`rotate(${angle})`} opacity=".6" />)}
    </g>
  );
}

function Birds({ y = 230 }: { y?: number }) {
  return <g transform={`translate(0 ${y})`} fill="none" stroke="#72513c" strokeWidth="2.2" strokeLinecap="round" opacity=".55"><path d="M182 0q13-14 26 0 13-14 26 0m83 33q9-10 18 0 9-10 18 0m310-66q11-12 22 0 11-12 22 0" /></g>;
}

function Acacia({ x, y, scale = 1, color = "#687349", light = false }: { x: number; y: number; scale?: number; color?: string; light?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="world-tree">
      <ellipse cy="4" rx="73" ry="10" fill="#352116" opacity=".08" />
      <path d="M-9 0 0-96m0 47-38-59m38 36 42-52m-33 48 6-48" stroke={light ? "#9c7951" : "#715039"} strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M-103-104c-13-26 3-43 28-44 5-23 35-31 57-20 20-21 51-18 65 0 25-8 52 2 55 24 29-1 45 20 31 40-37 22-189 26-236 0Z" fill={color} />
      <path d="M-84-121c30 12 68 14 95 6m8-35c17 11 37 14 60 8" fill="none" stroke="#f6e8c5" strokeWidth="2" opacity=".18" strokeLinecap="round" />
      <circle cx="-61" cy="-137" r="2" fill="#f6e8c5" opacity=".5" /><circle cx="49" cy="-120" r="2" fill="#f6e8c5" opacity=".4" />
    </g>
  );
}

function Palm({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M0 0q26-74 5-141" fill="none" stroke="#9a6c45" strokeWidth="10" strokeLinecap="round" /><path d="M5-140c-30-53-86-41-101-15 41-6 67 6 101 15Zm0 0c27-58 73-63 103-40-41 6-66 21-103 40Zm0 0c-2-60-31-92-61-77 25 24 38 45 61 77Zm0 0c45-22 76-13 88 20-35-18-59-19-88-20Zm0 0c-41-12-69 3-80 37 30-24 49-29 80-37Z" fill="#69744c" /><path d="m5-140-64-49m64 49 67-28m-67 28-54 22" stroke="#f6e8c5" strokeWidth="1.3" opacity=".23" /></g>;
}

function TropicalPlant({ x, y, scale = 1, color = "#758052" }: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0C-38-1-61-28-62-57-32-57-7-34 0 0Zm0 0c-13-41-9-73 13-92C34-61 31-31 0 0Zm0 0c16-40 43-54 66-44C58-15 31 0 0 0Z" fill={color} />
      <path d="M0 2-45-40M0 2l13-70M0 2l47-32" fill="none" stroke="#f3dfb5" strokeWidth="1.5" opacity=".4" strokeLinecap="round" />
    </g>
  );
}

function GroundPattern({ color = "#785538" }: { color?: string }) {
  return <g color={color}><path d="M0 752h1000v48H0z" fill="url(#world-woven)" opacity=".3" /><path d="M0 744h1000m-1000 4h1000" stroke="currentColor" strokeWidth="1" opacity=".2" /></g>;
}

function ParkScene() {
  return (
    <>
      <rect width="1000" height="800" fill="url(#world-sky)" /><rect width="1000" height="800" fill="url(#world-sky-dots)" />
      <Sun /><Birds />
      <g className="world-clouds" fill="#fffaf0" opacity=".65"><path d="M50 167c2-20 23-26 39-17 5-25 47-31 59-6 23-4 38 9 38 23H50Z" /><path d="M465 114c3-15 21-22 33-12 9-22 36-20 44-3 19-3 30 7 31 15H465Z" /></g>
      <path d="M0 474q124-74 267-12t276-17 457 22v333H0Z" fill="#c4c09a" /><path d="M0 538q150-78 321-19t336-6 343 20v267H0Z" fill="#a0a675" />
      <Acacia x={74} y={543} scale={1.18} color="#7a855a" /><Acacia x={906} y={551} scale={.86} color="#758054" />
      <Acacia x={370} y={497} scale={.54} color="#929c70" light /><Palm x={936} y={554} scale={1.04} />
      <path d="M0 613q142-38 314-9t340-13 346 6v203H0Z" fill="#d8ba82" /><path d="M0 613q142-38 314-9t340-13 346 6v203H0Z" fill="url(#world-earth-dots)" />
      <path d="m75 697 85-33 220-32 270-48" stroke="#efdab1" strokeWidth="49" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="m75 697 85-33 220-32 270-48" stroke="#a97c4d" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".38" />
      <g data-landmark="entrance-gate" transform="translate(527 275)" filter="url(#world-soft-shadow)">
        <path d="M0 311V129C0-46 282-46 282 129v182h-48V130c0-113-186-113-186 0v181Z" fill="#b97750" stroke="#71503b" strokeWidth="2" />
        <path d="M14 310V130c0-151 254-151 254 0v180" fill="none" stroke="#e6b879" strokeWidth="3" />
        <path d="M48 311V132C48 19 234 19 234 132v179" fill="#f5dfb188" />
        <path d="M48 311V132C48 19 234 19 234 132v179" fill="none" stroke="#684b37" strokeWidth="1.7" />
        <path d="M5 294h36m198 0h36" stroke="#684b37" strokeWidth="2" />
        <g transform="translate(141 57)"><rect x="-112" y="-22" width="224" height="46" rx="23" fill="#efb93c" stroke="#745032" strokeWidth="1.5" /><text y="6" textAnchor="middle" className="world-gate-title">L’UNIVERS DE TEDDY</text></g>
        <g color="#f4d8a3"><path d="M5 180h34v84H5zM243 180h34v84h-34z" fill="url(#world-woven)" opacity=".65" /></g>
        <path d="M117 152h49m-13-13 13 13-13 13" fill="none" stroke="#946841" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
      </g>
      <g data-landmark="welcome-sign" transform="translate(282 523) rotate(-5)"><path d="M0 10v85" stroke="#725039" strokeWidth="9" strokeLinecap="round" /><path d="M-56-24h112l19 23-19 23H-56Z" fill="#faf1d9" stroke="#8a6443" strokeWidth="1.5" /><text x="4" y="5" textAnchor="middle" className="world-sign-label">ON Y VA ?</text></g>
      <TropicalPlant x={52} y={694} scale={1.24} /><TropicalPlant x={854} y={689} scale={.84} color="#71784c" />
      <g fill="#aa8b59"><ellipse cx="194" cy="716" rx="14" ry="5" /><ellipse cx="759" cy="677" rx="19" ry="6" /><ellipse cx="780" cy="682" rx="8" ry="3" /></g>
      <GroundPattern />
    </>
  );
}

const domains = [
  { name: "CONSEIL", x: 120, y: 595, color: "#8c9465", scale: .65 },
  { name: "WEB", x: 230, y: 556, color: "#66764d", scale: .82 },
  { name: "MOBILE", x: 360, y: 586, color: "#879350", scale: .64 },
  { name: "ARCHITECTURE", x: 490, y: 548, color: "#536845", scale: .96 },
  { name: "BACKEND", x: 620, y: 571, color: "#8b8c51", scale: .7 },
  { name: "DEVOPS", x: 750, y: 524, color: "#66754c", scale: .9 },
  { name: "UI / UX", x: 840, y: 550, color: "#8d9864", scale: .72 },
];

function ForestScene({ step }: { step: number }) {
  return (
    <>
      <rect width="1000" height="800" fill="url(#world-sky)" /><rect width="1000" height="800" fill="url(#world-sky-dots)" /><Sun /><Birds y={180} />
      <path d="M0 418q127-55 268-16t278-7 454 22v383H0Z" fill="#c2bd91" />
      {[42, 170, 315, 455, 598, 733, 892, 1040].map((x, i) => <Acacia key={x} x={x} y={485 + Math.sin(i * 2) * 22} scale={.62 + (i % 3) * .12} color={i % 2 ? "#a1aa79" : "#b1b58a"} light />)}
      <path d="M0 536q142-26 286 8t282-5 432-5v266H0Z" fill="#a8ab78" />
      <path d="M0 631q121-41 253-8t273-9 253-15 221 11v190H0Z" fill="#d6b983" />
      <path d="M0 631q121-41 253-8t273-9 253-15 221 11v190H0Z" fill="url(#world-earth-dots)" />
      <path d="m57 677 63-21 110-32 130 24 130-40 130 24 130-48 90 24 110 5" stroke="#efdab1" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="m57 677 63-21 110-32 130 24 130-40 130 24 130-48 90 24 110 5" stroke="#a9834e" strokeWidth="1.4" strokeDasharray="2 9" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".4" />
      {domains.map((domain, index) => (
        <g key={domain.name} data-landmark={`domain-${index}`} data-discovered={index <= step} className="world-discovery" style={{ opacity: index <= step ? 1 : .3 }}>
          <Acacia {...domain} />
          <g transform={`translate(${domain.x} ${domain.y - 15})`}><path d="M0 0v26" stroke="#79553b" strokeWidth="5" /><rect x={-Math.max(40, domain.name.length * 5.1)} y="-27" width={Math.max(80, domain.name.length * 10.2)} height="28" rx="14" fill={index <= step ? "#efb93c" : "#e9d7ad"} stroke="#8b6844" strokeWidth="1.3" /><text y="-9" textAnchor="middle" className="world-domain-label">{domain.name}</text></g>
          {index <= step && <g transform={`translate(${domain.x + 40} ${domain.y - domain.scale * 167 - 14})`} className="world-discovery-spark"><path d="M0-8v16m-8-8H8" stroke="#e1ad43" strokeWidth="2" strokeLinecap="round" /><circle cx="13" cy="-13" r="2.5" fill="#e1ad43" /></g>}
        </g>
      ))}
      <TropicalPlant x={28} y={710} scale={.9} /><TropicalPlant x={939} y={700} scale={1.1} color="#7c8557" />
      <g stroke="#7a8856" strokeWidth="2" strokeLinecap="round" opacity=".7"><path d="m182 701-4-13m4 13 7-9m328 15-3-13m3 13 7-9m322-27-2-13m2 13 6-8" /></g>
      <GroundPattern />
    </>
  );
}

const stops = [
  { name: "BRAINSOFT", date: "2023", x: 140, y: 648, color: "#b87951" },
  { name: "DOMESTICARE", date: "2023", x: 450, y: 560, color: "#b29963" },
  { name: "TRANS-ACADEMIA", date: "2023 — 2024", x: 340, y: 472, color: "#a77b50" },
  { name: "SYCAMORE", date: "DEPUIS 2024", x: 820, y: 416, color: "#8c9465" },
];

function HillScene({ step }: { step: number }) {
  return (
    <>
      <rect width="1000" height="800" fill="url(#world-evening)" /><rect width="1000" height="800" fill="url(#world-sky-dots)" /><Sun evening /><Birds y={191} />
      <path d="M0 489q124-147 267-91 107 42 216-45 127-101 231-52 114 51 286-31v530H0Z" fill="#b9b38a" />
      <path d="M0 567q135-94 266-71 121 22 251-64 143-93 259-70 135 26 224-50v488H0Z" fill="#92966b" />
      <Acacia x={38} y={561} scale={.5} color="#7a875a" /><Acacia x={460} y={485} scale={.5} color="#89925f" /><Acacia x={963} y={352} scale={.43} color="#71804f" />
      <path d="M0 697q100-109 218-81 108 27 209-79 97-102 206-66 110 36 203-102 73-108 164-62v493H0Z" fill="#bf9865" />
      <path d="M0 697q100-109 218-81 108 27 209-79 97-102 206-66 110 36 203-102 73-108 164-62v493H0Z" fill="url(#world-earth-dots)" />
      <path d="m63 716 77-68 310-88-110-88 480-56" fill="none" stroke="#eed4a2" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m63 716 77-68 310-88-110-88 480-56" fill="none" stroke="#a97c4d" strokeWidth="1.5" strokeDasharray="3 10" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
      {stops.map((stop, index) => (
        <g key={stop.name} data-landmark={`career-${index}`} data-discovered={index <= step} className="world-discovery" style={{ opacity: index <= step ? 1 : .42 }} transform={`translate(${stop.x} ${stop.y})`}>
          <ellipse cx="9" cy="-12" rx="74" ry="9" fill="#694831" opacity=".12" />
          <g transform="translate(-14 -20)">
            <rect x="-41" y="-82" width="82" height="74" rx="12" fill="#f0ddb5" stroke="#846040" strokeWidth="1.5" />
            <path d="M-52-77q-1-16 14-21l38-15 38 15q15 5 14 21Z" fill={stop.color} stroke="#846040" strokeWidth="1.5" />
            <path d="M-9-44a9 9 0 0 1 18 0v36H-9Z" fill="#75543a" /><rect x="-29" y="-59" width="13" height="17" rx="5" fill="#e8b951" /><rect x="16" y="-59" width="13" height="17" rx="5" fill="#e8b951" />
            <path d="M-38-13h76" stroke="#d1b17d" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g transform="translate(0 -144)"><rect x="-99" y="-20" width="198" height="30" rx="15" fill={index <= step ? "#f8ead0" : "#e5cfa4"} stroke="#a88354" strokeWidth="1" /><text y="0" textAnchor="middle" className="world-stop-label">{stop.name}</text><text y="30" textAnchor="middle" className="world-stop-date">{stop.date}</text></g>
          <circle r="8" fill={index <= step ? "#efb93c" : "#dbc494"} stroke="#80603f" strokeWidth="1.5" />
          {index <= step && <path d="m-3 0 2 2 5-5" stroke="#71503a" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      <TropicalPlant x={31} y={730} scale={.72} color="#71764a" /><TropicalPlant x={939} y={625} scale={.75} color="#8b8b57" />
      <path d="M475 729c108-28 187-39 315-26m-407 53c153-43 324-54 474-20" stroke="#d8b580" strokeWidth="1.5" fill="none" opacity=".5" />
      <GroundPattern />
    </>
  );
}

function SpaceScene({ step }: { step: number }) {
  return (
    <>
      <rect width="1000" height="800" fill="url(#world-space)" />
      <circle cx="710" cy="422" r="335" fill="url(#world-sun-glow)" opacity=".16" />
      {Array.from({ length: 76 }, (_, index) => {
        const x = ((index * 127 + 51) % 950) + 25;
        const y = ((index * 79 + 17) % 665) + 25;
        const visible = index % 5 <= step;
        return <circle key={index} cx={x} cy={y} r={index % 9 === 0 ? 2.2 : .9} fill={index % 3 ? "#f0dfba" : "#e1ad54"} className="world-space-star" style={{ opacity: visible ? (index % 3 ? .58 : .8) : .13 }} />;
      })}
      <g fill="none" stroke="#e7ce9d" strokeWidth="1" opacity=".15"><ellipse cx="565" cy="390" rx="286" ry="230" transform="rotate(-25 565 390)" /><ellipse cx="565" cy="390" rx="365" ry="281" transform="rotate(-25 565 390)" /></g>
      <path d="m150 616 170-120 200-64 200-16 90 128" stroke="#ddb66c" strokeWidth="1.6" strokeDasharray="3 10" strokeLinecap="round" fill="none" opacity=".5" />
      {worldWaypoints.skills.map(([x, y], index) => <g key={index} data-landmark={`constellation-${index}`} data-discovered={index <= step} className="world-discovery" style={{ opacity: index <= step ? 1 : .18 }}><circle cx={x * 10} cy={y * 8} r="13" fill="#efb93c" opacity=".1" /><circle cx={x * 10} cy={y * 8} r="4" fill="#efc878" /><path d={`M${x * 10 - 9} ${y * 8}h18m-9-9v18`} stroke="#efc878" strokeWidth="1" opacity=".6" /></g>)}
      <g data-landmark="orbital-moon" transform="translate(188 167)"><circle r="33" fill="#cfaa76" /><circle cx="-9" cy="-8" r="9" fill="#b38b5a" /><circle cx="12" cy="9" r="6" fill="#b38b5a" /><circle cx="9" cy="-17" r="3" fill="#b38b5a" /></g>
      <path d="M379 809c12-169 159-282 326-275 163 7 295 143 295 275Z" fill="url(#world-planet)" /><path d="M379 809c12-169 159-282 326-275 163 7 295 143 295 275Z" fill="url(#world-earth-dots)" />
      <path d="M489 633c35-27 90-32 123-16s70 51 108 48 66-37 98-22c35 17 12 55 51 83m-410-2c74-35 122 16 163 17s92-28 146 3" stroke="#7d8152" strokeWidth="34" fill="none" strokeLinecap="round" opacity=".7" />
      <ellipse cx="707" cy="701" rx="371" ry="60" transform="rotate(-16 707 701)" fill="none" stroke="#e1b66b" strokeWidth="9" opacity=".25" /><path d="M345 802c57 18 231-9 391-55s279-100 301-128" stroke="#e1b66b" strokeWidth="6" fill="none" opacity=".58" />
      <g color="#d3ad6e"><path d="M0 765h1000v35H0z" fill="url(#world-woven)" opacity=".18" /></g>
      <g transform="translate(896 114)" stroke="#e4bf78" strokeLinecap="round"><path d="M0-14v28m-14-14h28" strokeWidth="2" /><path d="m-7-7 14 14m0-14L-7 7" opacity=".4" /></g>
    </>
  );
}

function ContactScene({ step }: { step: number }) {
  return (
    <>
      <rect width="1000" height="800" fill="url(#world-space)" />
      {Array.from({ length: 48 }, (_, index) => <circle key={index} cx={((index * 149 + 27) % 950) + 25} cy={((index * 91 + 39) % 500) + 20} r={index % 8 === 0 ? 1.8 : .8} fill="#e8d6ae" opacity={index % 3 ? .44 : .7} />)}
      <circle cx="807" cy="170" r="70" fill="#efb93c" opacity=".88" /><path d="M750 132c22-15 72-25 111-15m-116 32c23-17 89-26 123-14m-122 35c34-21 94-19 126-6" stroke="#c69236" strokeWidth="3" fill="none" opacity=".5" />
      <ellipse cx="807" cy="170" rx="111" ry="22" transform="rotate(-20 807 170)" fill="none" stroke="#e1b875" strokeWidth="3" opacity=".55" />
      <path d="M-80 817c42-210 232-353 531-362 293-9 537 139 635 362Z" fill="url(#world-planet)" />
      <path d="M-80 817c42-210 232-353 531-362 293-9 537 139 635 362Z" fill="url(#world-earth-dots)" />
      <path d="M61 694c66-101 164-101 200-75 42 30 66 29 95-5 38-45 111-37 133 6 31 63 109 71 154 37 54-42 111-42 154-5 27 24 64 24 96 12" stroke="#7d8152" strokeWidth="61" strokeLinecap="round" fill="none" opacity=".75" />
      <path d="M405 754c98-83 183-108 246-120 70-13 126-40 162-82" fill="none" stroke="#e8c598" strokeWidth="26" strokeLinecap="round" />
      <path d="M405 754c98-83 183-108 246-120 70-13 126-40 162-82" fill="none" stroke="#a67a4c" strokeWidth="1.2" strokeDasharray="2 10" strokeLinecap="round" opacity=".5" />
      <g data-landmark="contact-terminal" data-discovered={step >= 1} transform="translate(694 573)" filter="url(#world-soft-shadow)">
        <ellipse cx="30" cy="84" rx="133" ry="15" fill="#352116" opacity=".12" />
        <path d="m-57 22-10 65m176-65 10 65" stroke="#77513a" strokeWidth="10" strokeLinecap="round" />
        <rect x="-88" y="12" width="225" height="15" rx="7.5" fill="#e1b06d" stroke="#74503a" strokeWidth="2" />
        <rect x="-46" y="-107" width="137" height="104" rx="13" fill="#e9d5ae" stroke="#684c38" strokeWidth="2" />
        <rect x="-35" y="-96" width="115" height="78" rx="6" fill="#352821" />
        <path d="M9-3v16m27-16v16m-42 0h56" stroke="#775640" strokeWidth="5" strokeLinecap="round" />
        <path d="m-19-72 10 7-10 7m19 0h12" stroke="#efb93c" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-18-43h44m-44 8h75" stroke="#a4ae7a" strokeWidth="2" strokeLinecap="round" opacity=".72" />
        <path d="M33-57h18" stroke="#efb93c" strokeWidth="2.5" strokeLinecap="round" className="world-terminal-cursor" />
        <path d="M-12 9h65" stroke="#79573b" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(109 -7)"><path d="M-12-23h23l-3 29H-9Z" fill="#d6bc91" stroke="#76553b" strokeWidth="1.5" /><path d="M11-18c15-1 15 15-2 14" stroke="#76553b" strokeWidth="2" fill="none" /><path d="M-3-31c7-5-4-8 1-13" stroke="#e7cc9d" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".65" /></g>
      </g>
      <g data-landmark="contact-message" className="world-contact-message" transform="translate(581 371)"><path d="M-120-24h244a21 21 0 0 1 21 21v48a21 21 0 0 1-21 21H14L-6 89l-2-23h-112a21 21 0 0 1-21-21V-3a21 21 0 0 1 21-21Z" fill="#f7eacf" stroke="#d4ac70" strokeWidth="1.5" /><text x="2" y="12" textAnchor="middle" className="world-contact-label">ET SI ON CONSTRUISAIT</text><text x="2" y="39" textAnchor="middle" className="world-contact-label">LA SUITE ENSEMBLE ?</text></g>
      <TropicalPlant x={219} y={665} scale={.77} color="#7e8556" /><TropicalPlant x={918} y={718} scale={.82} color="#92965e" />
      <g fill="#956c49"><ellipse cx="482" cy="722" rx="21" ry="7" /><ellipse cx="511" cy="729" rx="9" ry="4" /><ellipse cx="856" cy="630" rx="13" ry="5" /></g>
      <GroundPattern color="#e6bf82" />
    </>
  );
}

export function World({ chapter, step, children }: WorldProps) {
  return (
    <div className="world-stage" data-world-chapter={chapter}>
      <svg className="world-landscape" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
        <WorldDefinitions />
        <g className="world-scene" data-world-scene="header" data-active={chapter === "header"}><ParkScene /></g>
        <g className="world-scene" data-world-scene="about" data-active={chapter === "about"}><ForestScene step={step} /></g>
        <g className="world-scene" data-world-scene="career" data-active={chapter === "career"}><HillScene step={step} /></g>
        <g className="world-scene" data-world-scene="skills" data-active={chapter === "skills"}><SpaceScene step={step} /></g>
        <g className="world-scene" data-world-scene="contact" data-active={chapter === "contact"}><ContactScene step={step} /></g>
      </svg>
      <div className="world-vignette" aria-hidden="true" />
      {children}
    </div>
  );
}

export default World;
