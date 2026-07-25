"use client"

import type React from "react"

interface SeamlessIntegrationsProps {
    className?: string
}

/**
 * Seamless Integrations visual — shows a UI component in the center
 * connected via animated lines to database, API, and service nodes.
 */
const SeamlessIntegrations: React.FC<SeamlessIntegrationsProps> = ({ className = "" }) => {
    const nodes = [
        { label: "Supabase", x: 20, y: 15, icon: "◆" },
        { label: "REST API", x: 80, y: 15, icon: "⬡" },
        { label: "Firebase", x: 15, y: 80, icon: "▲" },
        { label: "Stripe", x: 82, y: 80, icon: "◈" },
    ]

    return (
        <div className={`w-full h-full flex items-center justify-center ${className}`}>
            <div className="relative w-[300px] sm:w-[340px] h-[220px] sm:h-[250px]">
                {/* SVG connection lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {nodes.map((node, i) => (
                        <line
                            key={i}
                            x1="50" y1="50"
                            x2={node.x} y2={node.y}
                            stroke="#D4D0CC"
                            strokeWidth="0.5"
                            strokeDasharray="2 2"
                        >
                            <animate
                                attributeName="stroke-dashoffset"
                                from="0"
                                to="-8"
                                dur={`${1.5 + i * 0.3}s`}
                                repeatCount="indefinite"
                            />
                        </line>
                    ))}
                </svg>

                {/* Center UI block */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-[90px] sm:w-[100px] h-[60px] sm:h-[68px] bg-[#37322F] rounded-lg shadow-[0_4px_20px_rgba(55,50,47,0.15)] flex flex-col items-center justify-center gap-1">
                        <div className="text-[10px] text-white/60 font-mono uppercase tracking-wider">Frontend</div>
                        <div className="w-12 h-0.5 bg-white/20 rounded-full" />
                        <div className="text-[8px] text-white/40 font-mono">React + Next.js</div>
                    </div>
                </div>

                {/* Service nodes */}
                {nodes.map((node, i) => (
                    <div
                        key={i}
                        className="absolute z-10"
                        style={{
                            left: `${node.x}%`,
                            top: `${node.y}%`,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-[44px] h-[44px] sm:w-[50px] sm:h-[50px] bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[rgba(55,50,47,0.08)] flex items-center justify-center">
                                <span className="text-[#37322F] text-base sm:text-lg">{node.icon}</span>
                            </div>
                            <span className="text-[9px] sm:text-[10px] text-[#A39E9B] font-mono">{node.label}</span>
                        </div>
                    </div>
                ))}

                {/* Animated pulse rings on center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-[110px] h-[80px] rounded-xl border border-[rgba(55,50,47,0.06)] animate-pulse" />
                </div>
            </div>
        </div>
    )
}

export default SeamlessIntegrations
