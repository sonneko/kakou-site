import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TankaSection = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Simplified logic: Map scroll progress to individual line visibility
    const line1Opacity = useTransform(scrollYProgress, [0.05, 0.15], [0, 1]);
    const line1Y = useTransform(scrollYProgress, [0.05, 0.15], [50, 0]);

    const line2Opacity = useTransform(scrollYProgress, [0.2, 0.3], [0, 1]);
    const line2Y = useTransform(scrollYProgress, [0.2, 0.3], [50, 0]);

    const line3Opacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 1]);
    const line3Y = useTransform(scrollYProgress, [0.35, 0.45], [50, 0]);

    const line4Opacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
    const line4Y = useTransform(scrollYProgress, [0.5, 0.6], [50, 0]);

    const line5Opacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
    const line5Y = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    // Background elements parallax
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <div ref={containerRef} style={{ height: '300vh', position: 'relative' }}>
            <div style={{
                position: 'sticky',
                top: 0,
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden'
            }}>

                {/* Decorative Background */}
                <motion.div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'radial-gradient(circle at 50% 100%, #E6FFFA 0%, #FFFFFF 60%)',
                    y: bgY,
                    zIndex: -1
                }} />

                <div className="tanka-container" style={{
                    fontFamily: 'var(--font-family-serif)',
                    fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                    textAlign: 'center',
                    lineHeight: 2,
                    color: 'var(--color-text-primary)'
                }}>
                    {/* Naniwae ni -> Naniwa yori */}
                    <motion.div style={{ opacity: line1Opacity, y: line1Y, marginBottom: '1rem' }}>
                        難波より
                    </motion.div>

                    {/* Mi o tsukushi koshi */}
                    <motion.div style={{ opacity: line2Opacity, y: line2Y, marginBottom: '1rem' }}>
                        身を尽くし来し
                    </motion.div>

                    {/* En nareba */}
                    <motion.div style={{ opacity: line3Opacity, y: line3Y, marginBottom: '1rem' }}>
                        縁なれば
                    </motion.div>

                    {/* Tsuku nami no mine */}
                    <motion.div style={{ opacity: line4Opacity, y: line4Y, marginBottom: '1rem' }}>
                        着く波の峰
                    </motion.div>

                    {/* Tsuranuku ga kachi */}
                    <motion.div style={{ opacity: line5Opacity, y: line5Y, marginBottom: '1rem' }}>
                        <span style={{
                            borderBottom: '2px solid var(--color-accent-orange)',
                            paddingBottom: '5px',
                            display: 'inline-block'
                        }}>
                            貫くが勝ち
                        </span>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default TankaSection;
