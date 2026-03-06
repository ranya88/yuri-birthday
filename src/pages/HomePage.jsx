import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './HomePage.css'
import Confetti from '../components/Confetti'

const photos = [
    { src: '/yuri1.jpg', caption: 'First Day 🐾' },
    { src: '/yuri2.jpg', caption: 'Cozy Nights 🌙' },
    { src: '/yuri3.jpg', caption: 'Sweet Dreams 💤' },
    { src: '/yuri4.jpg', caption: 'Wrapped in Love 🧸' },
    { src: '/yuri5.jpg', caption: 'Little Explorer 🌿' },
]

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
}

const photoVariants = {
    hidden: { opacity: 0, y: 40, rotate: -3 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        rotate: i % 2 === 0 ? -2 : 2,
        transition: { duration: 0.6, ease: 'backOut' },
    }),
}

export default function HomePage() {
    const navigate = useNavigate()

    return (
        <motion.div
            className="page home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
        >
            <Confetti />

            {/* Header */}
            <motion.div
                className="home-header"
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: 'backOut' }}
            >
                <div className="paw-decoration">🐾</div>
                <h1 className="home-title">
                    Happy <span className="title-highlight">1st</span> Birthday
                </h1>
                <h2 className="home-name">Yuri</h2>
                <p className="home-subtitle">One whole year of pawfect joy & purrs 💙</p>
                <div className="paw-decoration">🐾</div>
            </motion.div>

            {/* Photobooth */}
            <motion.div
                className="photobooth-wrapper"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.7, ease: 'backOut' }}
                onClick={() => navigate('/memories')}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
            >
                <div className="photobooth-frame">
                    <div className="photobooth-top-bar">
                        <span>📸 Yuri's Photobooth</span>
                        <span className="click-hint">Click to see memories →</span>
                    </div>

                    <motion.div
                        className="photobooth-strip"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {photos.map((photo, i) => (
                            <motion.div
                                key={i}
                                className="photo-cell"
                                custom={i}
                                variants={photoVariants}
                                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                            >
                                <div className="photo-inner">
                                    <img src={photo.src} alt={photo.caption} />
                                    <div className="photo-caption">{photo.caption}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="photobooth-bottom-bar">
                        <div className="film-holes">
                            {[...Array(10)].map((_, i) => <div key={i} className="film-hole" />)}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* CTA to cake */}
            <motion.div
                className="home-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <p className="footer-text">🎂 Time to celebrate!</p>
                <motion.button
                    className="celebrate-btn"
                    onClick={() => navigate('/cake')}
                    whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(96,165,250,0.7)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    🎉 Let's Party, Yuri! 🎉
                </motion.button>
            </motion.div>
        </motion.div>
    )
}
