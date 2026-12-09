window.SONIX_CATALOG = (function () {
    const ARTWORK = {
        openBack: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <path d="M36 62 C36 28, 124 28, 124 62" stroke="#9aa7bd" stroke-width="6" stroke-linecap="round"/>
                <path d="M44 58 C44 34, 116 34, 116 58" stroke="#e69d45" stroke-width="2" stroke-linecap="round"/>
                <rect x="24" y="56" width="24" height="40" rx="12" fill="#171d2b" stroke="#e69d45" stroke-width="2"/>
                <rect x="112" y="56" width="24" height="40" rx="12" fill="#171d2b" stroke="#e69d45" stroke-width="2"/>
                <ellipse cx="36" cy="76" rx="6" ry="12" stroke="#6c7a94" stroke-width="1.5" stroke-dasharray="2 2"/>
                <ellipse cx="124" cy="76" rx="6" ry="12" stroke="#6c7a94" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M36 96 L48 112 M124 96 L112 112" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
        `,
        closedBack: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <path d="M34 60 C34 24, 126 24, 126 60" stroke="#9aa7bd" stroke-width="7" stroke-linecap="round"/>
                <rect x="22" y="54" width="26" height="44" rx="11" fill="#1e2638" stroke="#9aa7bd" stroke-width="2"/>
                <rect x="112" y="54" width="26" height="44" rx="11" fill="#1e2638" stroke="#9aa7bd" stroke-width="2"/>
                <circle cx="35" cy="76" r="7" fill="#090b10" stroke="#e69d45" stroke-width="2"/>
                <circle cx="125" cy="76" r="7" fill="#090b10" stroke="#e69d45" stroke-width="2"/>
                <path d="M35 98 C35 110, 52 114, 64 114" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `,
        planar: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <path d="M34 64 C34 26, 126 26, 126 64" stroke="#6c7a94" stroke-width="5" stroke-linecap="round"/>
                <circle cx="38" cy="76" r="22" fill="#171d2b" stroke="#9aa7bd" stroke-width="2"/>
                <circle cx="122" cy="76" r="22" fill="#171d2b" stroke="#9aa7bd" stroke-width="2"/>
                <g stroke="#e69d45" stroke-width="1.8" stroke-linecap="round">
                    <line x1="28" y1="68" x2="48" y2="68"/><line x1="26" y1="76" x2="50" y2="76"/><line x1="28" y1="84" x2="48" y2="84"/>
                    <line x1="112" y1="68" x2="132" y2="68"/><line x1="110" y1="76" x2="134" y2="76"/><line x1="112" y1="84" x2="132" y2="84"/>
                </g>
                <circle cx="38" cy="76" r="15" stroke="#38bdf8" stroke-width="1" stroke-opacity="0.6"/>
                <circle cx="122" cy="76" r="15" stroke="#38bdf8" stroke-width="1" stroke-opacity="0.6"/>
            </svg>
        `,
        iem: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <path d="M24 92 C18 68, 32 42, 54 44" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M136 92 C142 68, 128 42, 106 44" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M44 46 C58 34, 74 44, 72 62 C70 76, 52 80, 42 70 C36 62, 36 52, 44 46Z" fill="#171d2b" stroke="#e69d45" stroke-width="2"/>
                <path d="M116 46 C102 34, 86 44, 88 62 C90 76, 108 80, 118 70 C124 62, 124 52, 116 46Z" fill="#171d2b" stroke="#e69d45" stroke-width="2"/>
                <circle cx="56" cy="58" r="5" fill="#e69d45" fill-opacity="0.4" stroke="#e69d45"/>
                <circle cx="104" cy="58" r="5" fill="#e69d45" fill-opacity="0.4" stroke="#e69d45"/>
            </svg>
        `,
        dacAmp: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <rect x="20" y="38" width="120" height="48" rx="8" fill="#171d2b" stroke="#9aa7bd" stroke-width="2"/>
                <circle cx="112" cy="62" r="14" fill="#090b10" stroke="#e69d45" stroke-width="2.4"/>
                <line x1="112" y1="62" x2="121" y2="53" stroke="#e69d45" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="42" cy="62" r="6" fill="#090b10" stroke="#38bdf8" stroke-width="1.8"/>
                <circle cx="62" cy="62" r="4.5" fill="#090b10" stroke="#9aa7bd" stroke-width="1.8"/>
                <rect x="76" y="54" width="14" height="5" rx="2" fill="#34d399"/>
                <rect x="76" y="65" width="14" height="5" rx="2" fill="#6c7a94"/>
            </svg>
        `,
        dongleDac: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <rect x="18" y="52" width="22" height="16" rx="3" fill="#171d2b" stroke="#9aa7bd" stroke-width="1.8"/>
                <path d="M40 60 L64 60" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <rect x="64" y="42" width="66" height="36" rx="7" fill="#171d2b" stroke="#e69d45" stroke-width="2"/>
                <circle cx="84" cy="60" r="5" fill="#090b10" stroke="#34d399" stroke-width="1.8"/>
                <rect x="100" y="52" width="18" height="6" rx="3" fill="#6c7a94"/>
                <rect x="100" y="63" width="18" height="6" rx="3" fill="#6c7a94"/>
                <circle cx="140" cy="54" r="4" fill="#090b10" stroke="#9aa7bd" stroke-width="1.6"/>
                <circle cx="140" cy="66" r="4.5" fill="#090b10" stroke="#e69d45" stroke-width="1.6"/>
            </svg>
        `,
        monitor: `
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
                <rect x="26" y="18" width="46" height="84" rx="6" fill="#171d2b" stroke="#9aa7bd" stroke-width="2"/>
                <rect x="88" y="18" width="46" height="84" rx="6" fill="#171d2b" stroke="#9aa7bd" stroke-width="2"/>
                <circle cx="49" cy="39" r="9" fill="#090b10" stroke="#38bdf8" stroke-width="1.8"/>
                <circle cx="111" cy="39" r="9" fill="#090b10" stroke="#38bdf8" stroke-width="1.8"/>
                <circle cx="49" cy="74" r="16" fill="#f1f5f9" fill-opacity="0.9" stroke="#e69d45" stroke-width="2.2"/>
                <circle cx="111" cy="74" r="16" fill="#f1f5f9" fill-opacity="0.9" stroke="#e69d45" stroke-width="2.2"/>
                <circle cx="49" cy="74" r="5" fill="#090b10"/>
                <circle cx="111" cy="74" r="5" fill="#090b10"/>
            </svg>
        `
    };

    return [
        {
            id: "hd-650-ref",
            brand: "Sennheiser",
            name: "HD 650 Reference",
            category: "headphones",
            categoryLabel: "Headphones",
            price: 34990,
            rating: 4.8,
            summary: "Natural midrange timbre and effortless vocal texture for long studio sessions.",
            driver: "42mm Open-Back Dynamic",
            frequency: "10 Hz – 41 kHz",
            impedance: "300 Ω",
            sensitivity: "103 dB / 1Vrms",
            amplification: "Dedicated Amp Recommended",
            connectivity: "3.0m Detachable 6.35mm",
            weight: "260 g",
            bestFor: "Vocal Mixing & Long Listening",
            tuning: { bass: 66, mids: 94, treble: 72, stage: 74, detail: 84 },
            pros: [
                "Benchmark midrange clarity and timbre accuracy",
                "Lightweight open-back chassis with replaceable pads",
                "Non-fatiguing treble even over multi-hour sessions"
            ],
            artwork: ARTWORK.openBack
        },
        {
            id: "sundara-planar",
            brand: "HIFIMAN",
            name: "Sundara Studio",
            category: "headphones",
            categoryLabel: "Headphones",
            price: 24990,
            rating: 4.7,
            summary: "Ultra-thin planar diaphragm delivering fast transients and wide lateral staging.",
            driver: "Open-Back Planar Magnetic",
            frequency: "6 Hz – 75 kHz",
            impedance: "32 Ω",
            sensitivity: "92 dB / mW",
            amplification: "Moderate Current Amp Helpful",
            connectivity: "Dual 3.5mm to 3.5mm / 6.35mm",
            weight: "372 g",
            bestFor: "Instrumental Separation & Mastering",
            tuning: { bass: 72, mids: 86, treble: 88, stage: 90, detail: 91 },
            pros: [
                "Crisp planar transient speed with linear bass roll-off",
                "Expansive stereo imaging for orchestral and acoustic tracks",
                "Low distortion across high listening volumes"
            ],
            artwork: ARTWORK.planar
        },
        {
            id: "ath-m50x",
            brand: "Audio-Technica",
            name: "ATH-M50x Closed",
            category: "headphones",
            categoryLabel: "Headphones",
            price: 13499,
            rating: 4.5,
            summary: "Swiveling closed-back studio monitor headphones built for isolation and punchy tracking.",
            driver: "45mm Closed-Back Dynamic",
            frequency: "15 Hz – 28 kHz",
            impedance: "38 Ω",
            sensitivity: "99 dB / mW",
            amplification: "Drives Cleanly from Any Source",
            connectivity: "Coiled & Straight 3.5mm / 6.35mm",
            weight: "285 g",
            bestFor: "Vocal Tracking & Commute Isolation",
            tuning: { bass: 84, mids: 76, treble: 82, stage: 62, detail: 79 },
            pros: [
                "Strong passive sound isolation for noisy studios or travel",
                "Foldable metal-reinforced headband with 90° swiveling cups",
                "Energetic low-end punch easy to drive without an external amp"
            ],
            artwork: ARTWORK.closedBack
        },
        {
            id: "s12-pro-iem",
            brand: "Letshuoer",
            name: "S12 Pro Planar",
            category: "iems",
            categoryLabel: "IEMs",
            price: 11990,
            rating: 4.6,
            summary: "Energetic 14.8mm planar in-ear monitor with modular 2.5/3.5/4.4mm terminations.",
            driver: "14.8mm Planar Magnetic",
            frequency: "20 Hz – 20 kHz",
            impedance: "16 Ω",
            sensitivity: "102 dB / mW",
            amplification: "Easy to Drive (Dongle / Laptop)",
            connectivity: "0.78mm 2-Pin Modular Cable",
            weight: "11 g (earpieces)",
            bestFor: "Portable Detail & Electronic Music",
            tuning: { bass: 82, mids: 78, treble: 89, stage: 80, detail: 90 },
            pros: [
                "Flagship-grade micro-detail retrieval under ₹12,000",
                "CNC aluminum shells with swappable balanced plugs",
                "Snappy sub-bass impact without mid-bass bleed"
            ],
            artwork: ARTWORK.iem
        },
        {
            id: "blessing-3-iem",
            brand: "Moondrop",
            name: "Blessing 3 Hybrid",
            category: "iems",
            categoryLabel: "IEMs",
            price: 27990,
            rating: 4.8,
            summary: "Dual horizontally-opposed dynamic woofers paired with four balanced armatures.",
            driver: "2DD + 4BA 3-Way Crossover",
            frequency: "10 Hz – 30 kHz",
            impedance: "14.8 Ω",
            sensitivity: "120 dB / Vrms",
            amplification: "Low-Noise Output (<1Ω)",
            connectivity: "0.78mm 2-Pin 3.5mm",
            weight: "16 g (earpieces)",
            bestFor: "Reference Monitoring & Harman Neutrality",
            tuning: { bass: 78, mids: 90, treble: 86, stage: 84, detail: 93 },
            pros: [
                "Clean separation across sub-bass, mids, and upper harmonics",
                "Low distortion twin dynamic woofer module",
                "Transparent studio-reference presentation"
            ],
            artwork: ARTWORK.iem
        },
        {
            id: "truthear-zero-red",
            brand: "Truthear x Crinacle",
            name: "ZERO:RED Dual DD",
            category: "iems",
            categoryLabel: "IEMs",
            price: 4990,
            rating: 4.7,
            summary: "Dual-woofer neutral IEM with included 10Ω impedance adapter for an instant sub-bass shelf.",
            driver: "10mm + 7.8mm Dual Dynamic",
            frequency: "20 Hz – 40 kHz",
            impedance: "17.5 Ω",
            sensitivity: "117.5 dB / Vrms",
            amplification: "Easy to Drive (Phone / Dongle)",
            connectivity: "0.78mm 2-Pin + 10Ω Adapter",
            weight: "12 g (earpieces)",
            bestFor: "Entry Neutral Reference & Gaming",
            tuning: { bass: 79, mids: 87, treble: 80, stage: 76, detail: 81 },
            pros: [
                "Accurate IEF-neutral midrange tuning under ₹5,000",
                "Included 10Ω adapter adds clean warmth on demand",
                "Low acoustic distortion across crossover frequencies"
            ],
            artwork: ARTWORK.iem
        },
        {
            id: "k7-dac-amp",
            brand: "FiiO",
            name: "K7 Balanced Desktop",
            category: "dac-amps",
            categoryLabel: "DAC / Amps",
            price: 18990,
            rating: 4.7,
            summary: "Dual AK4493SEQ DAC chips paired with THX AAA 788+ balanced amplification.",
            driver: "Dual AK4493SEQ + THX AAA 788+",
            frequency: "20 Hz – 50 kHz (±0.5dB)",
            impedance: "< 1 Ω Output",
            sensitivity: "2000 mW @ 32 Ω (Balanced)",
            amplification: "Desktop Headphone Source",
            connectivity: "USB-C, Coaxial, Optical, RCA, 4.4mm",
            weight: "610 g",
            bestFor: "Driving 300Ω & Planar Headphones",
            tuning: { bass: 85, mids: 92, treble: 90, stage: 88, detail: 92 },
            pros: [
                "Clean 2W balanced output drives low-sensitivity planars easily",
                "Dead-silent noise floor for sensitive multi-BA IEMs",
                "ADC volume curve eliminates low-volume channel imbalance"
            ],
            artwork: ARTWORK.dacAmp
        },
        {
            id: "ifi-zen-dac-v2",
            brand: "iFi Audio",
            name: "ZEN DAC V2",
            category: "dac-amps",
            categoryLabel: "DAC / Amps",
            price: 17999,
            rating: 4.6,
            summary: "Warm Burr-Brown TrueNative desktop DAC/amp featuring analog TrueBass boost.",
            driver: "Burr-Brown TrueNative + XMOS 16-Core",
            frequency: "20 Hz – 45 kHz",
            impedance: "< 1 Ω Output",
            sensitivity: "330 mW @ 32 Ω (Balanced)",
            amplification: "USB-Powered Desktop DAC/Amp",
            connectivity: "USB 3.0 Type-B, 4.4mm, 6.35mm, RCA",
            weight: "491 g",
            bestFor: "Musical Warmth & Desktop Speakers",
            tuning: { bass: 88, mids: 89, treble: 83, stage: 84, detail: 86 },
            pros: [
                "Analog TrueBass circuit adds sub-bass fullness without muddiness",
                "Smooth metallic volume pot with balanced 4.4mm Pentaconn output",
                "Works bus-powered over USB without needing a wall adapter"
            ],
            artwork: ARTWORK.dacAmp
        },
        {
            id: "dawn-pro-dongle",
            brand: "Moondrop",
            name: "Dawn Pro Portable",
            category: "dac-amps",
            categoryLabel: "DAC / Amps",
            price: 4799,
            rating: 4.7,
            summary: "Pocket-sized dual CS43131 USB-C DAC/amp delivering 4Vrms balanced output and 100-step volume.",
            driver: "Dual Cirrus Logic CS43131",
            frequency: "5 Hz – 82 kHz (±1dB)",
            impedance: "< 0.5 Ω Output",
            sensitivity: "4Vrms / 120mW @ 32 Ω (4.4mm)",
            amplification: "Portable USB-C Dongle DAC",
            connectivity: "Detachable USB-C, 3.5mm + 4.4mm",
            weight: "13 g",
            bestFor: "Mobile IEMs & Laptop Listening",
            tuning: { bass: 82, mids: 90, treble: 89, stage: 82, detail: 91 },
            pros: [
                "131 dB dynamic range with zero audible hiss on sensitive IEMs",
                "Independent 100-step hardware volume buttons on aluminum shell",
                "Detachable USB-C cable compatible with Android, Linux, and macOS"
            ],
            artwork: ARTWORK.dongleDac
        },
        {
            id: "hs5-monitor",
            brand: "Yamaha",
            name: "HS5 Nearfield Pair",
            category: "monitors",
            categoryLabel: "Studio Monitors",
            price: 33990,
            rating: 4.6,
            summary: "Uncolored bi-amplified studio reference monitors engineered to reveal mix flaws.",
            driver: "5\" Cone Woofer + 1\" Dome Tweeter",
            frequency: "54 Hz – 30 kHz (-10dB)",
            impedance: "10 kΩ Balanced Input",
            sensitivity: "70W Bi-Amp per Speaker",
            amplification: "Active Powered Monitors",
            connectivity: "Balanced XLR & 6.35mm TRS",
            weight: "5.3 kg (each)",
            bestFor: "Desk Mixing & Nearfield Production",
            tuning: { bass: 64, mids: 93, treble: 84, stage: 92, detail: 89 },
            pros: [
                "Honest midrange translates reliably across consumer playback gear",
                "Room control & high-trim switches for tight desk placement",
                "Low-resonance MDF enclosure with rear bass-reflex port"
            ],
            artwork: ARTWORK.monitor
        },
        {
            id: "krk-rokit5-g4",
            brand: "KRK",
            name: "Rokit 5 G4 Pair",
            category: "monitors",
            categoryLabel: "Studio Monitors",
            price: 31990,
            rating: 4.6,
            summary: "Kevlar-driver studio monitors featuring built-in LCD DSP room EQ and front bass port.",
            driver: "5\" Kevlar Woofer + 1\" Kevlar Tweeter",
            frequency: "43 Hz – 40 kHz",
            impedance: "5.12 kΩ Balanced Input",
            sensitivity: "55W Class-D Bi-Amp per Speaker",
            amplification: "Active DSP Powered Monitors",
            connectivity: "Balanced XLR / 6.35mm Combo Jack",
            weight: "4.85 kg (each)",
            bestFor: "Beat Production & Untreated Rooms",
            tuning: { bass: 84, mids: 84, treble: 83, stage: 88, detail: 85 },
            pros: [
                "Front-firing slot port allows closer placement near walls",
                "25 onboard DSP room-tuning EQ presets via rear LCD screen",
                "Matching Kevlar cones minimize listener ear fatigue"
            ],
            artwork: ARTWORK.monitor
        },
        {
            id: "eris-35-monitors",
            brand: "PreSonus",
            name: "Eris 3.5 Gen 2 Pair",
            category: "monitors",
            categoryLabel: "Studio Monitors",
            price: 9999,
            rating: 4.4,
            summary: "Compact desktop reference speakers with woven-composite woofers and front headphone jack.",
            driver: "3.5\" Woven Composite + 1\" Silk Dome",
            frequency: "80 Hz – 20 kHz",
            impedance: "10 kΩ Balanced / Unbalanced",
            sensitivity: "50W Class-AB Total System",
            amplification: "Active Compact Desk Pair",
            connectivity: "6.35mm TRS, RCA, Front 3.5mm Aux",
            weight: "3.1 kg (pair)",
            bestFor: "Compact Study Desks & Video Editing",
            tuning: { bass: 62, mids: 82, treble: 80, stage: 78, detail: 77 },
            pros: [
                "Small footprint fits tight hostel or home-office desks easily",
                "Rear high/low acoustic tuning knobs adapt to corner placement",
                "Front-panel volume knob, aux input, and headphone bypass"
            ],
            artwork: ARTWORK.monitor
        }
    ];
})();
