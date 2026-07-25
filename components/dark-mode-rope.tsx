"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useTheme } from "next-themes"

const BASE_ROPE_HEIGHT = 120
const MAX_PULL = 80

export default function DarkModeRope() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)
    const ropeRef = useRef<HTMLDivElement>(null)
    const pointerStart = useRef(0)
    const isPulling = useRef(false)

    const pull = useMotionValue(0)
    const pullSpring = useSpring(pull, { stiffness: 520, damping: 32 })
    const ropeHeight = useTransform(pullSpring, (value) => BASE_ROPE_HEIGHT + Math.max(0, value))

    useEffect(() => {
        setMounted(true)
    }, [])

    const getRopeOrigin = () => {
        const rect = ropeRef.current?.getBoundingClientRect()
        if (!rect) {
            return { x: window.innerWidth - 40, y: 24 + BASE_ROPE_HEIGHT }
        }

        return {
            x: rect.left + rect.width / 2,
            y: rect.bottom,
        }
    }

    const toggleTheme = () => {
        if (isAnimating) return
        setIsAnimating(true)

        const isDark = theme === "dark" || document.documentElement.classList.contains("dark")
        const nextTheme = isDark ? "light" : "dark"
        const direction = isDark ? "to-light" : "to-dark"

        if (!document.startViewTransition) {
            setTheme(nextTheme)
            setIsAnimating(false)
            return
        }

        const { x, y } = getRopeOrigin()
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )

        document.documentElement.dataset.themeTransition = direction

        const transition = document.startViewTransition(() => {
            setTheme(nextTheme)
        })

        transition.ready
            .then(() => {
                const clipKeyframes = [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`,
                ]

                document.documentElement.animate(
                    {
                        clipPath: direction === "to-dark" ? clipKeyframes : [...clipKeyframes].reverse(),
                    },
                    {
                        duration: 650,
                        easing: "cubic-bezier(0.32, 0.72, 0, 1)",
                        pseudoElement:
                            direction === "to-dark"
                                ? "::view-transition-new(root)"
                                : "::view-transition-old(root)",
                    }
                )
            })
            .catch(() => {
                delete document.documentElement.dataset.themeTransition
                setIsAnimating(false)
            })

        transition.finished.finally(() => {
            delete document.documentElement.dataset.themeTransition
            setIsAnimating(false)
        })
    }

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (isAnimating) return
        isPulling.current = true
        pointerStart.current = event.clientY
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!isPulling.current || isAnimating) return
        const delta = Math.max(0, Math.min(MAX_PULL, event.clientY - pointerStart.current))
        pull.set(delta)
    }

    const endPull = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!isPulling.current) return
        isPulling.current = false

        const delta = Math.max(0, Math.min(MAX_PULL, event.clientY - pointerStart.current))
        if (delta > 50) {
            toggleTheme()
        }

        pull.set(0)
        event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (!mounted) return null

    return (
        <div className="fixed top-0 right-4 sm:right-10 z-[100] flex flex-col items-center select-none touch-none">
            <div className="w-4 h-2 bg-[#2a1c12] dark:bg-[#1a120c] rounded-b-[4px] shrink-0" />

            <motion.div
                ref={ropeRef}
                style={{ height: ropeHeight }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endPull}
                onPointerCancel={endPull}
                className="w-1.5 bg-[#8B5A2B] dark:bg-[#6B4428] rounded-b-full shadow-[0_4px_10px_rgba(0,0,0,0.3)] cursor-grab active:cursor-grabbing relative shrink-0"
                role="button"
                aria-label="Pull to toggle dark mode"
                tabIndex={0}
            >
                <div
                    className="absolute inset-0 rounded-b-full"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(0,0,0,0.1) 4px, rgba(0,0,0,0.1) 8px)",
                    }}
                />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-6 bg-[#5C3A21] dark:bg-[#8B6340] rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.4)] border-2 border-[#432915] dark:border-[#c9a06c] dark:shadow-[0_0_12px_rgba(201,160,108,0.35)] pointer-events-none" />
            </motion.div>
        </div>
    )
}
