import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// --- Assets / Icons (Geometric & Scientific) ---
const Icons = {
    DoubleLayer: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="15" cy="15" r="12" stroke="currentColor" strokeWidth="2" strokeOpacity="0.5" />
            <circle cx="25" cy="25" r="12" stroke="currentColor" strokeWidth="2" />
        </svg>
    ),
    PuzzleMerge: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M10 10 L20 20 L10 30" stroke="currentColor" strokeWidth="2" />
            <path d="M30 10 L20 20 L30 30" stroke="currentColor" strokeWidth="2" />
            <rect x="18" y="18" width="4" height="4" fill="currentColor" />
        </svg>
    ),
    ReverseCode: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M10 20 H30" stroke="currentColor" strokeWidth="2" />
            <path d="M10 20 L15 15" stroke="currentColor" strokeWidth="2" />
            <path d="M10 20 L15 25" stroke="currentColor" strokeWidth="2" />
            <path d="M30 20 L25 15" stroke="currentColor" strokeWidth="2" />
            <path d="M30 20 L25 25" stroke="currentColor" strokeWidth="2" />
            <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
    ),
    WaveFlow: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M5 20 Q 12.5 10, 20 20 T 35 20" stroke="currentColor" strokeWidth="2" />
            <path d="M5 28 Q 12.5 18, 20 28 T 35 28" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        </svg>
    ),
    ClassicScroll: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="8" y="5" width="24" height="30" rx="2" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="28" x2="20" y2="28" stroke="currentColor" strokeWidth="2" />
        </svg>
    )
};

const techniques = [
    {
        id: 1,
        title: "1. 掛詞 (Double Meaning)",
        Icon: Icons.DoubleLayer,
        themeColor: "#E6FFFA",
        accentColor: "#319795",
        animationType: "double_layer",
        content: (
            <>
                <p>一つの言葉に二つの意味を重ね合わせ、文脈に深みを与えています。</p>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                    <li style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.6)', borderRadius: '8px' }}>
                        <strong>「身を尽くし」</strong><br />
                        全力を尽くして（努力）。<br />
                        <strong>「澪標（みおつくし）」</strong>。難波の海路を示す杭。
                    </li>
                    <li style={{ padding: '1rem', background: 'rgba(255,255,255,0.6)', borderRadius: '8px' }}>
                        <strong>「着く波（つくば）」</strong><br />
                        到着する波。<br />
                        開催地 <strong>「筑波」</strong>。
                    </li>
                </ul>
            </>
        ),
        highlightLines: [1, 3]
    },
    {
        id: 2,
        title: "2. 折句 (Hidden Words)",
        Icon: Icons.PuzzleMerge,
        themeColor: "#FFFAF0",
        accentColor: "#DD6B20",
        animationType: "merge",
        content: (
            <>
                <p>句の継ぎ目に、特定の言葉を忍ばせる技巧です。</p>
                <div style={{ margin: '1rem 0', padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '4px solid #DD6B20' }}>
                    第2句末<strong>「来し」</strong> + 第3句頭<strong>「縁」</strong><br />
                    <div style={{ textAlign: 'center', margin: '1rem 0', fontSize: '1.2rem', fontWeight: 'bold' }}>⬇ 合体 ⬇</div>
                    <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#DD6B20', display: 'block', textAlign: 'center' }}>甲子園</span>
                </div>
            </>
        ),
        highlightLines: [1, 2]
    },
    {
        id: 3,
        title: "3. 倒語 (Hidden Code)",
        Icon: Icons.ReverseCode,
        themeColor: "#EBF8FF",
        accentColor: "#3182CE",
        animationType: "reverse",
        content: (
            <>
                <p>あるフレーズを逆さに読むことで、真の意味が浮かび上がります。</p>
                <div style={{ margin: '1rem 0', padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '4px solid #3182CE' }}>
                    結句<strong>「貫くが勝ち」</strong><br />
                    つらぬ<strong>く・が・か</strong>・ち<br />
                    <div style={{ textAlign: 'center', margin: '0.5rem 0', color: '#3182CE', fontWeight: 'bold' }}>⬇ 逆さ読み ⬇</div>
                    <strong style={{ fontSize: '1.5rem', display: 'block', textAlign: 'center' }}>か・が・く (科学)</strong>
                </div>
            </>
        ),
        highlightLines: [4]
    },
    {
        id: 4,
        title: "4. 縁語 (Imagery Chain)",
        Icon: Icons.WaveFlow,
        themeColor: "#F0F4FF",
        accentColor: "#5A67D8",
        animationType: "wave",
        content: (
            <>
                <p>「海・波」のイメージで言葉を繋ぎ、リズムを生み出しています。</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                    <span style={{ padding: '0.5rem 1rem', background: '#E6FFFA', borderRadius: '20px', border: '1px solid #5A67D8', color: '#5A67D8' }}>難波より</span>
                    →
                    <span style={{ padding: '0.5rem 1rem', background: '#E6FFFA', borderRadius: '20px', border: '1px solid #5A67D8', color: '#5A67D8' }}>澪標</span>
                    →
                    <span style={{ padding: '0.5rem 1rem', background: '#E6FFFA', borderRadius: '20px', border: '1px solid #5A67D8', color: '#5A67D8' }}>着く波</span>
                </div>
            </>
        ),
        highlightLines: [0, 1, 3]
    },
    {
        id: 5,
        title: "5. 本歌取り (Allusion)",
        Icon: Icons.ClassicScroll,
        themeColor: "#F7FAFC",
        accentColor: "#718096",
        animationType: "classic",
        content: (
            <>
                <p>元良親王の和歌（百人一首）を借用し、格調高さを演出。</p>
                <div style={{ margin: '1rem 0', padding: '1.5rem', background: '#FFF5F5', borderRadius: '8px', fontStyle: 'italic', letterSpacing: '0.05em', color: '#742A2A', border: '1px solid #FC8181', fontFamily: '"YuMincho", "Hiragino Mincho ProN", serif' }}>
                    「わびぬれば 今はたおなじ<br />
                    <strong>難波なる みをつくし</strong>ても<br />
                    逢はむとぞ思ふ」
                </div>
            </>
        ),
        highlightLines: [0, 1]
    }
];

