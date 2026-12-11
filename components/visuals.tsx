import type { Project } from "../lib/content";

const icons = {
  external: <path d="M5 15 15 5M6 5h9v9" />,
  right: <path d="M3 10h14m-6-6 6 6-6 6" />,
  left: <path d="M17 10H3m6 6-6-6 6-6" />,
  down: <path d="M10 3v14m-6-6 6 6 6-6" />,
  up: <path d="M10 17V3m6 6-6-6-6 6" />,
  download: <path d="M10 2.5v10m-4-4 4 4 4-4M3.5 13v4h13v-4" />,
  globe: <><circle cx="10" cy="10" r="7.5" /><ellipse cx="10" cy="10" rx="3.25" ry="7.5" /><path d="M2.5 10h15" /></>,
  mail: <><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="m3 6 7 5 7-5" /></>,
  pin: <><path d="M15.5 8c0 4-5.5 9-5.5 9S4.5 12 4.5 8a5.5 5.5 0 1 1 11 0Z" /><circle cx="10" cy="8" r="1.6" /></>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

export function Mark() {
  return <svg aria-hidden="true" viewBox="0 0 36 36" className="brand-mark">
    <path d="M4 5.5h11a12.5 12.5 0 0 1 0 25H4zm15 6 11-6v25l-11-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="32" cy="18" r="2" fill="currentColor" />
  </svg>;
}

// Reproducible from the project's insurance.csv: BMI buckets [12,16), …, [52,56).
// Points use within-group shares, keeping the different group sizes comparable.
const bmiGroups = [
  { total: 274, counts: [0, 9, 31, 57, 67, 54, 35, 15, 5, 0, 1], color: "#f7bc9e" },
  { total: 1064, counts: [1, 31, 116, 221, 265, 227, 133, 49, 17, 3, 1], color: "#d1adff" },
];

export function ProjectArt({ kind }: { kind: Project["art"] }) {
  return (
    <svg className={`project-art art-${kind}`} aria-hidden="true" viewBox="0 0 640 364" width="640" height="364" fill="none" preserveAspectRatio="xMidYMid slice">
      {kind === "terra" && <>
        <rect width="640" height="364" fill="#173e31" />
        <circle cx="452" cy="137" r="89" fill="#e2ebaa" />
        <path d="M0 254 140 132 245 221 331 155 552 364H0Z" fill="#2c604a" />
        <path d="m133 364 189-171 189 171Z" fill="#0d271f" />
        <path d="m179 364 143-142 143 142M220 364l102-103 102 103m-162 0 60-63 60 63" stroke="#bacb8a" strokeWidth="1.5" />
        <path d="M0 309c73-14 136-7 198 22m249 12c78-24 131-29 193-18M0 332c59-18 122-10 168 10m291 10c70-17 137-25 181-15M3 354c56-11 91-12 130 3" stroke="#67a584" strokeWidth="1.25" opacity=".75" />
        <path d="M44 69V43h26m500 0h26v26M44 295v26h26m500 0h26v-26" stroke="#e2ebaa" strokeOpacity=".6" />
        <text x="54" y="100" fill="#e2ebaa" fontSize="28" fontWeight="700" letterSpacing="4">TERRA</text>
      </>}
      {kind === "mixxx" && <>
        <rect width="640" height="364" fill="#20143d" />
        <circle cx="320" cy="182" r="165" stroke="#aa82f5" strokeOpacity=".46" />
        <circle cx="320" cy="182" r="135" stroke="#aa82f5" strokeOpacity=".35" />
        <path d="M35 182h570M320 15v334" stroke="#aa82f5" strokeDasharray="3 6" strokeOpacity=".55" />
        <g transform="translate(211 73)">
          <rect width="218" height="218" rx="15" fill="#342258" stroke="#ae88f0" />
          {Array.from({ length: 64 }, (_, i) => {
            const lit = [0, 1, 6, 7, 8, 11, 12, 15, 18, 21, 26, 29, 33, 38, 40, 43, 44, 47, 48, 50, 53, 55, 56, 57, 62, 63].includes(i);
            const fill = !lit ? "#493269" : i % 3 === 0 ? "#ead5ff" : i % 3 === 1 ? "#ffb7a7" : "#a678f4";
            return <rect key={i} width="19" height="19" x={15 + i % 8 * 24} y={15 + Math.floor(i / 8) * 24} rx="3" fill={fill} />;
          })}
        </g>
        <path d="M90 132v100m-10-70h20m450-30v100m-10-30h20" stroke="#e0b9ff" strokeWidth="2" />
      </>}
      {kind === "prospecting" && <>
        <rect width="640" height="364" fill="#251634" />
        <path d="M0 92h640M0 182h640M0 272h640M124 0v364M320 0v364M516 0v364" stroke="#76539b" strokeDasharray="2 5" />
        <circle cx="320" cy="182" r="128" stroke="#664685" />
        <path d="M122 182h80q32 0 32-32v-10q0-30 30-30h197m-227 72v47q0 28 30 28h197" stroke="#cfa6ff" strokeWidth="2" />
        <circle cx="122" cy="182" r="29" fill="#cfa6ff" />
        <path d="M111 182h22m-11-11v22" stroke="#251634" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={380 + (i % 5) * 31} y={75 + Math.floor(i / 5) * 38} width="22" height="22" rx="2" fill="#cfa6ff" />)}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={380 + i * 31} y="246" width="22" height="22" rx="2" fill="#251634" stroke="#cfa6ff" />)}
      </>}
      {kind === "lotus" && <>
        <rect width="640" height="364" fill="#1a0f33" />
        <rect x="40" y="34" width="560" height="296" rx="14" fill="#241547" stroke="#6d4bc0" />
        <path d="M54 34h78v296H54a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14Z" fill="#1d1139" />
        <rect x="58" y="56" width="26" height="26" rx="6" fill="#7c3aed" />
        <path d="m71 61 7 8-7 8-7-8Z" fill="#eadcff" />
        <path d="M58 118h58M58 144h58M58 170h58" stroke="#4d3591" strokeWidth="7" strokeLinecap="round" />
        {[150, 296, 442].map((x, i) => <g key={x}>
          <rect x={x} y="58" width="136" height="68" rx="9" fill={i === 0 ? "#4a2a9c" : "#2e1d63"} />
          <rect x={x + 14} y="74" width="44" height="6" rx="3" fill="#a98ae8" />
          <rect x={x + 14} y="94" width={[88, 68, 78][i]} height="14" rx="4" fill="#eadcff" />
        </g>)}
        <path d="M150 150h428M150 196h428M150 242h428M150 288h428" stroke="#5a3fa8" strokeOpacity=".5" strokeDasharray="3 6" />
        <path d="M150 288v-46c34-10 50-44 88-38s58-28 96-22 62-34 104-26 66-24 140-34v166Z" fill="#7c3aed" fillOpacity=".38" />
        <path d="M150 242c34-10 50-44 88-38s58-28 96-22 62-34 104-26 66-24 140-34" stroke="#d3b6ff" strokeWidth="3" strokeLinecap="round" />
              </>}
      {kind === "qualy" && <>
        <rect width="640" height="364" fill="#0e2326" />
        {Array.from({ length: 7 }, (_, i) => <g key={i}>
          <rect x={46 + i * 80} y="42" width="64" height="86" rx="12" fill={i === 2 ? "#b8f07a" : "#16393d"} />
          <rect x={64 + i * 80} y="62" width="28" height="6" rx="3" fill={i === 2 ? "#0e2326" : "#4f8f93"} />
          <circle cx={78 + i * 80} cy="98" r="10" fill={i === 2 ? "#0e2326" : i < 2 ? "#4cc9b0" : "#24545a"} />
        </g>)}
        {[["#4cc9b0", 340], ["#b8f07a", 250], ["#7bd3ea", 180]].map(([color, w], i) => <g key={color}>
          <rect x="46" y={158 + i * 54} width="548" height="40" rx="10" fill="#133136" />
          <circle cx="70" cy={178 + i * 54} r="10" fill={color as string} />
          <rect x="96" y={172 + i * 54} width="110" height="12" rx="6" fill="#6aa7ab" />
          <rect x="250" y={174 + i * 54} width="320" height="8" rx="4" fill="#1d474c" />
          <rect x="250" y={174 + i * 54} width={Number(w) * .9} height="8" rx="4" fill={color as string} />
        </g>)}
        <rect x="46" y="322" width="150" height="14" rx="7" fill="#1d474c" />
      </>}
      {kind === "crm" && <>
        <rect width="640" height="364" fill="#1b1530" />
        {[3, 4, 2, 1].map((cards, col) => <g key={col}>
          <rect x={36 + col * 150} y="36" width="136" height="292" rx="12" fill="#261c45" />
          <rect x={52 + col * 150} y="54" width="64" height="8" rx="4" fill={["#a98ae8", "#e6b8ff", "#ffc78a", "#8fe0b0"][col]} />
          {Array.from({ length: cards }, (_, i) => <g key={i}>
            <rect x={50 + col * 150} y={80 + i * 60} width="108" height="48" rx="8" fill="#352760" stroke={i === 0 && col === 1 ? "#ffc78a" : "#4a3a80"} />
            <rect x={60 + col * 150} y={92 + i * 60} width="60" height="7" rx="3.5" fill="#cdb8f5" />
            <rect x={60 + col * 150} y={108 + i * 60} width="38" height="6" rx="3" fill="#7a63b8" />
          </g>)}
        </g>)}
      </>}
      {kind === "astodev" && <>
        <rect width="640" height="364" fill="#11121d" />
        <path d="M0 91h640M0 182h640M0 273h640M107 0v364M320 0v364M533 0v364" stroke="#2a2d49" strokeDasharray="2 6" />
        <path d="M60 182h90q30 0 30-30v-26q0-30 30-30h70m-130 86v54q0 30 30 30h70m80-86h50q30 0 30-30v-14q0-30 30-30h60m-120 74v34q0 30 30 30h90" stroke="#8d7cff" strokeWidth="2.5" fill="none" />
        {[[60, 182], [250, 96], [250, 268], [360, 182], [480, 138], [580, 108], [480, 254], [580, 254]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={i === 0 ? 14 : 8} fill={i === 0 ? "#8d7cff" : "#11121d"} stroke="#8d7cff" strokeWidth="2.5" />)}
        <path d="M54 182h12m-6-6v12" stroke="#11121d" strokeWidth="2.5" />
      </>}
      {kind === "regenerate" && <>
        <rect width="640" height="364" fill="#2a1912" />
        <circle cx="440" cy="130" r="86" fill="#f1d9b0" />
        <circle cx="440" cy="130" r="118" stroke="#f1d9b0" strokeOpacity=".28" />
        <path d="M0 292c110-34 210-34 320 0s210 34 320 0v72H0Z" fill="#3d2418" />
        <path d="M0 322c110-30 210-30 320 0s210 30 320 0v42H0Z" fill="#4e2e1e" />
        <path d="M220 330V196" stroke="#a5c47a" strokeWidth="5" strokeLinecap="round" />
        <path d="M220 236c-8-52-48-70-86-62 2 44 36 72 86 62Zm0-30c10-60 56-82 98-72-4 50-44 82-98 72Z" fill="#8fb35e" />
        <path d="M44 62v-18h18m534 0h-18m18 0v18M44 302v18h18m534 0v-18" stroke="#f1d9b0" strokeOpacity=".55" strokeWidth="1.5" />
      </>}
      {kind === "jobs" && <>
        <rect width="640" height="364" fill="#171830" />
        {Array.from({ length: 5 }, (_, i) => <g key={i}>
          <rect x="40" y={44 + i * 56} width="340" height="44" rx="10" fill="#222449" stroke={i === 0 ? "#b7a6ff" : "#34376a"} />
          <circle cx="66" cy={66 + i * 56} r="10" fill={i === 0 ? "#b7a6ff" : "#34376a"} />
          <path d={`m61 ${66 + i * 56} 4 4 7-8`} stroke="#171830" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="90" y={58 + i * 56} width={[170, 140, 190, 120, 150][i]} height="8" rx="4" fill="#9a9fe0" />
          <rect x="90" y={72 + i * 56} width="90" height="6" rx="3" fill="#4d519a" />
        </g>)}
        <rect x="428" y="44" width="172" height="244" rx="10" fill="#f0ecff" />
        <rect x="446" y="64" width="64" height="10" rx="5" fill="#5b4bd6" />
        <path d="M446 94h136M446 112h110M446 130h136M446 160h136M446 178h96M446 196h136M446 226h120M446 244h80" stroke="#b9b2e6" strokeWidth="6" strokeLinecap="round" />
      </>}
      {kind === "practice" && <>
        <rect width="640" height="364" fill="#12202b" />
        <path d="M70 40v250h340M70 90h340M70 140h340M70 190h340M70 240h340" stroke="#3a5870" strokeOpacity=".55" strokeDasharray="3 6" />
        <path d="M70 40v250h340" stroke="#6f93ad" strokeWidth="1.5" />
        <path d="M90 262 392 76" stroke="#79d6c4" strokeWidth="2.5" strokeLinecap="round" />
        {[[110, 252], [140, 232], [176, 236], [208, 200], [244, 196], [278, 160], [312, 162], [346, 126]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="5.5" fill="#79d6c4" />)}
        {[[372, 104], [392, 82]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="5.5" fill="#12202b" stroke="#ffd37a" strokeWidth="2" />)}
        <rect x="448" y="40" width="152" height="146" rx="10" fill="#1a3142" stroke="#3a5870" />
        <path d="M448 76h152M448 112h152M448 148h152M510 40v146" stroke="#3a5870" />
        <path d="M462 58h34m24 0h60M462 94h34m24 0h46M462 130h34m24 0h54M462 166h34m24 0h36" stroke="#8eb4cc" strokeWidth="6" strokeLinecap="round" />
      </>}
      {kind === "insurance" && <>
        <rect width="640" height="364" fill="#281d2b" />
        <path d="M96 66v222h449M96 109h449M96 153h449M96 198h449M96 243h449" stroke="#a68aab" strokeOpacity=".52" strokeDasharray="3 5" />
        <path d="M96 66v222h449" stroke="#b394b7" strokeWidth="1.5" />
        {bmiGroups.map(({ total, color, counts }, series) => {
          const points = counts.map((count, i) => [115 + 41 * i, Number((288 - count / total * 810).toFixed(1))]);
          return <g key={color}>
            <polyline points={points.map((point) => point.join(",")).join(" ")} stroke={color} strokeWidth="2.5" strokeDasharray={series ? "6 5" : undefined} />
            {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r={series ? "3" : "4"} fill={series ? "#281d2b" : color} stroke={color} strokeWidth="1.5" />)}
          </g>;
        })}
        <g fill="#d1b4d7" fontSize="13" textAnchor="middle">
          <text x="115" y="316">14</text><text x="238" y="316">26</text><text x="361" y="316">38</text><text x="484" y="316">50</text>
        </g>
      </>}
    </svg>
  );
}
