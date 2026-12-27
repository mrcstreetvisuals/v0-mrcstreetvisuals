"use client"

import Image from "next/image"
import { useId, useRef, useState, type KeyboardEvent } from "react"
import { itineraryDays } from "@/lib/frame-collective"

export function Itinerary() {
  const baseId = useId()
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeDay = itineraryDays[activeIndex]
  const today = String(activeIndex + 1).padStart(2, "0")
  const nextIndex = (activeIndex + 1) % itineraryDays.length
  const nextDay = itineraryDays[nextIndex]

  const selectTab = (index: number) => {
    const target = (index + itineraryDays.length) % itineraryDays.length
    setActiveIndex(target)
    tabRefs.current[target]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      selectTab(activeIndex + 1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      selectTab(activeIndex - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      selectTab(0)
    } else if (event.key === "End") {
      event.preventDefault()
      selectTab(itineraryDays.length - 1)
    }
  }

  return (
    <div className="mfc-days">
      <div
        className="mfc-day-tabs"
        role="tablist"
        aria-label="Six-day itinerary"
        onKeyDown={handleKeyDown}
      >
        {itineraryDays.map((day, index) => {
          const selected = index === activeIndex
          return (
            <button
              key={day.day}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${day.day}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className="mfc-day-tab"
              onClick={() => setActiveIndex(index)}
            >
              <span className="mfc-day-tab-num">{day.day}</span>
              <span className="mfc-day-tab-title">{day.title}</span>
            </button>
          )
        })}
      </div>

      <div
        key={activeDay.day}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeDay.day}`}
        tabIndex={0}
        className="mfc-day-panel mfc-day-enter"
      >
        <figure className="mfc-day-media">
          <div className="mfc-frame">
            <Image
              src={activeDay.image.src}
              alt={activeDay.image.alt}
              fill
              sizes="(min-width: 960px) 58vw, 100vw"
            />
          </div>
          <figcaption className="mfc-caption">
            <span className="mfc-caption-num">Day {today}</span>
            <span>{activeDay.location}</span>
          </figcaption>
        </figure>

        <div className="mfc-day-body">
          <p className="mfc-day-kicker">{activeDay.location}</p>
          <h3 className="mfc-display mfc-day-title">{activeDay.title}</h3>
          <p className="mfc-day-desc">{activeDay.description}</p>

          <div className="mfc-day-lists">
            <div>
              <h4>Activities</h4>
              <ul className="mfc-day-activities">
                {activeDay.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Photography focus</h4>
              <p className="mfc-day-focus">{activeDay.focus}</p>
            </div>
          </div>

          <button
            type="button"
            className="mfc-day-next"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label={`Show day ${nextDay.day} — ${nextDay.title}`}
          >
            <span>{activeIndex === itineraryDays.length - 1 ? "Back to day 01" : "Next day"}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
