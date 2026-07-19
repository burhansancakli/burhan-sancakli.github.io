import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TextReveal = ({
    text,
    type = 'character', // 'character', 'word', 'line'
    delay = 0,
    staggerDelay = 0.03,
    className = '',
    gradient = false
}) => {
    const [elements, setElements] = useState([]);

    useEffect(() => {
        switch (type) {
            case 'character':
                setElements(text.split(''));
                break;
            case 'word':
                setElements(text.split(' '));
                break;
            case 'line':
                setElements(text.split('\n'));
                break;
            default:
                setElements([text]);
        }
    }, [text, type]);

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: staggerDelay,
                delayChildren: delay,
            },
        },
    };

    const child = {
        hidden: {
            opacity: 0,
            y: 20,
            rotateX: -90,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    const gradientClass = gradient ? 'text-gradient-animated' : '';

    return (
        <motion.div
            className={`${className} ${gradientClass}`}
            variants={container}
            initial="hidden"
            animate="visible"
            style={{ display: 'inline-block' }}
        >
            {elements.map((element, index) => (
                <motion.span
                    key={index}
                    variants={child}
                    style={{
                        display: 'inline-block',
                        transformOrigin: 'bottom',
                    }}
                >
                    {element === ' ' ? '\u00A0' : element}
                    {type === 'word' && index < elements.length - 1 && '\u00A0'}
                    {type === 'line' && index < elements.length - 1 && <br />}
                </motion.span>
            ))}
        </motion.div>
    );
};

export default TextReveal;
