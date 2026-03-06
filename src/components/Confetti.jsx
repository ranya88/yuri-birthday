import { useEffect, useState } from 'react'

const EMOJIS = ['🐾', '✨', '💙', '⭐', '🐱', '💫', '🎊', '🌟']

function ConfettiPiece({ id }) {
    const style = {
        position: 'fixed',
        left: `${Math.random() * 100}vw`,
        top: '-20px',
        fontSize: `${Math.random() * 16 + 14}px`,
        animation: `fall-${id % 4} ${Math.random() * 3 + 3}s linear ${Math.random() * 3}s infinite`,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.75,
    }
    return <div style={style}>{EMOJIS[id % EMOJIS.length]}</div>
}

export default function Confetti({ count = 20 }) {
    const [pieces] = useState(() => Array.from({ length: count }, (_, i) => i))

    return (
        <>
            <style>{`
        @keyframes fall-0 { 0%{transform:translateY(-20px) rotate(0deg)} 100%{transform:translateY(110vh) rotate(360deg)} }
        @keyframes fall-1 { 0%{transform:translateY(-20px) rotate(0deg) translateX(0)} 50%{transform:translateY(55vh) rotate(180deg) translateX(30px)} 100%{transform:translateY(110vh) rotate(360deg) translateX(-20px)} }
        @keyframes fall-2 { 0%{transform:translateY(-20px) scale(1)} 100%{transform:translateY(110vh) scale(0.6) rotate(-270deg)} }
        @keyframes fall-3 { 0%{transform:translateY(-20px) rotate(0deg)} 33%{transform:translateY(36vh) rotate(120deg) translateX(-25px)} 66%{transform:translateY(72vh) rotate(240deg) translateX(25px)} 100%{transform:translateY(110vh) rotate(360deg)} }
      `}</style>
            {pieces.map(id => <ConfettiPiece key={id} id={id} />)}
        </>
    )
}
