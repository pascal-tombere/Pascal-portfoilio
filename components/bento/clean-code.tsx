"use client"

import type React from "react"

interface CleanCodeProps {
    className?: string
}

/**
 * Clean Code visual — a minimal code editor with syntax-highlighted lines
 * representing clean, well-structured code.
 */
const CleanCode: React.FC<CleanCodeProps> = ({ className = "" }) => {
    const lines = [
        { indent: 0, tokens: [{ text: "export", color: "#C792EA" }, { text: " ", color: "transparent" }, { text: "default", color: "#C792EA" }, { text: " ", color: "transparent" }, { text: "function", color: "#82AAFF" }] },
        { indent: 1, tokens: [{ text: "Portfolio", color: "#FFCB6B" }, { text: "() {", color: "#BABED8" }] },
        { indent: 2, tokens: [{ text: "return", color: "#C792EA" }, { text: " (", color: "#BABED8" }] },
        { indent: 3, tokens: [{ text: "<", color: "#89DDFF" }, { text: "main", color: "#F07178" }, { text: " className=", color: "#BABED8" }, { text: "\"container\"", color: "#C3E88D" }, { text: ">", color: "#89DDFF" }] },
        { indent: 4, tokens: [{ text: "<", color: "#89DDFF" }, { text: "Hero", color: "#FFCB6B" }, { text: " />", color: "#89DDFF" }] },
        { indent: 4, tokens: [{ text: "<", color: "#89DDFF" }, { text: "Projects", color: "#FFCB6B" }, { text: " data=", color: "#BABED8" }, { text: "{projects}", color: "#82AAFF" }, { text: " />", color: "#89DDFF" }] },
        { indent: 4, tokens: [{ text: "<", color: "#89DDFF" }, { text: "Contact", color: "#FFCB6B" }, { text: " />", color: "#89DDFF" }] },
        { indent: 3, tokens: [{ text: "</", color: "#89DDFF" }, { text: "main", color: "#F07178" }, { text: ">", color: "#89DDFF" }] },
        { indent: 2, tokens: [{ text: ")", color: "#BABED8" }] },
        { indent: 1, tokens: [{ text: "}", color: "#BABED8" }] },
    ]

    return (
        <div className={`w-full h-full flex items-center justify-center ${className}`}>
            <div className="w-full max-w-[380px] bg-[#37322F] rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                {/* Editor top bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white">
                    <div className="w-3 h-3 rounded-full bg-[#F38BA8]" />
                    <div className="w-3 h-3 rounded-full bg-[#FAB387]" />
                    <div className="w-3 h-3 rounded-full bg-[#A6E3A1]" />
                    <span className="ml-3 text-[11px] text-[#6C7086] font-mono">page.tsx</span>
                </div>
                {/* Code lines */}
                <div className="px-4 py-4 font-mono text-[11px] sm:text-[12px] leading-[22px]">
                    {lines.map((line, i) => (
                        <div key={i} className="flex items-center gap-3 group">
                            <span className="w-5 text-right text-[#45475A] text-[10px] select-none shrink-0">
                                {i + 1}
                            </span>
                            <div style={{ paddingLeft: `${line.indent * 16}px` }} className="flex flex-wrap">
                                {line.tokens.map((token, j) => (
                                    <span key={j} style={{ color: token.color }}>
                                        {token.text}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CleanCode
