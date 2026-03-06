import { useEffect, useRef } from 'react'

export default function StarsBg() {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return
        const count = 80
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div')
            star.className = 'star'
            const size = Math.random() * 3 + 1
            star.style.width = `${size}px`
            star.style.height = `${size}px`
            star.style.left = `${Math.random() * 100}%`
            star.style.top = `${Math.random() * 100}%`
            star.style.setProperty('--dur', `${Math.random() * 4 + 2}s`)
            star.style.animationDelay = `${Math.random() * 5}s`
            container.appendChild(star)
        }
        return () => { container.innerHTML = '' }
    }, [])

    return <div className="stars-bg" ref={containerRef} />
}
