"use client"

import type React from "react"

interface PixelPerfectUIProps {
    className?: string
}

/**
 * Pixel Perfect UI visual — a design-to-code comparison showing
 * a Figma-style frame on the left and rendered browser on the right
 * with a dotted alignment guide connecting them.
 */
const PixelPerfectUI: React.FC<PixelPerfectUIProps> = ({ className = "" }) => {
    return (
        <div className={`w-full h-full flex items-center justify-center ${className}`}>
            <div className="flex items-center gap-4 sm:gap-6">
                {/* Design side */}
                <div className="flex flex-col items-center gap-2">
                    <div className="text-[10px] uppercase tracking-widest text-[#A39E9B] font-sans font-medium">Design</div>
                    <div className="w-[120px] sm:w-[140px] h-[160px] sm:h-[180px] bg-white rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[rgba(55,50,47,0.08)] p-3 flex flex-col gap-2">
                        {/* Mini card header */}
                        <div className="w-full h-3 bg-[#37322F] rounded-sm" />
                        <div className="w-3/4 h-2 bg-[#E0DEDB] rounded-sm" />
                        <div className="flex-1 bg-[#F7F5F3] rounded-md flex flex-col gap-1.5 p-2 mt-1">
                            <div className="w-full h-2 bg-[#E0DEDB] rounded-sm" />
                            <div className="w-5/6 h-2 bg-[#E0DEDB] rounded-sm" />
                            <div className="w-2/3 h-2 bg-[#E0DEDB] rounded-sm" />
                        </div>
                        <div className="w-full h-6 bg-[#37322F] rounded-md flex items-center justify-center">
                            <div className="w-8 h-1.5 bg-white rounded-sm" />
                        </div>
                    </div>
                </div>

                {/* Connection arrows */}
                <div className="flex flex-col items-center gap-1">
                    <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
                        <path d="M0 12h32" stroke="#37322F" strokeWidth="1.5" strokeDasharray="3 3" />
                        <path d="M28 6l8 6-8 6" stroke="#37322F" strokeWidth="1.5" fill="none" />
                    </svg>
                    <div className="text-[9px] text-[#A39E9B] font-mono">1:1</div>
                </div>

                {/* Code/Browser side */}
                <div className="flex flex-col items-center gap-2">
                    <div className="text-[10px] uppercase tracking-widest text-[#A39E9B] font-sans font-medium">Code</div>
                    <div className="w-[120px] sm:w-[140px] h-[160px] sm:h-[180px] bg-white rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[rgba(55,50,47,0.08)] overflow-hidden">
                        {/* Browser bar */}
                        <div className="flex items-center gap-1 px-2 py-1.5 bg-[#F7F5F3] border-b border-[rgba(55,50,47,0.08)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#F38BA8]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FAB387]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-[#A6E3A1]" />
                            <div className="ml-1 flex-1 h-3 bg-white rounded-sm border border-[rgba(55,50,47,0.06)]" />
                        </div>
                        {/* Same layout, rendered */}
                        <div className="p-3 flex flex-col gap-2">
                            <div className="w-full h-3 bg-[#37322F] rounded-sm" />
                            <div className="w-3/4 h-2 bg-[#E0DEDB] rounded-sm" />
                            <div className="flex-1 bg-[#F7F5F3] rounded-md flex flex-col gap-1.5 p-2 mt-1">
                                <div className="w-full h-2 bg-[#E0DEDB] rounded-sm" />
                                <div className="w-5/6 h-2 bg-[#E0DEDB] rounded-sm" />
                                <div className="w-2/3 h-2 bg-[#E0DEDB] rounded-sm" />
                            </div>
                            <div className="w-full h-6 bg-[#37322F] rounded-md flex items-center justify-center">
                                <div className="w-8 h-1.5 bg-white rounded-sm" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PixelPerfectUI
