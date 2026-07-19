import React from 'react';
import { motion } from 'framer-motion';

const GradientOrb = ({
    size = 400,
    colors = ['#3b82f6', '#8b5cf6', '#ec4899'],
    duration = 20,
    delay = 0,
    blur = 100,
    opacity = 0.3,
    position = { top: '10%', left: '10%' }
}) => {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                width: size,
                height: size,
                ...position,
                filter: `blur(${blur}px)`,
                opacity,
                background: `radial-gradient(circle, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`,
            }}
            animate={{
                x: [0, 100, -50, 0],
                y: [0, -50, 100, 0],
                scale: [1, 1.2, 0.9, 1],
                rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
};

export default GradientOrb;
