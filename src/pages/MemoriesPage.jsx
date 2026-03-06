import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './MemoriesPage.css'

const memories = [
    {
        photo: '/yuri1.jpg',
        title: 'The Day You Arrived 🏠',
        date: 'Day 1',
        description: 'You walked in like you owned the place. Tiny paws, big eyes, infinite curiosity. This was the moment everything changed — and our hearts were yours forever.',
    },
    {
        photo: '/yuri2.jpg',
        title: 'First Cuddle Session 🌙',
        date: 'Week 1',
        description: 'Late nights became our thing. You\'d curl up and stare at us with those enormous eyes, half-suspicious, half enchanted. We were completely enchanted too.',
    },
    {
        photo: '/yuri3.jpg',
        title: 'The Master Napper 💤',
        date: 'Month 1',
        description: 'You discovered the art of sleeping anywhere, at any time, in any position. We could watch you nap for hours. Professional-level cozy vibes, from day one.',
    },
    {
        photo: '/yuri4.jpg',
        title: 'Blanket Burrito Mode 🧸',
        date: 'Month 3',
        description: 'Your favourite trick — wrapping yourself in soft things and peeking out just enough to be irresistibly adorable. A champion of comfort. A king of coziness.',
    },
    {
        photo: '/yuri5.jpg',
        title: 'Little Explorer 🌿',
        date: 'Month 2',
        description: 'You claimed the sofa, the blanket, the windowsill, and our hearts. Every corner of this home is marked "property of Yuri" — and we wouldn\'t have it any other way.',
    },
]

const pageVariants = {
    initial: { opacity: 0, x: 80 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, x: -80, transition: { duration: 0.4 } },
}

const cardVariants = {
    hidden: { opacity: 0, y: 50, rotate: -1 },
    visible: (i) => ({
        opacity: 1, y: 0, rotate: i % 2 === 0 ? -0.5 : 0.5,
        transition: { delay: i * 0.15, duration: 0.6, ease: 'backOut' },
    }),
}

export default function MemoriesPage() {
    const navigate = useNavigate()

    return (
        <motion.div
            className="page memories-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* Book spine / header */}
            <motion.div
                className="book-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7, ease: 'backOut' }}
            >
                <div className="book-ribbon">📖 The Book of Yuri</div>
                <h1 className="book-title">A Year of Memories</h1>
                <p className="book-subtitle">Moments that made us fall more in love each day 🐾</p>
            </motion.div>

            {/* Memory cards */}
            <div className="memories-grid">
                {memories.map((mem, i) => (
                    <motion.div
                        key={i}
                        className={`memory-card ${i % 2 === 0 ? 'card-left' : 'card-right'}`}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{ scale: 1.02, rotate: 0, y: -4 }}
                    >
                        <div className="card-photo-frame">
                            <img src={mem.photo} alt={mem.title} />
                            <div className="card-date-tag">{mem.date}</div>
                        </div>
                        <div className="card-content">
                            <h3 className="card-title">{mem.title}</h3>
                            <p className="card-text">{mem.description}</p>
                            <div className="card-paw">🐾</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Navigate to cake */}
            <motion.div
                className="memories-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: memories.length * 0.15 + 0.3 }}
            >
                <motion.button
                    className="nav-btn"
                    onClick={() => navigate('/cake')}
                    whileHover={{ scale: 1.07, boxShadow: '0 0 30px rgba(96,165,250,0.7)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    🎂 Time to Celebrate!
                </motion.button>
                <motion.button
                    className="nav-btn-ghost"
                    onClick={() => navigate('/')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    ← Back to Home
                </motion.button>
            </motion.div>
        </motion.div>
    )
}
