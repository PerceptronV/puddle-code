import { useId } from 'react';

// Pairs of inner and outer edges follow each horn from its base to its recurved tip.
type HornSection = readonly [number, number, number, number];
const nearHorn: HornSection[] = [
  [603, 209, 633, 200],
  [598, 193, 628, 181],
  [592, 175, 622, 162],
  [586, 158, 615, 145],
  [578, 142, 607, 127],
  [568, 126, 596, 111],
  [557, 112, 581, 96],
  [545, 99, 565, 83],
  [533, 88, 548, 72],
  [520, 80, 530, 65],
  [508, 76, 513, 62],
  [499, 77, 500, 65],
  [492, 82, 491, 72],
  [487, 88, 487, 87],
];
const farHorn: HornSection[] = [
  [631, 203, 656, 212],
  [637, 185, 663, 190],
  [642, 166, 669, 170],
  [644, 148, 671, 148],
  [643, 131, 669, 127],
  [640, 116, 664, 107],
  [633, 103, 655, 92],
  [624, 93, 642, 80],
  [612, 86, 625, 73],
  [604, 81, 609, 72],
  [596, 81, 598, 75],
  [586, 86, 586, 85],
];

function Horn({ sections }: { sections: HornSection[] }) {
  return (
    <g>
      <polygon
        fill="var(--ibex-umber)"
        points={[
          ...sections.map(([x, y]) => [x, y]),
          ...sections.map(([, , x, y]) => [x, y]).reverse(),
        ]
          .map((point) => point.join(','))
          .join(' ')}
      />
      {sections.slice(1).map(([ix, iy, ox, oy], i) => {
        const [ax, ay, bx, by] = sections[i]!;
        const facetX = ix + (ox - ix) * 0.38;
        const facetY = iy + (oy - iy) * 0.38;
        // A raised transverse lip casts a narrow shadow across the next segment.
        const lipX = ox + (ox - ix) * 0.09;
        const lipY = oy + (oy - iy) * 0.09;
        return (
          <g key={i}>
            <path
              fill="var(--ibex-horn)"
              d={`M${ax + (bx - ax) * 0.38} ${ay + (by - ay) * 0.38} L${bx} ${by} ${lipX} ${lipY} ${facetX} ${facetY}Z`}
            />
            <path
              fill="var(--ibex-glint)"
              d={`M${ix} ${iy} L${facetX} ${facetY} ${lipX} ${lipY} ${ox + (bx - ox) * 0.27} ${oy + (by - oy) * 0.27}Z`}
            />
          </g>
        );
      })}
    </g>
  );
}

