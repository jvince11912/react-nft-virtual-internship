import { useEffect, useState } from 'react'

function normalizeExpiryTimestamp(expiryDate) {
  if (
    expiryDate === null ||
    expiryDate === undefined ||
    (typeof expiryDate === 'string' && expiryDate.trim() === '')
  ) {
    return null
  }

  const timestamp = Number(expiryDate)
  if (!Number.isFinite(timestamp)) return null

  return timestamp < 1e12 ? timestamp * 1000 : timestamp
}

function getRemainingSeconds(expiryTimestamp) {
  return Math.max(0, Math.ceil((expiryTimestamp - Date.now()) / 1000))
}

function formatCountdown(remainingSeconds) {
  const hours = Math.floor(remainingSeconds / 3600)
  const minutes = Math.floor((remainingSeconds % 3600) / 60)
  const seconds = remainingSeconds % 60

  return {
    display: `${hours}h ${minutes}m ${seconds}s`,
    accessible: `Auction ends in ${hours} hours, ${minutes} minutes, and ${seconds} seconds`,
  }
}

function updateClonedCountdowns(expiryTimestamp, remainingSeconds) {
  const { display, accessible } = formatCountdown(remainingSeconds)
  const timestampValue = String(expiryTimestamp)

  document
    .querySelectorAll('.owl-item.cloned .de_countdown')
    .forEach((element) => {
      if (element.dataset.expiryTimestamp !== timestampValue) return

      element.textContent = display
      element.setAttribute('aria-label', accessible)
    })
}

function Countdown({ expiryDate }) {
  const expiryTimestamp = normalizeExpiryTimestamp(expiryDate)
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    expiryTimestamp === null ? 0 : getRemainingSeconds(expiryTimestamp),
  )

  useEffect(() => {
    if (expiryTimestamp === null) return undefined

    const updateCountdown = () => {
      const remaining = getRemainingSeconds(expiryTimestamp)
      setRemainingSeconds(remaining)
      updateClonedCountdowns(expiryTimestamp, remaining)
      return remaining
    }

    if (updateCountdown() === 0) return undefined

    const intervalId = setInterval(() => {
      if (updateCountdown() === 0) clearInterval(intervalId)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [expiryTimestamp])

  if (expiryTimestamp === null) return null

  const { display, accessible } = formatCountdown(remainingSeconds)

  return (
    <div
      className="de_countdown"
      role="timer"
      aria-label={accessible}
      data-expiry-timestamp={expiryTimestamp}
    >
      {display}
    </div>
  )
}

export default Countdown
