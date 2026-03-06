import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './CakePage.css'

function Firework({ x, y, color }) {
    return (
        <motion.div
            style={{ position: 'fixed', left: x, top: y, zIndex: 10, pointerEvents: 'none' }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
        >
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: 'absolute',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: color,
                        left: 0,
                        top: 0,
                    }}
                    animate={{
                        x: Math.cos((i / 12) * Math.PI * 2) * 80,
                        y: Math.sin((i / 12) * Math.PI * 2) * 80,
                        opacity: 0,
                        scale: 0,
                    }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
            ))}
        </motion.div>
    )
}

const FIREWORK_COLORS = ['#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#93c5fd']

export default function CakePage() {
    const navigate = useNavigate()
    const [blown, setBlown] = useState(false)
    const [fireworks, setFireworks] = useState([])
    const [showMessage, setShowMessage] = useState(false)

    const blowCandle = () => {
        if (blown) return
        setBlown(true)
        // Spawn fireworks
        const fw = Array.from({ length: 12 }, (_, i) => ({
            id: Date.now() + i,
            x: `${10 + Math.random() * 80}%`,
            y: `${5 + Math.random() * 60}%`,
            color: FIREWORK_COLORS[i % FIREWORK_COLORS.length],
        }))
        setFireworks(fw)
        setTimeout(() => setShowMessage(true), 600)
    }

    return (
        <motion.div
            className="page cake-page"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Fireworks */}
            <AnimatePresence>
                {fireworks.map(fw => (
                    <Firework key={fw.id} x={fw.x} y={fw.y} color={fw.color} />
                ))}
            </AnimatePresence>

            {/* Header */}
            <motion.div
                className="cake-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: 'backOut' }}
            >
                <h1 className="cake-title">🎉 Time to Celebrate! 🎉</h1>
                <p className="cake-subtitle">Make a wish and blow out the candle, Yuri! 🐾</p>
            </motion.div>

            {/* Cake Scene */}
            <motion.div
                className="cake-scene"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8, ease: 'backOut' }}
                onClick={blowCandle}
            >
                {/* Candle */}
                <div className="candle-wrapper">
                    <div className="candle-stick">
                        <div className="candle-stripes" />
                    </div>
                    <AnimatePresence>
                        {!blown && (
                            <motion.div
                                className="candle-flame-wrapper"
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0, scaleY: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flame-outer" />
                                <div className="flame-inner" />
                                <div className="flame-glow" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {blown && (
                        <motion.div
                            className="candle-smoke"
                            initial={{ opacity: 0, y: 0, scaleX: 1 }}
                            animate={{ opacity: [0, 0.6, 0], y: -40, scaleX: [1, 2, 3] }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                    )}
                </div>

                {/* Cake */}
                <div className="cake">
                    <div className="cake-top-layer">
                        <div className="frosting-drips">
                            {[...Array(9)].map((_, i) => (
                                <div key={i} className="drip" style={{ animationDelay: `${i * 0.2}s` }} />
                            ))}
                        </div>
                        <div className="cake-decorations">
                            <span>🐾</span>
                            <span>1</span>
                            <span>🐾</span>
                        </div>
                    </div>
                    <div className="cake-middle-layer" />
                    <div className="cake-bottom-layer" />
                    <div className="cake-plate" />
                </div>

                {!blown && (
                    <motion.p
                        className="click-hint-cake"
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        🐾 click the cake to blow the candle! 🐾
                    </motion.p>
                )}
            </motion.div>

            {/* Post-blow message */}
            <AnimatePresence>
                {showMessage && (
                    <motion.div
                        className="wish-message"
                        initial={{ opacity: 0, scale: 0.5, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <div className="wish-emoji">🎂✨🐱✨🎂</div>
                        <h2 className="wish-title">Happy 1st Birthday, Yuri!</h2>
                        <p className="wish-text">
                            May this year bring you endless naps, sunny spots, and all the treats your little heart desires.
                            Thank you for one whole year of joy, purrs, and so much love. 💙
                        </p>
                        <div className="wish-paw">🐾 We love you, Yuri 🐾</div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Back */}
            <motion.button
                className="nav-btn-ghost"
                style={{ marginTop: 30 }}
                onClick={() => navigate('/')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                ← Back to Home
            </motion.button>
        </motion.div>
    )
}
