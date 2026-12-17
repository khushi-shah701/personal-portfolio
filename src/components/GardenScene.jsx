export default function GardenScene({ season, isNight }) {
  const isWinter = season === "winter";
  const isSpring = season === "spring";
  const isAutumn = season === "autumn";

  return (
    <div className="garden-scene" aria-hidden="true">
      {/* Rolling garden hills & winding garden path */}
      <svg
        className="garden-hills-svg"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path
          d="M0 150 C 260 95, 520 185, 810 135 C 1070 90, 1270 160, 1440 120 L1440 240 L0 240 Z"
          fill="var(--season-horizon-back)"
        />
        <path
          d="M0 176 C 340 136, 620 206, 940 162 C 1180 130, 1340 178, 1440 158 L1440 240 L0 240 Z"
          fill="var(--season-horizon-front)"
        />
        {/* Gentle winding garden walkway */}
        <path
          d="M520 240 C 610 205, 700 198, 760 176 C 805 160, 845 162, 870 166 C 820 182, 745 198, 695 240 Z"
          fill="var(--garden-path)"
        />
      </svg>

      {/* Left Creative Tree, Lantern & Garden Bushes */}
      <svg className="garden-cluster garden-cluster-left" viewBox="0 0 380 340" fill="none">
        {/* Soft garden bushes */}
        <path
          d="M-10 340 C-10 292, 32 278, 62 292 C78 272, 120 278, 132 302 C158 294, 186 312, 188 340 Z"
          fill="var(--garden-bush)"
        />

        {isWinter ? (
          <>
            {/* Creative blue-toned winter pines with subtle frost tips */}
            <g className="tree-canopy-sway">
              <rect x="64" y="252" width="14" height="72" rx="4" fill="var(--tree-trunk)" />
              <polygon points="71,108 18,224 124,224" fill="var(--tree-canopy-1)" />
              <polygon points="71,148 10,264 132,264" fill="var(--tree-canopy-2)" />
              <polygon points="71,108 55,142 87,142" fill="var(--tree-snow)" />
              <polygon points="71,148 52,182 90,182" fill="var(--tree-snow)" />
            </g>
            <g className="tree-canopy-sway-slow">
              <rect x="136" y="268" width="10" height="58" rx="3" fill="var(--tree-trunk)" />
              <polygon points="141,164 102,250 180,250" fill="var(--tree-canopy-2)" />
              <polygon points="141,192 96,276 186,276" fill="var(--tree-canopy-1)" />
              <polygon points="141,164 128,192 154,192" fill="var(--tree-snow)" />
            </g>
          </>
        ) : (
          /* Creative curved artistic tree */
          <g>
            <path
              d="M84 328 C86 270, 74 235, 86 186 C94 156, 114 134, 134 118"
              stroke="var(--tree-trunk)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M84 218 C64 196, 48 180, 38 158"
              stroke="var(--tree-trunk)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M90 198 C114 184, 134 176, 152 162"
              stroke="var(--tree-trunk)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <g className="tree-canopy-sway">
              <circle cx="46" cy="142" r="42" fill="var(--tree-canopy-2)" />
              <circle cx="152" cy="148" r="46" fill="var(--tree-canopy-2)" />
              <circle cx="98" cy="98" r="56" fill="var(--tree-canopy-1)" />
              <circle cx="62" cy="122" r="40" fill="var(--tree-canopy-1)" />
              <circle cx="132" cy="120" r="42" fill="var(--tree-canopy-1)" />
              {isSpring && (
                <>
                  <circle cx="72" cy="84" r="7" fill="var(--garden-flower-1)" />
                  <circle cx="118" cy="78" r="6" fill="var(--garden-flower-2)" />
                  <circle cx="48" cy="126" r="6" fill="var(--garden-flower-1)" />
                  <circle cx="144" cy="136" r="7" fill="var(--garden-flower-2)" />
                  <circle cx="104" cy="116" r="5" fill="var(--garden-flower-1)" />
                </>
              )}
              {isAutumn && (
                <>
                  <circle cx="76" cy="92" r="9" fill="var(--garden-flower-1)" />
                  <circle cx="130" cy="108" r="8" fill="var(--garden-flower-2)" />
                  <circle cx="52" cy="134" r="7" fill="var(--garden-flower-2)" />
                </>
              )}
            </g>
          </g>
        )}

        {/* Garden Lantern Post (lights up softly at night) */}
        <g>
          <path
            d="M214 334 V216 C214 198, 236 196, 236 212"
            stroke="var(--tree-trunk)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <rect
            x="228"
            y="212"
            width="16"
            height="20"
            rx="4"
            fill="var(--garden-lantern-glow)"
            stroke="var(--tree-trunk)"
            strokeWidth="2.5"
          />
          <circle
            cx="236"
            cy="222"
            r={isNight ? "34" : "18"}
            fill="var(--garden-lantern-glow)"
            opacity={isNight ? "0.6" : "0.22"}
          />
        </g>

        {/* Swaying garden grass & flowers */}
        <g className="garden-sway">
          <path
            d="M28 336 Q20 306 12 290 M36 336 Q38 302 44 286 M152 336 Q146 310 138 296 M160 336 Q168 308 176 294 M262 338 Q256 316 250 302 M270 338 Q278 314 286 302"
            stroke="var(--garden-bush)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="38" cy="296" r="6" fill="var(--garden-flower-1)" />
          <circle cx="38" cy="296" r="2.3" fill="var(--garden-flower-center)" />
          <circle cx="158" cy="300" r="5.5" fill="var(--garden-flower-2)" />
          <circle cx="158" cy="300" r="2.2" fill="var(--garden-flower-center)" />
          <circle cx="268" cy="308" r="5" fill="var(--garden-flower-1)" />
          <circle cx="268" cy="308" r="2" fill="var(--garden-flower-center)" />
        </g>
      </svg>

      {/* Right Creative Twin Trees, Garden Fence & Meadow */}
      <svg className="garden-cluster garden-cluster-right" viewBox="0 0 380 340" fill="none">
        {/* Low garden picket fence silhouette */}
        <g stroke="var(--garden-fence)" strokeWidth="3.5" strokeLinecap="round">
          <line x1="88" y1="304" x2="210" y2="304" />
          <line x1="88" y1="320" x2="210" y2="320" />
          <line x1="100" y1="292" x2="100" y2="334" />
          <line x1="126" y1="292" x2="126" y2="334" />
          <line x1="152" y1="292" x2="152" y2="334" />
          <line x1="178" y1="292" x2="178" y2="334" />
          <line x1="204" y1="292" x2="204" y2="334" />
        </g>

        {/* Rounded garden bushes */}
        <path
          d="M190 340 C196 306, 224 294, 248 302 C268 274, 316 276, 336 298 C358 286, 390 298, 390 340 Z"
          fill="var(--garden-bush)"
        />

        {isWinter ? (
          <g className="tree-canopy-sway-slow">
            <rect x="294" y="246" width="14" height="80" rx="4" fill="var(--tree-trunk)" />
            <polygon points="301,94 244,218 358,218" fill="var(--tree-canopy-1)" />
            <polygon points="301,138 234,264 368,264" fill="var(--tree-canopy-2)" />
            <polygon points="301,94 283,132 319,132" fill="var(--tree-snow)" />
            <polygon points="301,138 280,176 322,176" fill="var(--tree-snow)" />
          </g>
        ) : (
          <g>
            {/* Smaller companion garden tree */}
            <path
              d="M236 332 C236 292, 232 266, 240 236"
              stroke="var(--tree-trunk)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <g className="tree-canopy-sway-slow">
              <circle cx="240" cy="212" r="34" fill="var(--tree-canopy-2)" />
              <circle cx="224" cy="222" r="24" fill="var(--tree-canopy-1)" />
              {isSpring && (
                <circle cx="246" cy="204" r="5.5" fill="var(--garden-flower-2)" />
              )}
            </g>

            {/* Tall creative garden tree */}
            <path
              d="M312 332 C308 268, 318 220, 302 164 C294 138, 280 120, 266 106"
              stroke="var(--tree-trunk)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M310 198 C332 180, 346 164, 354 142"
              stroke="var(--tree-trunk)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <g className="tree-canopy-sway">
              <circle cx="268" cy="116" r="46" fill="var(--tree-canopy-2)" />
              <circle cx="344" cy="134" r="44" fill="var(--tree-canopy-2)" />
              <circle cx="308" cy="88" r="54" fill="var(--tree-canopy-1)" />
              <circle cx="328" cy="112" r="42" fill="var(--tree-canopy-1)" />
              {isSpring && (
                <>
                  <circle cx="288" cy="78" r="7" fill="var(--garden-flower-1)" />
                  <circle cx="332" cy="84" r="6" fill="var(--garden-flower-2)" />
                  <circle cx="264" cy="114" r="6" fill="var(--garden-flower-2)" />
                  <circle cx="346" cy="130" r="6.5" fill="var(--garden-flower-1)" />
                </>
              )}
              {isAutumn && (
                <>
                  <circle cx="292" cy="82" r="8" fill="var(--garden-flower-1)" />
                  <circle cx="336" cy="108" r="7.5" fill="var(--garden-flower-2)" />
                </>
              )}
            </g>
          </g>
        )}

        {/* Right garden grass & blooms */}
        <g className="garden-sway">
          <path
            d="M112 336 Q106 312 98 296 M120 336 Q124 310 132 294 M222 336 Q216 312 210 298 M230 336 Q236 310 244 296 M350 336 Q344 308 336 292 M358 336 Q366 310 374 294"
            stroke="var(--garden-bush)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="114" cy="304" r="5.5" fill="var(--garden-flower-2)" />
          <circle cx="114" cy="304" r="2.2" fill="var(--garden-flower-center)" />
          <circle cx="226" cy="302" r="6" fill="var(--garden-flower-1)" />
          <circle cx="226" cy="302" r="2.3" fill="var(--garden-flower-center)" />
          <circle cx="354" cy="300" r="5.5" fill="var(--garden-flower-2)" />
          <circle cx="354" cy="300" r="2.2" fill="var(--garden-flower-center)" />
        </g>
      </svg>
    </div>
  );
}
