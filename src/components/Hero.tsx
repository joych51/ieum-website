import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__bg-shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
      </div>
      
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge animate-fade-in-up">
            <span className="hero__badge-icon">✨</span>
            Small Group Meetup Platform
          </div>
          
          <h1 className="hero__title animate-fade-in-up delay-100">
            Connecting People
            <br />
            Through <span className="hero__title-gradient">IEUM</span>
          </h1>
          
          <p className="hero__description animate-fade-in-up delay-200">
            IEUM is a cross-platform mobile app that makes it easy to create 
            and join small group meetups for various communities. Meet people 
            with similar interests and build meaningful connections.
          </p>
          
          <div className="hero__actions animate-fade-in-up delay-300">
            <button className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              App Store
            </button>
            <button className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
              </svg>
              Google Play
            </button>
          </div>
        </div>
        
        <div className="hero__visual animate-fade-in-up delay-400">
          <div className="hero__phone">
            <div className="hero__phone-notch"></div>
            <div className="hero__phone-screen">
              <div className="hero__screen-header">
                <span>🎉</span>
                <span>IEUM</span>
              </div>
              <div className="hero__screen-card">
                <div className="hero__screen-card-title">Weekend Running Club</div>
                <div className="hero__screen-card-info">Saturday 8 AM • Central Park</div>
                <div className="hero__screen-card-members">
                  <div className="hero__member"></div>
                  <div className="hero__member"></div>
                  <div className="hero__member"></div>
                  <span>+12 members</span>
                </div>
              </div>
              <div className="hero__screen-card">
                <div className="hero__screen-card-title">Board Game Night</div>
                <div className="hero__screen-card-info">Friday 7 PM • Downtown</div>
                <div className="hero__screen-card-members">
                  <div className="hero__member"></div>
                  <div className="hero__member"></div>
                  <span>+5 members</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero__glow"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
