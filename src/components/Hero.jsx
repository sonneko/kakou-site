import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.8]);
    const y = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <motion.section
            className="hero-section"
            style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #e6fffa 100%)' // Subtle scientific cyan tint
            }}
        >
            {/* Abstract Background Elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                style={{
                    position: 'absolute',
                    width: '800px',
                    height: '800px',
                    border: '1px solid var(--color-accent-blue)',
                    borderRadius: '50%',
                    opacity: 0.2,
                    top: '50%',
                    left: '50%',
                    x: '-50%',
                    y: '-50%'
                }}
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                style={{
                    position: 'absolute',
                    width: '600px',
                    height: '600px',
                    border: '1px dashed var(--color-accent-orange)',
                    borderRadius: '50%',
                    opacity: 0.15,
                    top: '50%',
                    left: '50%',
                    x: '-50%',
                    y: '-50%'
                }}
            />

            {/* Main Content */}
            <motion.div style={{ opacity, scale, y, zIndex: 1 }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: '3.5rem',
                        fontWeight: 'bold',
                        marginBottom: 'var(--spacing-sm)',
                        background: 'linear-gradient(45deg, var(--color-text-primary), var(--color-accent-dark-blue))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: '0.05em'
                    }}
                >
                    科学の甲子園
                </motion.h1>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        fontSize: '2rem',
                        color: 'var(--color-text-secondary)',
                        fontWeight: 'normal'
                    }}
                >
                    大阪府代表
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ marginTop: 'var(--spacing-lg)' }}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        style={{ fontSize: '2rem', color: 'var(--color-accent-dark-blue)' }}
                    >
                        ↓
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.section>
    );
};

export default Hero;
