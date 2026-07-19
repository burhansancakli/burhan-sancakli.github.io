import React from 'react';
import { motion } from 'framer-motion';

const FloatingShapes = () => {
    const shapes = [
        { type: 'circle', size: 60, x: '10%', y: '20%', delay: 0, duration: 20 },
        { type: 'square', size: 40, x: '80%', y: '15%', delay: 2, duration: 25 },
        { type: 'triangle', size: 50, x: '15%', y: '70%', delay: 4, duration: 22 },
        { type: 'circle', size: 80, x: '85%', y: '65%', delay: 1, duration: 28 },
    ];

    const floatingAnimation = (duration, delay) => ({
        y: [0, -30, 0],
        x: [0, 15, 0],
        rotate: [0, 180, 360],
        transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    });

    const renderShape = (shape, index) => {
        const baseClasses = "absolute glass-panel opacity-10 backdrop-blur-sm";

        switch (shape.type) {
            case 'circle':
                return (
                    <motion.div
                        key={index}
                        className={`${baseClasses} rounded-full`}
                        style={{
                            width: shape.size,
                            height: shape.size,
                            left: shape.x,
                            top: shape.y,
                        }}
                        animate={floatingAnimation(shape.duration, shape.delay)}
                    />
                );
            case 'square':
                return (
                    <motion.div
                        key={index}
                        className={`${baseClasses} rounded-lg`}
                        style={{
                            width: shape.size,
                            height: shape.size,
                            left: shape.x,
                            top: shape.y,
                        }}
                        animate={floatingAnimation(shape.duration, shape.delay)}
                    />
                );
            case 'triangle':
                return (
                    <motion.div
                        key={index}
                        className={`${baseClasses}`}
                        style={{
                            width: 0,
                            height: 0,
                            left: shape.x,
                            top: shape.y,
                            borderLeft: `${shape.size / 2}px solid transparent`,
                            borderRight: `${shape.size / 2}px solid transparent`,
                            borderBottom: `${shape.size}px solid rgba(147, 197, 253, 0.1)`,
                        }}
                        animate={floatingAnimation(shape.duration, shape.delay)}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {shapes.map((shape, index) => renderShape(shape, index))}
        </div>
    );
};

export default FloatingShapes;
