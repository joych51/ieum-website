import { useRef, useEffect, useState } from 'react'
import './VideoSection.css'
import adVideo from '../images/ieum-ad.mp4'

const VideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current

    if (!video || !section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.7 && !hasPlayed) {
            // Video is at least 70% visible and hasn't played yet - play it
            video.play().catch(() => {
              // Autoplay might be blocked
            })
            setIsPlaying(true)
          } else if (entry.intersectionRatio < 0.3) {
            // Video is less than 30% visible - pause it (more sensitive)
            video.pause()
            setIsPlaying(false)
          }
        })
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1],
        rootMargin: '0px',
      }
    )

    observer.observe(section)

    // 해시 변경 감지 (로고 클릭 등으로 홈으로 이동 시)
    const handleHashChange = () => {
      video.pause()
      setIsPlaying(false)
    }

    // 네비게이션 클릭 감지 - 모든 네비게이션 링크 클릭 시 멈춤
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a')
      if (anchor) {
        const href = anchor.getAttribute('href')
        // 비디오 섹션이 아닌 다른 섹션으로 이동하면 멈춤
        if (href && href !== '#video') {
          video.pause()
          setIsPlaying(false)
        }
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    document.addEventListener('click', handleClick)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashChange)
      document.removeEventListener('click', handleClick)
    }
  }, [hasPlayed])

  const handleVideoClick = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.muted = false
      setIsMuted(false)
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    const video = videoRef.current
    if (!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <section id="video" ref={sectionRef} className="video-section section">
      <div className="container">
        <h2 className="section-title">IEUM in Action</h2>
        <div className="video-section__wrapper" onClick={handleVideoClick}>
          <video
            ref={videoRef}
            className="video-section__player"
            muted={isMuted}
            playsInline
            onEnded={() => {
              setIsPlaying(false)
              setHasPlayed(true)
            }}
          >
            <source src={adVideo} type="video/mp4" />
          </video>

          {!isPlaying && (
            <div className="video-section__play-overlay">
              <div className="video-section__play-button">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}

          {isPlaying && (
            <button className="video-section__mute-btn" onClick={handleMuteToggle}>
              {isMuted ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export default VideoSection
