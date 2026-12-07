import { CircuitTrackMotion } from './circuit-track-motion';
import styles from './circuit-backdrop.module.css';

const corners = {
  left: {
    upper: [
      'M-16 146 H26 L49 169 V278 L69 298 V332 L111 374 H224 L266 416 V490 L324 548 H431',
      'M-16 52 H68 L119 103 H218 L263 148 V201 L302 240 H406 L454 288 H538 L580 330 H681',
      'M-16 68 H61 L112 119 H211 L247 155 V208 L286 247 H354 L402 295 H531 L579 343 H648',
      'M-16 84 H54 L105 135 H204 L231 162 V222',
      'M-16 165 H32 L92 225 V320 L166 394 H224 L270 440 V500 L326 556 H454 L504 606 H614',
      'M-16 289 H31 L62 320 V443 L119 500 H170 L239 569 V658 L301 720 H386',
      'M-16 308 H24 L47 331 V450 L112 515 H163 L223 575 V665 L281 723 V774 L326 819 H478 L534 875 H653',
      'M-16 524 H24 L68 568 V648 L116 696 H179 L215 732 V819',
      'M-16 640 H31 L62 671 V733 L97 768 H135',
    ],
    lower: [
      'M-16 728 H21 L45 752 V934 L88 977 H153 L198 1022 V1096 L247 1145 H312 L350 1183 H506 L547 1224 H641',
      'M-16 749 H13 L30 766 V945 L77 992 H146 L183 1029 V1103 L226 1146 V1242 L271 1287 H522',
      'M-16 944 H16 L34 962 V1095 L64 1125 H126 L171 1170 V1282',
    ],
    pads: [
      [431, 548],
      [681, 330],
      [648, 343],
      [231, 222],
      [614, 606],
      [386, 720],
      [653, 875],
      [215, 819],
      [135, 768],
      [641, 1224],
      [522, 1287],
      [171, 1282],
    ],
  },
  right: {
    upper: [
      'M-16 158 H23 L45 180 V331 L61 347 V366 L133 438 H300',
      'M-16 48 H82 L114 80 H198 L245 127 H333 L372 166 H430 L480 216 H600 L645 261 H700',
      'M-16 64 H75 L107 96 H191 L238 143 H326 L361 178 H405 L455 228 H580 L626 274 H668',
      'M-16 140 H29 L60 171 V321 L76 337 V358 L147 429 H262 L304 471 H430 L470 511 H640',
      'M-16 176 H17 L30 189 V338 L46 354 V374 L119 447 H216',
      'M-16 238 H12 L20 246 V429 L96 505 H185 L249 569 V611 L304 666',
      'M-16 380 H30 L64 414 V544 L134 614 H179 L238 673 V741 L282 785 H363 L412 834 H535 L581 880 H648',
      'M-16 400 H22 L48 426 V552 L127 631 H172 L221 680 V749 L260 788 V833',
      'M-16 606 H36 L80 650 V738 L127 785 H173',
    ],
    lower: [
      'M-16 768 H21 L47 794 V939 L92 984 V1008 L150 1066 H214 L254 1106 H317 L362 1151 H492 L537 1196 H642',
      'M-16 792 H13 L31 810 V947 L76 992 V1018 L136 1078 H202 L235 1111 V1240',
      'M-16 985 H17 L37 1005 V1144 L80 1187 H137 L176 1226 V1296',
    ],
    pads: [
      [300, 438],
      [700, 261],
      [668, 274],
      [640, 511],
      [216, 447],
      [304, 666],
      [648, 880],
      [260, 833],
      [173, 785],
      [642, 1196],
      [235, 1240],
      [176, 1296],
    ],
  },
};

export function CircuitBackdrop() {
  return (
    <div className={styles.backdrop} data-circuit-backdrop aria-hidden="true">
      {Object.entries(corners).map(([side, corner]) => (
        <svg
          key={side}
          className={styles.corner}
          viewBox="0 0 760 1360"
          focusable="false"
          data-circuit-corner={side}
          fill="none"
        >
          <g className={styles.traces}>
            {[...corner.upper, ...corner.lower].map((path) => (
              <path key={path} d={path} data-circuit-track />
            ))}
            {corner.pads.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
            ))}
          </g>
          <CircuitTrackMotion tracks={corner.upper} />
          <CircuitTrackMotion tracks={corner.lower} lower />
        </svg>
      ))}
    </div>
  );
}