export function CapraIbex() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg
      className="workspace-wallpaper"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id + '-sky'} x1=".8" y1="0" x2=".25" y2="1">
          <stop stopColor="var(--ibex-sky)" />
          <stop offset=".65" stopColor="var(--ibex-haze)" />
          <stop offset="1" stopColor="var(--ibex-glow)" />
        </linearGradient>
        <linearGradient id={id + '-ridge'} x2=".25" y2="1">
          <stop stopColor="var(--ibex-snow)" />
          <stop offset=".45" stopColor="var(--ibex-ridge)" />
          <stop offset="1" stopColor="var(--ibex-slate)" />
        </linearGradient>
        <linearGradient id={id + '-pelt'} x1=".27" y1="0" x2=".62" y2=".93">
          <stop stopColor="var(--ibex-glint)" />
          <stop offset=".32" stopColor="var(--ibex-pelt)" />
          <stop offset=".72" stopColor="var(--ibex-umber)" />
          <stop offset="1" stopColor="var(--ibex-ink)" />
        </linearGradient>
        <linearGradient id={id + '-stone'} x1=".2" x2=".86" y2="1">
          <stop stopColor="var(--ibex-ridge)" />
          <stop offset=".52" stopColor="var(--ibex-slate)" />
          <stop offset="1" stopColor="var(--ibex-ink)" />
        </linearGradient>
      </defs>
      <rect width="1000" height="560" fill={paint('sky')} />
      {/* Broken arêtes recede below the horns, leaving open sky between the two arcs. */}
      <path
        fill="var(--ibex-haze)"
        opacity=".55"
        d="M0 121 143 167 243 179 337 219 461 235 334 226 228 195 116 185 0 149Z"
      />
      <path
        fill="var(--ibex-ridge)"
        opacity=".4"
        d="m0 272 90-34 23-2 86-58 29 17 19-4 49 39 26 6 56 37 75 19 50 6 86-11 101-49 37-7 57-41 32 11 44-37 31 8 36-20 73-15v422H0Z"
      />
      <path
        fill={paint('ridge')}
        d="m0 238 51-26 28-24 21 2 48-40 11 6 15-20 15 12 12 5 33 39 22 11 24 34 22 4 40 30 25 3 43 21 62 20 97 28 82-7 52-25 40-7 38-25 33-8 52-33 31-9 30-25 71-19v375H0Z"
      />
      <path
        fill="var(--ibex-snow)"
        d="m23 242 56-54 21 2 48-40 11 6 15-20-8 22-16 17 7-18-35 41-23 10 8-11-22 6Zm151-106 15 12 12 5 33 39-23-15-6 2-19-25 5 16-13-15Zm42 55 37 20 27 26 22 4-27 5-22-19 6 1Zm574 92 70-39 25-5 42-31 35-10-31 17-34 33-10-2-26 13Z"
      />
      <path
        fill="var(--ibex-slate)"
        opacity=".55"
        d="m0 275 128-84-45 44-21 9-62 51Zm131-46 45-63-13 36-29 28-22 13Zm83-34 27 39 62 32-41-10-35-27Zm483 137 101-45 53-22-27 17-58 22Z"
      />
      <path
        fill="var(--ibex-ridge)"
        d="m0 301 81-32 79 17 66 6 100 44 88 14 100 35 120-23 79-35 87-24 69-43 131-45v345H0Z"
      />
      <path
        fill="var(--ibex-slate)"
        opacity=".6"
        d="m0 347 128-41 61 9 74 28 97 20 114 32-93-11-125-30-82-18-69 4L0 369Zm617 28 103-45 82-19 82-47 116-37v32l-103 24-76 39-84 17Z"
      />

      {/* Planted far legs, then the continuous back, haunch, brisket and near legs. */}
      <path
        fill="var(--ibex-umber)"
        d="M398 300q-3 28 13 52l14 22-10 36-7 25 12 1 11-24 19-39-4-36-12-33Zm120 16 12 51 10 32 12 36 11-1-5-41-5-34 3-39Z"
      />
      <path
        fill={paint('pelt')}
        d="M361 287q7-34 48-40 38-6 68-4 41 3 74-17l40-23 38 20-15 44q-15 37-41 59l-16 11-13 37-8 41-4 27-13 2 1-17 1-31 3-36-3-20q-21 6-51 2l-37-8-14 25-25 32-8 33-4 21-15 1 6-34 4-33 18-40-5-30-14-20-2 16-6 7-4-8Z"
      />
      <path fill="var(--ibex-pelt)" d="m371 272 37-17 40-6 38 3 37-5-54 17-43-5-30 9-19 24Z" />
      <path
        fill="var(--ibex-umber)"
        opacity=".7"
        d="M366 292l24-20 28-5-20 15-11 29-3 18-3-14-8-15Z"
      />
      <path
        fill="var(--ibex-horn)"
        opacity=".57"
        d="m397 313 17 14 40 13 41 4 21-2-9 6-45-2-38-9-19-10Z"
      />
      <path
        fill="var(--ibex-umber)"
        d="m490 255 46-16 40-24 8 17-19 41-20 31-16 33-3 33-6-20 1-33-11-21 5-22Z"
      />
      <path fill="var(--ibex-pelt)" d="m536 244 44-28-17 24-32 28-10 22 4-28Z" />
      <path
        fill="var(--ibex-ink)"
        d="m368 441 11-1 5 7-1 4-19 1-1-3Zm151-4 13-2 6 6-1 5-20 1Zm-109-8 10-1 5 5-2 4-17 1Zm141 0 10-1 7 6-2 3-16-1Z"
      />
      {/* Both ears sit behind the temples. The beard hangs clear of the neck. */}
      <path
        fill="var(--ibex-pelt)"
        d="m606 218-13 5-17-12q-10-12-11-29 19 6 30 18Zm39-8 12-15q10-11 22-13-3 20-15 31l-16 7Z"
      />
      <path fill="var(--ibex-umber)" d="m598 217-14-7-13-20 16 11Zm52-4 22-23-11 19Z" />
      <Horn sections={farHorn} />
      <path
        fill={paint('pelt')}
        d="m584 216 14-18 27-4 23 7 13 16 2 22 9 20 6 9-1 9-10 8-15 1-11-5-3 9-8 8 1-12-7 4 1-11-12-8-13-17-15-14Z"
      />
      <path fill="var(--ibex-horn)" d="m594 213 15-13 18-3 17 7-15 18-13 4-10-9Z" />
      <path
        fill="var(--ibex-umber)"
        d="m593 216 18 5 9 9 1 12 15 29-15-10-15-15-10-6Zm47-9 13 3 7 8-1 12-9-5-13 2Z"
      />
      <path fill="var(--ibex-pelt)" d="m630 222 11-16-3 19 10 15 11 16-18-8-12-15Z" />
      <path fill="var(--ibex-glint)" d="m619 229 10-7 6 15 18 21-11-6-12-13Z" />
      <path fill="var(--ibex-ink)" d="m600 225 9-2 8 5-5 4-7-1Zm49-4 7-4 5 2-2 5-6 1Z" />
      <path fill="var(--ibex-glint)" d="m603 226 5-1 6 3-6 1Zm50-5 4-2 2 1-5 2Z" />
      <path fill="var(--ibex-ink)" d="m606 226 5 1-1 1-4-1Zm48-5 3-1-1 1.4-2 .6Z" />
      <path fill="var(--ibex-umber)" d="m631 252 13 3 14 5 14-1 6 9-5 9-11 4-13-5-8-10Z" />
      <path
        fill="var(--ibex-ink)"
        d="m649 262 10 2 8-3 6 1-3 7-8 5-3-4-6-1Zm-8 11 14 6 10 2 9-4-8 7-12-1Z"
      />
      <Horn sections={nearHorn} />

      {/* A chipped schist shelf catches the same grazing light as the horn ridges. */}
      <path
        fill={paint('stone')}
        d="m0 511 84-19 55 1 70-16 36 1 68-26 52-3 33-11 37-3 44 4 33-6 29 8 35-10 25-15 47-5 43-24 50-6 32-27 43-11 40-42 51-13 16-25 35-13 52-41v351H0Z"
      />
      <path
        fill="var(--ibex-horn)"
        opacity=".6"
        d="m39 513 100-20 70-16 36 1 68-26 52-3 33-11 37-3 44 4 33-6 29 8-40 3-40 6-61-1-45 15-45 1-54 20-38 1-72 15Zm570-89 43-14 39-23 50-6 32-27 43-11 40-42 51-13-46 22-32 41-48 19-24 24-57 6Z"
      />
      <path
        fill="var(--ibex-ink)"
        opacity=".65"
        d="m0 558 171-46 84-14 47-19 71-7-55 15-26 16-99 21-94 36ZM285 560l86-51 67-26 41-32 35-5-41 48-73 32-44 34Zm238 0 52-48 77-25 45-48 74-20-56 33-37 47-80 28-24 33Zm207 0 66-44 68-77 42-20 46-63 48-29v26l-40 29-33 58-47 26-49 74-21 20Z"
      />
      <path
        fill="var(--ibex-ridge)"
        opacity=".65"
        d="m116 530 63-17 35-5-46 14Zm325-39 32-19-24 20-25 10Zm368-91 27-24 39-12-32 16Zm61-56 35-37 23-9-23 18Z"
      />
    </svg>
  );
}
