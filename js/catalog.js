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
        }
    ];
})();
