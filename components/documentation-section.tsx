"use client"

import { useState, useEffect } from "react"
import type React from "react"
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/section-reveal"

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
      <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">{icon}</div>
      <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">
        {text}
      </div>
    </div>
  )
}

export default function DocumentationSection() {
  const [activeCard, setActiveCard] = useState(0)
  const [animationKey, setAnimationKey] = useState(0)

  const cards = [
    {
      title: "Bravax Forms",
      description: "An AI-native form builder and CRM platform. It allows users to create smart, interactive forms in minutes, automate workflows, collect responses, and manage leads in one centralized place.",
      image: "/img1.png",
      link: "https://bravaxforms.com",
    },
    {
      title: "Agra Ventures",
      description: "A premium company website for a construction and engineering services firm, highlighting professional projects, modern construction workflows, client services, and business contact portals.",
      image: "/img2.png",
      link: "https://www.agraventureslimited.com/",
    },
    {
      title: "Bravax Technologies Limited",
      description: "A digital innovation company that designs and develops high-impact digital products. Specializes in building modern SaaS products, branding, website development, and interactive tools.",
      image: "/img13.png",
      link: "https://bravaxltd.com",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % cards.length)
      setAnimationKey((prev) => prev + 1)
    }, 5000)
    return () => clearInterval(interval)
  }, [cards.length])

  const handleCardClick = (index: number) => {
    setActiveCard(index)
    setAnimationKey((prev) => prev + 1)
  }

  return (
    <SectionReveal className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      {/* Header */}
      <SectionReveal className="self-stretch px-6 md:px-24 py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6" variant="fadeIn">
        <div className="w-full max-w-[586px] px-6 py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-4">
          <Badge
            icon={
              <div className="w-[10.50px] h-[10.50px] outline outline-[1.17px] outline-[#37322F] outline-offset-[-0.58px] rounded-full" />
            }
            text="Selected Work"
          />
          <div className="self-stretch text-center flex justify-center flex-col text-[#49423D] text-3xl md:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
            Recent projects & collaborations
          </div>
          <div className="self-stretch text-center text-[#605A57] text-base font-normal leading-7 font-sans">
            SaaS platforms, web applications, and developer tools —
            <br />
            built end-to-end and shipped to production.
          </div>
        </div>
      </SectionReveal>

      {/* Content */}
      <SectionReveal className="self-stretch px-4 md:px-9 overflow-hidden flex justify-start items-center" delay={0.1}>
        <StaggerReveal className="flex-1 py-8 md:py-11 flex flex-col md:flex-row justify-start items-center gap-6 md:gap-12">
          {/* Left — Feature Cards */}
          <StaggerItem className="w-full md:w-auto md:max-w-[400px] flex flex-col justify-center items-center gap-4 order-2 md:order-1">
            {cards.map((card, index) => {
              const isActive = index === activeCard
              return (
                <div
                  key={index}
                  onClick={() => handleCardClick(index)}
                  className={`w-full overflow-hidden flex flex-col justify-start items-start transition-all duration-300 cursor-pointer ${isActive
                    ? "bg-white shadow-[0px_0px_0px_0.75px_#E0DEDB_inset]"
                    : "border border-[rgba(2,6,23,0.08)]"
                    }`}
                >
                  <div className={`w-full h-0.5 bg-[rgba(50,45,43,0.08)] overflow-hidden ${isActive ? "opacity-100" : "opacity-0"}`}>
                    <div
                      key={animationKey}
                      className="h-0.5 bg-[#322D2B] animate-[progressBar_5s_linear_forwards] will-change-transform"
                    />
                  </div>
                  <div className="px-6 py-5 w-full flex flex-col gap-2">
                    <div className="self-stretch flex justify-between items-center text-[#49423D] text-sm font-semibold leading-6 font-sans">
                      <span>{card.title}</span>
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12px] text-[#A39E9B] hover:text-[#37322F] transition-colors flex items-center gap-1 font-medium"
                        onClick={(e) => e.stopPropagation()}
                        title="View Live Project"
                      >
                        Visit <span className="text-[14px]">↗</span>
                      </a>
                    </div>
                    <div className="self-stretch text-[#605A57] text-[13px] font-normal leading-[1.6] font-sans">
                      {card.description}
                    </div>
                  </div>
                </div>
              )
            })}
          </StaggerItem>

          {/* Right — Image */}
          <StaggerItem className="w-full md:w-auto rounded-lg flex flex-col justify-center items-center gap-2 order-1 md:order-2" variant="scaleUp">
            <a
              href={cards[activeCard].link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-[580px] h-[250px] md:h-[420px] shadow-[0px_0px_0px_0.9px_rgba(0,0,0,0.08)] hover:shadow-[0px_4px_24px_rgba(0,0,0,0.12)] transition-shadow duration-300 overflow-hidden rounded-lg block group"
            >
              <img
                key={activeCard}
                src={cards[activeCard].image}
                alt={cards[activeCard].title}
                className="w-full h-full object-cover animate-[fadeIn_0.3s_ease-in-out] group-hover:scale-[1.02] transition-transform duration-500"
              />
            </a>
          </StaggerItem>
        </StaggerReveal>
      </SectionReveal>

      <style jsx>{`
        @keyframes progressBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </SectionReveal>
  )
}