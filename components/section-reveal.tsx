"use client"

import { motion, type HTMLMotionProps, type Variants } from "framer-motion"
import type { ReactNode } from "react"

export const easeOut = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: easeOut },
  },
}

export const scaleUp: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
}

export const viewport = {
  once: true,
  amount: 0.15,
  margin: "-60px",
} as const

const variantMap = { fadeUp, fadeIn, scaleUp } as const

type RevealVariant = keyof typeof variantMap

type SectionRevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
}

export function SectionReveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  ...props
}: SectionRevealProps) {
  const base = variantMap[variant]

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: base.hidden,
        visible: {
          ...base.visible,
          transition: {
            ...(typeof base.visible === "object" && "transition" in base.visible
              ? base.visible.transition
              : {}),
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerReveal({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={staggerContainer}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  variant = "fadeUp",
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode; variant?: RevealVariant }) {
  return (
    <motion.div className={className} variants={variantMap[variant]} {...props}>
      {children}
    </motion.div>
  )
}

export function HeroReveal({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function HeroItem({
  children,
  className,
  variant = "fadeUp",
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode; variant?: RevealVariant }) {
  return (
    <motion.div className={className} variants={variantMap[variant]} {...props}>
      {children}
    </motion.div>
  )
}