const AnalysisSection = () => {
    const [activeTechnique, setActiveTechnique] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const currentTheme = techniques[activeTechnique]?.themeColor || "#fff";

    return (
        <div style={{ background: '#fcfcfc' }}>
            <div className="analysis-container" style={{ position: 'relative' }}>
                <div
                    className="layout-wrapper"
                    style={{
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        // Remove minHeight constraint so it naturally ends
                    }}
                >
                    {/* Sticky Tanka Pane */}
                    <motion.div
                        animate={{ backgroundColor: currentTheme }}
                        transition={{ duration: 0.8 }}
                        style={{
                            flex: 1,
                            position: isMobile ? 'relative' : 'sticky',
                            top: 0,
                            height: isMobile ? 'auto' : '100vh',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '2rem',
                            zIndex: 10,
                            overflow: 'hidden'
                        }}
                    >
                        <StickyTanka activeTechnique={activeTechnique} isMobile={isMobile} />
                    </motion.div>

                    {/* Scrollable Explanations Pane */}
                    <div style={{ flex: 1, paddingBottom: '0', background: isMobile ? 'white' : 'transparent', perspective: '1000px' }}>
                        {!isMobile && <div style={{ height: '30vh' }} />}
                        {techniques.map((tech, index) => (
                            <TechniqueCard
                                key={tech.id}
                                data={tech}
                                index={index}
                                setActive={setActiveTechnique}
                                isActive={activeTechnique === index}
                                isMobile={isMobile}
                            />
                        ))}
                        {!isMobile && <div style={{ height: '30vh' }} />}
                    </div>
                </div>
            </div>

            {/* --- Play Zone (Full Width, No Tanka) --- */}
            <div style={{
                padding: isMobile ? '3rem 1rem' : '5rem 2rem',
                background: 'linear-gradient(180deg, #F0F4FF 0%, #E6FFFA 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4rem'
            }}>
                <h2 style={{ fontSize: '2rem', color: '#2C5282', textAlign: 'center', fontWeight: 'bold', marginBottom: '-2rem' }}>
                    応援 & 運試しゾーン
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', maxWidth: '1200px', width: '100%' }}>
                    {/* Playful Support Button */}
                    <PlayfulSupportSection />

                    {/* Scientific Omikuji */}
                    <ScienceOmikuji />
                </div>
            </div>
        </div>
    );
};

