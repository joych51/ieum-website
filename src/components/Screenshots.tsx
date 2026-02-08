import { useState, useRef } from 'react'
import './Screenshots.css'
import loginImg from '../images/login.png'
import emailVerificationImg from '../images/email_verification.png'
import eventDetailImg from '../images/eventDetail.png'
import chatImg from '../images/chat.png'
import calendarImg from '../images/calendar.png'

const screenshots = [
  { id: 1, title: 'Login', description: 'Sign in with email, Google, or Apple', image: loginImg },
  { id: 2, title: 'Email Verification', description: 'Secure 6-digit code verification', image: emailVerificationImg },
  { id: 3, title: 'Event Details', description: 'View meetup info and participants', image: eventDetailImg },
  { id: 4, title: 'Chat', description: 'Real-time group conversations', image: chatImg },
  { id: 5, title: 'Calendar', description: 'Manage your schedule and events', image: calendarImg },
]

const Screenshots = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const scrollToIndex = (index: number) => {
    const wrapper = wrapperRef.current
    const item = itemRefs.current[index]
    
    if (wrapper && item) {
      const wrapperWidth = wrapper.offsetWidth
      const itemLeft = item.offsetLeft
      const itemWidth = item.offsetWidth
      
      // 아이템을 중앙으로 스크롤
      const scrollPosition = itemLeft - (wrapperWidth / 2) + (itemWidth / 2)
      
      wrapper.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      })
    }
  }

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : screenshots.length - 1
    setCurrentIndex(newIndex)
    scrollToIndex(newIndex)
  }

  const handleNext = () => {
    const newIndex = currentIndex < screenshots.length - 1 ? currentIndex + 1 : 0
    setCurrentIndex(newIndex)
    scrollToIndex(newIndex)
  }

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
    scrollToIndex(index)
  }

  return (
    <section id="screenshots" className="screenshots section">
      <div className="container">
        <h2 className="section-title">App Screenshots</h2>
        <p className="section-subtitle">
          Intuitive and beautiful interface for a more enjoyable meetup experience
        </p>
        
        <div className="screenshots__carousel">
          <button 
            className="screenshots__nav screenshots__nav--prev" 
            onClick={handlePrev}
            aria-label="Previous screenshot"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <div className="screenshots__wrapper" ref={wrapperRef}>
            <div className="screenshots__track">
              {screenshots.map((screen, index) => (
                <div 
                  key={screen.id} 
                  ref={(el) => { itemRefs.current[index] = el }}
                  className={`screenshots__item ${index === currentIndex ? 'screenshots__item--active' : ''}`}
                >
                  <div className="screenshots__phone">
                    <div className="screenshots__phone-frame">
                      <div className="screenshots__phone-notch"></div>
                      <div className="screenshots__phone-screen">
                        <img 
                          src={screen.image} 
                          alt={screen.title}
                          className="screenshots__image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="screenshots__info">
                    <h3 className="screenshots__title">{screen.title}</h3>
                    <p className="screenshots__description">{screen.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="screenshots__nav screenshots__nav--next" 
            onClick={handleNext}
            aria-label="Next screenshot"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        <div className="screenshots__dots">
          {screenshots.map((_, index) => (
            <button
              key={index}
              className={`screenshots__dot ${index === currentIndex ? 'screenshots__dot--active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to screenshot ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Screenshots
