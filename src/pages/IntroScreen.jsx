import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import './IntroScreen.css'

// Paw print positions walking diagonally across screen
const PAW_POSITIONS = [
    { x: '10%', y: '75%', rotate: -145 },
    { x: '18%', y: '62%', rotate: -145 },
    { x: '28%', y: '52%', rotate: -145 },
    { x: '38%', y: '42%', rotate: -145 },
    { x: '48%', y: '34%', rotate: -145 },
    { x: '57%', y: '28%', rotate: -145 },
    { x: '67%', y: '22%', rotate: -145 },
    { x: '76%', y: '18%', rotate: -145 },
]

// Alternating left/right paws (slight offset)
const OFFSET = [
    { dx: 0, dy: 0 },
    { dx: '3%', dy: '2%' },
    { dx: 0, dy: 0 },
    { dx: '3%', dy: '2%' },
    { dx: 0, dy: 0 },
    { dx: '3%', dy: '2%' },
    { dx: 0, dy: 0 },
    { dx: '3%', dy: '2%' },
]

function PawPrint({ x, y, rotate, delay, visible }) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="paw-print"
                    style={{ left: x, top: y, rotate: `${rotate}deg` }}
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'backOut' }}
                >
                    {/* Main pad */}
                    <div className="paw-main-pad" />
                    {/* Toe beans */}
                    <div className="paw-toes">
                        <div className="paw-toe" />
                        <div className="paw-toe" />
                        <div className="paw-toe" />
                        <div className="paw-toe" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default function IntroScreen({ onFinish }) {
    const [visiblePaws, setVisiblePaws] = useState([])
    const [fadeOut, setFadeOut] = useState(false)

    useEffect(() => {
        let timeouts = []
        PAW_POSITIONS.forEach((_, i) => {
            const t = setTimeout(() => {
                setVisiblePaws(prev => [...prev, i])
            }, 400 + i * 380)
            timeouts.push(t)
        })

        // After all paws shown, pause then fade out
        const totalTime = 400 + PAW_POSITIONS.length * 380 + 700
        const fadeTimer = setTimeout(() => setFadeOut(true), totalTime)
        const finishTimer = setTimeout(() => onFinish(), totalTime + 800)
        timeouts.push(fadeTimer, finishTimer)

        return () => timeouts.forEach(clearTimeout)
    }, [onFinish])

    return (
        <motion.div
            className="intro-screen"
            initial={{ opacity: 1 }}
            animate={{ opacity: fadeOut ? 0 : 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            exit={{ opacity: 0 }}
        >
            <div className="intro-paws-area">
                {PAW_POSITIONS.map((pos, i) => (
                    <PawPrint
                        key={i}
                        x={pos.x}
                        y={pos.y}
                        rotate={pos.rotate}
                        delay={i * 380}
                        visible={visiblePaws.includes(i)}
                    />
                ))}
            </div>

            <motion.div
                className="intro-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: visiblePaws.length >= 3 ? 1 : 0, y: visiblePaws.length >= 3 ? 0 : 20 }}
                transition={{ duration: 0.8 }}
            >
                <span className="intro-emoji">🐾</span>
                <p>Someone's tiptoeing in…</p>
            </motion.div>
        </motion.div>
    )
}