// --- Complex Tanka Animation Component ---
const StickyTanka = ({ activeTechnique, isMobile }) => {
    const data = techniques[activeTechnique];
    const type = data?.animationType;

    // Base lines
    const lines = [
        "難波より",
        "身を尽くし来し",
        "縁なれば",
        "着く波の峰",
        "貫くが勝ち"
    ];

    return (
        <div style={{
            fontFamily: 'var(--font-family-serif)',
            fontSize: isMobile ? '1.5rem' : '2.2rem',
            lineHeight: 2.2,
            textAlign: 'center',
            fontWeight: '500',
            position: 'relative',
            minHeight: '400px', // Reserve space
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {lines.map((line, index) => {
                const isActive = data?.highlightLines.includes(index);

                // --- Tech 1: Double Layer (Ghosting) ---
                if (type === 'double_layer' && isActive) {
                    return (
                        <div key={index} style={{ position: 'relative' }}>
                            <motion.div
                                animate={{ x: [-2, 2, -2], opacity: [1, 0.8, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                style={{ color: '#1A202C', position: 'relative', zIndex: 2 }}
                            >
                                {line}
                            </motion.div>
                            <motion.div
                                animate={{ x: [5, -5, 5], opacity: [0.3, 0.1, 0.3], filter: "blur(2px)" }}
                                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                                style={{ color: data.accentColor, position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 1 }}
                            >
                                {line}
                            </motion.div>
                        </div>
                    );
                }

                // --- Tech 2: Merge (Koushien) ---
                if (type === 'merge') {
                    if (index === 1) { // ...Koshi
                        return (
                            <motion.div key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                                <span>身を尽くし</span>
                                <motion.span
                                    animate={{ y: [0, 10, 0], scale: [1, 1.2, 1], color: [data.accentColor, '#DD6B20', data.accentColor] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    style={{ fontWeight: 'bold' }}
                                >来し</motion.span>
                            </motion.div>
                        )
                    }
                    if (index === 2) { // En...
                        return (
                            <motion.div key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                                <motion.span
                                    animate={{ y: [0, -10, 0], scale: [1, 1.2, 1], color: [data.accentColor, '#DD6B20', data.accentColor] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    style={{ fontWeight: 'bold' }}
                                >縁</motion.span>
                                <span>なれば</span>
                            </motion.div>
                        )
                    }
                }

                // --- Tech 3: Reverse (Science) ---
                if (type === 'reverse' && index === 4) {
                    // "Tsuranuku ga kachi"
                    return (
                        <motion.div key={index} style={{ display: 'flex', justifyContent: 'center', gap: '0.2rem' }}>
                            {/* Tsuranu Ku Ga Ka Chi */}
                            <span>貫</span>
                            <motion.span animate={{ rotateY: 180, color: data.accentColor }} transition={{ repeat: Infinity, repeatDelay: 2, duration: 1 }}>く</motion.span>
                            <motion.span animate={{ rotateY: 180, color: data.accentColor }} transition={{ repeat: Infinity, repeatDelay: 2, duration: 1, delay: 0.2 }}>が</motion.span>
                            <motion.span animate={{ rotateY: 180, color: data.accentColor }} transition={{ repeat: Infinity, repeatDelay: 2, duration: 1, delay: 0.4 }}>か</motion.span>
                            <span>ち</span>
                        </motion.div>
                    )
                }

                // --- Tech 4: Wave (Engo) - FOCUSED ONLY ON ENGO WORDS ---
                if (type === 'wave' && isActive) {
                    // Line 1: Naniwa yori -> emphasize "Naniwa"
                    if (index === 0) {
                        return (
                            <div key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                                <motion.span
                                    animate={{ y: [0, -5, 0], color: [data.accentColor, '#3182CE', data.accentColor] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    style={{ fontWeight: 'bold', display: 'inline-block' }}
                                >
                                    難波
                                </motion.span>
                                <span>より</span>
                            </div>
                        )
                    }
                    // Line 2: Miotsukushi koshi -> emphasize "Miotsukushi"
                    if (index === 1) {
                        return (
                            <div key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                                <motion.span
                                    animate={{ y: [0, -5, 0], color: [data.accentColor, '#3182CE', data.accentColor] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                    style={{ fontWeight: 'bold', display: 'inline-block' }}
                                >
                                    身を尽くし
                                </motion.span>
                                <span>来し</span>
                            </div>
                        )
                    }
                    // Line 4: Tsuku nami no mine -> emphasize "Tsuku nami"
                    if (index === 3) {
                        return (
                            <div key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                                <motion.span
                                    animate={{ y: [0, -5, 0], color: [data.accentColor, '#3182CE', data.accentColor] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                                    style={{ fontWeight: 'bold', display: 'inline-block' }}
                                >
                                    着く波
                                </motion.span>
                                <span>の峰</span>
                            </div>
                        )
                    }
                }

                // --- Tech 5: Classic (Honkadori) ---
                if (type === 'classic' && isActive) {
                    return (
                        <motion.div
                            key={index}
                            style={{ fontFamily: '"YuMincho", "Hiragino Mincho ProN", serif', fontStyle: 'italic', fontWeight: 'bold', color: data.accentColor }}
                            animate={{ scale: [1, 1.02, 1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            {line}
                        </motion.div>
                    )
                }

                // Default Inactive State
                return (
                    <motion.div
                        key={index}
                        animate={{
                            opacity: isActive ? 1 : 0.2, // Deep fade for focus
                            scale: 1,
                            x: 0,
                            color: '#1A202C',
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        {line}
                    </motion.div>
                );
            })}
        </div>
    );
}

const TechniqueCard = ({ data, index, setActive, isActive, isMobile }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

    useEffect(() => {
        if (isInView) {
            setActive(index);
        }
    }, [isInView, index, setActive]);

    const isEven = index % 2 === 0;
    const staggerOffset = isMobile ? 0 : (isEven ? "-5%" : "5%");

    return (
        <div
            ref={ref}
            style={{
                minHeight: isMobile ? 'auto' : '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: isMobile ? '1rem' : '2rem',
                marginBottom: isMobile ? '2rem' : '0'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50, x: isMobile ? 0 : (isEven ? -20 : 20) }}
                whileInView={{ opacity: 1, y: 0, x: staggerOffset }}
                viewport={{ once: true, margin: "-10%" }}
                whileHover={{ y: -10, boxShadow: `0 25px 50px -12px ${data.accentColor}60` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(12px)',
                    padding: isMobile ? '1.5rem' : '3rem',
                    borderRadius: '24px',
                    boxShadow: `0 10px 30px -10px rgba(0,0,0,0.1)`,
                    width: isMobile ? '100%' : '90%',
                    borderLeft: `6px solid ${data.accentColor}`,
                    position: 'relative'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ color: data.accentColor }}>
                        <data.Icon />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', margin: 0, color: '#2D3748' }}>
                        {data.title.split('(')[0]}
                        <span style={{ fontSize: '0.9rem', color: '#718096', display: 'block', fontWeight: 'normal' }}>
                            {data.title.match(/\((.*?)\)/)?.[1]}
                        </span>
                    </h3>
                </div>

                <div style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#4A5568' }}>
                    {data.content}
                </div>
            </motion.div>
        </div>
    );
};

// --- Playful Support Section ---
const PlayfulSupportSection = () => {
    const [count, setCount] = useState(0);
    const [particles, setParticles] = useState([]);

    const handleCheer = (e) => {
        setCount(c => c + 1);

        // Add particle
        const rect = e.target.getBoundingClientRect();
        const id = Date.now();
        const newParticle = {
            id,
            x: e.clientX - rect.left + (Math.random() * 40 - 20),
            y: e.clientY - rect.top,
            emoji: ['🔬', '🧬', '⚛️', '🧪', '🔥', '🌸'][Math.floor(Math.random() * 6)]
        };
        setParticles(prev => [...prev, newParticle]);

        setTimeout(() => {
            setParticles(prev => prev.filter(p => p.id !== id));
        }, 1000);
    };

    return (
        <div style={{
            flex: 1,
            minWidth: '300px',
            padding: '2rem',
            textAlign: 'center',
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2D3748' }}>
                1. 応援ボタン
            </h3>
            <p style={{ marginBottom: '2rem', color: '#718096', fontSize: '0.9rem' }}>
                科学のパワーを送ろう
            </p>

            <motion.button
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                onClick={handleCheer}
                style={{
                    background: 'linear-gradient(45deg, #319795, #3182CE)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 3rem',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    position: 'relative'
                }}
            >
                応援する！ ({count})
                <AnimatePresence>
                    {particles.map(p => (
                        <motion.span
                            key={p.id}
                            initial={{ opacity: 1, y: 0, x: 0 }}
                            animate={{ opacity: 0, y: -100, x: Math.random() * 100 - 50 }}
                            exit={{ opacity: 0 }}
                            style={{ position: 'absolute', top: '50%', left: '50%', fontSize: '1.5rem', pointerEvents: 'none' }}
                        >
                            {p.emoji}
                        </motion.span>
                    ))}
                </AnimatePresence>
            </motion.button>
        </div>
    );
};

// --- New: Scientific Omikuji ---
const ScienceOmikuji = () => {
    const [result, setResult] = useState(null);
    const [isShaking, setIsShaking] = useState(false);

    const fortunes = [
        { rank: "大吉 (Eureka!)", desc: "実験は大成功！すごい発見があるかも。", color: "#E53E3E" },
        { rank: "中吉 (Proven)", desc: "仮説通りの結果が出るでしょう。", color: "#DD6B20" },
        { rank: "小吉 (Data Get)", desc: "地道なデータ収集が実を結びます。", color: "#319795" },
        { rank: "吉 (Safety First)", desc: "安全第一で進めれば問題なし。", color: "#3182CE" },
        { rank: "再実験 (Retry)", desc: "失敗は成功の母。もう一度トライ！", color: "#805AD5" }
    ];

    const drawFortune = () => {
        if (isShaking) return;
        setIsShaking(true);
        setResult(null);

        setTimeout(() => {
            const random = fortunes[Math.floor(Math.random() * fortunes.length)];
            setResult(random);
            setIsShaking(false);
        }, 1500);
    };

    return (
        <div style={{
            flex: 1,
            minWidth: '300px',
            padding: '2rem',
            textAlign: 'center',
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2D3748' }}>
                2. 科学おみくじ
            </h3>
            <p style={{ marginBottom: '2rem', color: '#718096', fontSize: '0.9rem' }}>
                今日の実験運勢を占おう
            </p>

            <div style={{ minHeight: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <motion.div
                    animate={isShaking ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5, repeat: isShaking ? Infinity : 0 }}
                    style={{ fontSize: '4rem', marginBottom: '1rem', cursor: 'pointer' }}
                    onClick={drawFortune}
                >
                    🧪
                </motion.div>

                <AnimatePresence mode='wait'>
                    {result ? (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            style={{}}
                        >
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: result.color }}>
                                {result.rank}
                            </div>
                            <div style={{ color: '#4A5568', marginTop: '0.5rem' }}>
                                {result.desc}
                            </div>
                        </motion.div>
                    ) : (
                        !isShaking && (
                            <motion.button
                                key="btn"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                onClick={drawFortune}
                                style={{
                                    border: '2px solid #3182CE',
                                    background: 'transparent',
                                    color: '#3182CE',
                                    padding: '0.5rem 2rem',
                                    borderRadius: '50px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                占う
                            </motion.button>
                        )
                    )}
                    {isShaking && <div key="shaking">反応中...</div>}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AnalysisSection;
