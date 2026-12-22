import { useId } from 'react';

// Each fold runs from the scalloped crest to a different point on the inflated float.
const pleats = [
  [414, 140, 432, 156],
  [416, 128, 439, 151],
  [423, 116, 447, 148],
  [430, 105, 454, 142],
  [439, 97, 461, 139],
  [448, 86, 469, 132],
  [458, 79, 477, 128],
  [468, 71, 483, 125],
  [479, 69, 492, 124],
  [489, 64, 500, 122],
  [500, 65, 506, 125],
  [512, 68, 514, 126],
  [523, 72, 521, 129],
  [535, 72, 529, 127],
  [546, 76, 536, 132],
  [558, 81, 543, 133],
  [570, 87, 549, 137],
  [580, 92, 557, 139],
  [589, 98, 565, 141],
  [599, 104, 572, 145],
  [607, 111, 578, 147],
  [615, 118, 585, 151],
  [621, 127, 592, 156],
  [624, 136, 598, 160],
] as const;

const crest =
  'M416 157 C411 150 412 136 416 128 Q415 123 422 116 Q424 109 430 105 Q433 98 439 97 Q441 90 448 86 Q450 81 458 79 Q462 71 468 71 Q474 67 479 69 Q484 63 489 64 Q495 61 500 65 Q505 63 512 68 Q518 68 523 72 Q529 71 535 72 Q541 72 546 76 Q553 76 558 81 Q565 81 570 87 Q576 86 580 92 Q585 92 589 98 Q596 98 599 104 Q605 104 607 111 Q612 112 615 118 Q620 120 621 127 Q625 130 624 136 Q628 148 618 161';
const float =
  'M405 169 C411 159 415 157 423 150 C449 132 468 120 495 119 C531 116 550 129 577 138 C601 146 609 157 620 160 Q639 167 647 177 Q652 181 641 184 C616 189 586 183 560 185 C529 186 505 196 476 196 C454 196 434 190 419 192 Q395 195 398 184 Q399 176 405 169Z';

const streamers = [
  'M483 200 C495 236 455 259 469 285 S499 327 475 350 C441 379 446 398 456 413 S453 448 432 459 S407 483 419 488',
  'M500 202 C522 246 468 272 487 307 C501 334 533 338 506 376 S482 431 508 460 C555 507 518 524 525 550 Q532 572 548 558',
  'M519 201 C497 247 547 254 530 282 S502 330 531 355 C554 378 543 411 566 429 S605 464 589 487 Q578 503 592 512',
  'M535 199 C561 227 515 260 546 291 S567 333 556 350 Q547 366 562 378',
  'M476 201 C470 238 450 248 457 264 S459 295 441 304 Q432 310 438 322',
] as const;

