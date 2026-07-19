import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const CursorTrail = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [cursorVariant, setCursorVariant] = useState('default');
    const [trail, setTrail] = useState([]);
    const trailRef = useRef([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Add to trail
            trailRef.current.push({ x: e.clientX, y: e.clientY, id: Date.now() });
            if (trailRef.current.length > 10) {
                trailRef.current.shift();
            }
            setTrail([...trailRef.current]);
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            const isInteractive =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.closest('a') ||
                target.closest('button');

            setIsHovering(!!isInteractive);

            // Determine cursor variant
            if (target.tagName === 'BUTTON' || target.closest('button')) {
                setCursorVariant('button');
            } else if (target.tagName === 'A' || target.closest('a')) {
                setCursorVariant('link');
            } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                setCursorVariant('input');
            } else {
                setCursorVariant('default');
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    const cursorVariants = {
        default: {
            scale: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
        },
        button: {
            scale: 1.8,
            backgroundColor: 'rgba(96, 165, 250, 0.6)',
        },
        link: {
            scale: 1.5,
            backgroundColor: 'rgba(167, 139, 250, 0.6)',
        },
        input: {
            scale: 0.8,
            backgroundColor: 'rgba(244, 114, 182, 0.6)',
        },
    };

    return (
        <>
            {/* Trail particles */}
            {trail.map((point, index) => (
                <motion.div
                    key={point.id}
                    className="fixed pointer-events-none z-50 rounded-full"
                    style={{
                        left: point.x - 2,
                        top: point.y - 2,
                        width: 4,
                        height: 4,
                    }}
                    initial={{ opacity: 0.6, scale: 1 }}
                    animate={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" />
                </motion.div>
            ))}

            {/* Main cursor */}
            <motion.div
                className="fixed pointer-events-none z-50 mix-blend-difference rounded-full"
                animate={{
                    x: mousePosition.x - 8,
                    y: mousePosition.y - 8,
                    ...cursorVariants[cursorVariant],
                }}
                transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 28,
                    mass: 0.5,
                }}
                style={{
                    width: 16,
                    height: 16,
                }}
            />

            {/* Cursor ring */}
            <motion.div
                className="fixed pointer-events-none z-50 mix-blend-difference rounded-full border-2"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isHovering ? 2 : 1,
                    borderColor: isHovering ? 'rgba(96, 165, 250, 0.8)' : 'rgba(255, 255, 255, 0.4)',
                }}
                transition={{
                    type: 'spring',
                    stiffness: 150,
                    damping: 20,
                    mass: 0.8,
                }}
                style={{
                    width: 40,
                    height: 40,
                }}
            />

            {/* Outer glow ring */}
            {isHovering && (
                <motion.div
                    className="fixed pointer-events-none z-50 rounded-full"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                        x: mousePosition.x - 30,
                        y: mousePosition.y - 30,
                        opacity: 0.3,
                        scale: 1.5,
                    }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 15,
                    }}
                    style={{
                        width: 60,
                        height: 60,
                        background: 'radial-gradient(circle, rgba(96, 165, 250, 0.4) 0%, transparent 70%)',
                    }}
                />
            )}
        </>
    );
};

export default CursorTrail;
