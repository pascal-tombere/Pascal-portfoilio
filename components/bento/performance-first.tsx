"use client"

import type React from "react"

interface PerformanceFirstProps {
    className?: string
}

/**
 * Performance First visual — a Lighthouse-style score display
 * with a circular gauge and metric bars.
 */
const PerformanceFirst: React.FC<PerformanceFirstProps> = ({ className = "" }) => {
    const metrics = [
        { label: "Performance", value: 98, color: "#A6E3A1" },
        { label: "Accessibility", value: 100, color: "#A6E3A1" },
        { label: "Best Practices", value: 95, color: "#A6E3A1" },
        { label: "SEO", value: 100, color: "#A6E3A1" },
    ]

    return (
        <div className={`w-full h-full flex items-center justify-center ${className}`}>
            <div className="flex flex-col items-center gap-5">
                {/* Score ring */}
                <div className="relative w-[100px] h-[100px] sm:w-[120px] sm:h-[120px]">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        {/* Background ring */}
                        <circle
                            cx="50" cy="50" r="42"
                            fill="none"
                            stroke="#E0DEDB"
                            strokeWidth="6"
                        />
                        {/* Score ring */}
                        <circle
                            cx="50" cy="50" r="42"
                            fill="none"
                            stroke="#37322F"
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 42 * 0.98} ${2 * Math.PI * 42 * 0.02}`}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl sm:text-3xl font-semibold text-[#37322F] font-sans">98</span>
                        <span className="text-[9px] text-[#A39E9B] font-mono uppercase tracking-wider">Score</span>
                    </div>
                </div>

                {/* Metric bars */}
                <div className="flex flex-col gap-2 w-[200px] sm:w-[240px]">
                    {metrics.map((metric, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <span className="text-[10px] sm:text-[11px] text-[#605A57] font-sans w-[90px] sm:w-[100px] text-right shrink-0">
                                {metric.label}
                            </span>
                            <div className="flex-1 h-[6px] bg-[#E0DEDB] rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: `${metric.value}%`,
                                        backgroundColor: metric.color,
                                    }}
                                />
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-[#37322F] font-mono w-6 shrink-0">
                                {metric.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PerformanceFirst