export function ManOWar() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg
      className="workspace-wallpaper"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1000 580"
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <linearGradient id={id + '-sky'} x2=".15" y2="1">
          <stop stopColor="var(--pelagic-sky)" />
          <stop offset="1" stopColor="var(--pelagic-pearl)" />
        </linearGradient>
        <linearGradient id={id + '-sea'} x2=".38" y2="1">
          <stop stopColor="var(--pelagic-depth)" />
          <stop offset=".36" stopColor="var(--pelagic-blue)" />
          <stop offset=".8" stopColor="var(--pelagic-aqua)" />
          <stop offset="1" stopColor="var(--pelagic-blue)" />
        </linearGradient>
        <linearGradient id={id + '-surface'} x2=".07" y2="1">
          <stop stopColor="var(--pelagic-sky)" />
          <stop offset=".4" stopColor="var(--pelagic-aqua)" />
          <stop offset=".73" stopColor="var(--pelagic-pearl)" />
          <stop offset="1" stopColor="var(--pelagic-aqua)" />
        </linearGradient>
        <linearGradient id={id + '-film'} x2=".14" y2="1">
          <stop stopColor="var(--pelagic-orchid)" stopOpacity=".72" />
          <stop offset=".21" stopColor="var(--pelagic-pearl)" stopOpacity=".35" />
          <stop offset=".68" stopColor="var(--pelagic-aqua)" stopOpacity=".58" />
          <stop offset="1" stopColor="var(--pelagic-violet)" stopOpacity=".87" />
        </linearGradient>
        <linearGradient id={id + '-float'} x2=".18" y2="1">
          <stop stopColor="var(--pelagic-pearl)" stopOpacity=".86" />
          <stop offset=".38" stopColor="var(--pelagic-sky)" />
          <stop offset=".66" stopColor="var(--pelagic-aqua)" />
          <stop offset=".9" stopColor="var(--pelagic-blue)" />
          <stop offset="1" stopColor="var(--pelagic-violet)" />
        </linearGradient>
        <radialGradient id={id + '-opal'} cx=".38" cy=".38" r=".63">
          <stop stopColor="var(--pelagic-pearl)" stopOpacity=".91" />
          <stop offset=".51" stopColor="var(--pelagic-pearl)" stopOpacity=".33" />
          <stop offset=".8" stopColor="var(--pelagic-orchid)" stopOpacity=".17" />
          <stop offset="1" stopColor="var(--pelagic-aqua)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-silk'} x2=".5" y2="1">
          <stop stopColor="var(--pelagic-orchid)" />
          <stop offset=".46" stopColor="var(--pelagic-violet)" />
          <stop offset=".78" stopColor="var(--pelagic-orchid)" />
          <stop offset="1" stopColor="var(--pelagic-depth)" stopOpacity=".4" />
        </linearGradient>
        <linearGradient id={id + '-rays'} x2=".15" y2="1">
          <stop stopColor="var(--pelagic-pearl)" stopOpacity=".16" />
          <stop offset="1" stopColor="var(--pelagic-aqua)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1000" height="220" fill={paint('sky')} />
      <path
        fill={paint('sea')}
        d="M0 151 Q118 144 236 154 T487 155 Q616 143 760 156 T1000 151 V580 H0Z"
      />
      <path
        fill={paint('rays')}
        d="M11 208 L51 209 238 512Z M105 211 L190 209 300 538Z M286 212 L310 205 364 461Z M683 197 L746 199 615 478Z M850 205 L989 218 710 555Z"
      />
      {/* Broad, broken bands of refracted light indicate the floor through clear water. */}
      <g fill="var(--pelagic-pearl)" opacity=".13">
        <path d="M0 461 Q90 427 173 443 T325 438 Q275 460 210 453 T68 452 L0 479Z M157 491 Q241 472 291 481 T423 473 Q363 492 304 486 T157 491Z M640 455 Q736 421 794 435 T950 426 Q867 449 807 440 T640 455Z" />
        <path d="M0 531 Q74 492 128 510 T241 513 Q183 535 134 520 Q94 506 47 531 L61 548 Q45 535 26 537 L0 551Z M305 565 Q385 528 451 546 T593 536 Q521 567 459 554 T305 565Z M684 524 Q756 479 827 499 Q879 518 924 499 L1000 469 V479 Q948 488 922 511 Q874 533 827 509 Q770 483 684 524Z" />
      </g>
      <g fill="none" strokeLinecap="round">
        {streamers.map((d, i) => (
          <g key={d}>
            <path d={d} stroke={paint('silk')} strokeWidth={i === 1 ? 4.8 : 2.5} />
            <path
              d={d}
              stroke="var(--pelagic-pearl)"
              strokeWidth=".85"
              strokeDasharray="1 4"
              opacity=".68"
            />
          </g>
        ))}
        <path
          stroke="var(--pelagic-violet)"
          strokeWidth="1.1"
          d="M473 205 C488 256 440 267 454 294 S481 340 466 363 S417 402 431 426 M521 204 C541 249 489 280 521 308 S552 355 541 375 C516 421 568 435 571 457 S563 492 584 504"
        />
      </g>
      {/* The short folded zooids gather under the float before the finer lines separate. */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = 465 + i * 5.6;
        const length = 36 + 22 * Math.sin(i * 1.8) + 25 * Math.sin(i / 4);
        return (
          <path
            key={x}
            transform={`translate(${x} 205) scale(1 ${length / 64})`}
            fill={paint('silk')}
            d="M0 -6 C15 7 -5 13 3 21 S10 31 3 36 S-4 45 2 50 Q10 56 -1 64 Q4 55 -1 54 C-13 46 -3 40 -2 36 C3 30 -11 23 -7 16 S2 5 0 -6Z"
          />
        );
      })}
      <path
        fill={paint('surface')}
        d="M0 151 Q118 144 236 154 T487 155 Q616 143 760 156 T1000 151 V219 C885 232 799 219 707 212 S529 208 449 217 C279 236 221 204 103 211 Q49 216 0 221Z"
      />
      <g fill="var(--pelagic-blue)" opacity=".42">
        <path d="M0 156 Q65 147 130 151 Q58 152 0 162Z M178 160 Q248 157 310 161 T436 159 Q371 166 302 163 T178 160Z M679 157 Q751 155 823 161 Q749 158 679 160Z M882 155 Q944 147 1000 151 V154 Q947 153 882 155Z" />
        <path d="M0 194 C65 197 132 169 222 180 Q257 184 283 180 Q245 190 206 184 C131 177 80 205 0 201Z M698 188 C771 188 824 169 885 175 Q909 177 952 172 Q904 183 869 179 Q804 177 749 190Z" />
      </g>
      <g fill="var(--pelagic-pearl)" opacity=".59">
        <path d="M21 180 Q94 169 141 170 Q88 172 55 178Z M202 196 Q244 195 267 191 Q290 187 324 188 Q294 189 265 194Z M296 171 Q358 164 400 166 Q357 166 327 171Z M577 166 Q646 156 707 163 Q660 159 615 165Z M784 200 Q855 184 887 188 Q845 189 812 198Z M904 201 Q947 190 1000 193 V195 Q958 194 930 200Z" />
      </g>
      <path
        fill="var(--pelagic-violet)"
        opacity=".48"
        d="M388 192 C420 181 463 193 502 187 S599 177 661 184 Q623 187 579 188 L611 191 Q579 195 527 193 Q487 194 448 200 L459 196Z"
      />
      <path
        fill="var(--pelagic-orchid)"
        opacity=".56"
        d="M409 197 Q445 194 471 197 T542 193 Q511 203 478 200 T409 197Z M473 206 Q502 199 533 201 Q508 201 485 207Z"
      />
      <path fill={paint('film')} d={crest + ' Q525 192 416 157Z'} />
      {pleats.map(([x, y, endX, endY]) => (
        <g key={x}>
          <path
            fill="var(--pelagic-blue)"
            opacity=".55"
            d={`M${x} ${y + 1} Q${x + 1} ${y + 11} ${endX} ${endY} Q${endX - 7} ${endY - 3} ${x} ${y + 1}Z`}
          />
          <path
            fill="none"
            stroke="var(--pelagic-pearl)"
            strokeWidth="1.35"
            d={`M${x + 2} ${y + 3} Q${x + 4} ${y + 13} ${endX + 1} ${endY - 1}`}
          />
        </g>
      ))}
      <path d={crest} fill="none" stroke="var(--pelagic-orchid)" strokeWidth="2.1" />
      <path
        d={crest}
        fill="none"
        stroke="var(--pelagic-pearl)"
        strokeWidth="1.6"
        strokeDasharray="3 5 1 4"
      />
      <path fill={paint('float')} d={float} />
      <path fill={paint('opal')} d={float} />
      <g fill="var(--pelagic-pearl)" opacity=".47">
        <path d="M436 146 Q448 129 443 117 Q450 132 446 138Z M462 132 Q470 120 464 102 Q475 120 471 128Z M495 124 Q501 118 496 102 Q504 112 504 123Z M536 133 Q544 120 549 105 Q549 123 544 130Z M576 145 Q586 139 597 126 Q590 143 580 146Z" />
      </g>
      <path
        fill="var(--pelagic-violet)"
        opacity=".38"
        d="M400 183 Q414 181 433 185 T470 188 Q490 189 509 183 C525 179 537 184 555 181 Q577 177 596 181 Q572 181 555 185 Q532 183 509 188 Q477 198 451 192 T400 190Z"
      />
      <path
        fill="var(--pelagic-pearl)"
        opacity=".69"
        d="M414 168 Q427 142 462 135 Q434 146 426 160 Q419 171 414 168Z M470 138 Q475 127 484 128 Q483 133 480 138 Q481 147 470 138Z M499 125 Q516 120 534 128 Q512 124 499 125Z"
      />
      <path
        fill="var(--pelagic-orchid)"
        opacity=".73"
        d="M602 155 Q612 160 621 162 Q640 169 646 177 Q634 172 620 170Z"
      />
      <path
        fill="none"
        stroke="var(--pelagic-pearl)"
        strokeWidth="1.6"
        d="M398 190 Q412 193 428 189 M454 195 Q478 199 509 190 M573 185 Q591 182 613 185"
      />
      <path
        fill="none"
        stroke="var(--pelagic-aqua)"
        strokeWidth="2"
        d="M0 221 Q49 216 103 211 C221 204 279 236 449 217 S611 204 707 212 C799 219 885 232 1000 219"
      />
    </svg>
  );
}
