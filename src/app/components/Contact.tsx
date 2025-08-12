import '../styles/Contact.css'
export default function Contact() {
  return (
    <section className="contact-us">
      <div className="container">
        {/* <!-- Call to Action --> */}
        <div className="cta-section">
          <div className="cta-content">
            <h3 className="cta-title">Ready to see Plotlyzt in action?</h3>
            <p className="cta-description">
              Just 15 minutes to see how Plotlyzt can save hours of your
              team’s time.
            </p>
            <button className="cta-button">
              <a href='https://plotlyzt.com/dashboard' target='_blank'>Try Demo</a>
              {/* <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"></path>
                    </svg> */}
            </button>
          </div>
        </div>
        {/* <!-- Header Section --> */}
        <div className="header-section">
          <h2 className="main-title" id="heading">
            <span className="gradient-text">Get in Touch with Us</span>
          </h2>
          <p className="main-description">
            We’re here to help with any questions, feedback, or support you
            need. Reach out anytime—our team is ready to assist you.
          </p>
        </div>

        {/* <!-- Stats Section --> */}
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">Location</div>
            <div className="stat-label">
              5th Floor Ajmera Aditya Summit 7th C Main road, 3rd cross
              Koramangala, Karnataka
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-number">Phone</div>
            <div className="stat-label">+91 96 0653 3700</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">Email</div>
            <div className="stat-label">info@probeplus.in</div>
          </div>
        </div>

        {/* <!-- Story Section --> */}
        {/* <!-- <div className="story-section">
            <div className="story-content">
                <div className="story-text">
                    <h3 className="story-title">The Heartbeat Behind Plotlyzt</h3>
                    <p className="story-description">
                        Plotlyzt began as a side project when we saw how
                        difficult it was for technicians to manually review long
                        ECG waveforms using outdated tools.
                    </p>
                    <p className="story-description">
                        We asked ourselves: “What if marking events was as easy
                        as highlighting text?” That idea turned into a powerful
                        visualization and annotation platform. Today, Plotlyzt
                        helps teams quickly spot anomalies, mark ranges, and
                        export structured data for further review or analysis.
                    </p>
                </div>
                <div className="story-visual">
                    <div className="visual-element">
                        <div className="floating-card card-1">
                            <div className="card-icon">🚀</div>
                            <div className="card-text">Innovation</div>
                        </div>
                        <div className="floating-card card-2">
                            <div className="card-icon">🎯</div>
                            <div className="card-text">Precision</div>
                        </div>
                        <div className="floating-card card-3">
                            <div className="card-icon">💎</div>
                            <div className="card-text">Quality</div>
                        </div>
                        <div className="floating-card card-4">
                            <div className="card-icon">🪄</div>
                            <div className="card-text">Simplicity</div>
                        </div>
                    </div>
                </div>
            </div>
        </div> --> */}

        {/* <!-- Values Section --> */}
        {/* <!-- <div className="values-section">
      <h3 className="values-title">Our Core Values</h3>
      <div className="values-grid">
        <div className="value-card">
          <div className="value-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
                fill="currentColor"></path>
            </svg>
          </div>
          <h4 className="value-title">Excellence</h4>
          <p className="value-description">
            We strive for perfection in every detail, delivering solutions that
            exceed expectations.
          </p>
        </div>

        <div className="value-card">
          <div className="value-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
                fill="currentColor"></path>
              <path
                d="M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z"
                fill="currentColor"></path>
            </svg>
          </div>
          <h4 className="value-title">Integrity</h4>
          <p className="value-description">
            Honest communication and transparent processes build the foundation
            of trust.
          </p>
        </div>

        <div className="value-card">
          <div className="value-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"></path>
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                stroke-width="2"
                fill="none"></path>
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                stroke-width="2"
                fill="none"></path>
            </svg>
          </div>
          <h4 className="value-title">Innovation</h4>
          <p className="value-description">
            We embrace new technologies and creative solutions to solve complex
            challenges.
          </p>
        </div>
      </div>
    </div> --> */}

        {/* <!-- Team Section --> */}
        {/* <!-- <div className="team-section">
      <h3 className="team-title">Meet the Team</h3>
      <div className="team-grid">
        <div className="team-member">
          <div className="member-avatar">
            <div className="avatar-placeholder">JS</div>
          </div>
          <h4 className="member-name">Jane Smith</h4>
          <p className="member-role">Founder & CEO</p>
          <p className="member-bio">
            Visionary leader with 10+ years in tech, passionate about building products that matter.
          </p>
        </div>
        
        <div className="team-member">
          <div className="member-avatar">
            <div className="avatar-placeholder">MD</div>
          </div>
          <h4 className="member-name">Mike Davis</h4>
          <p className="member-role">CTO</p>
          <p className="member-bio">
            Full-stack engineer who loves turning complex problems into elegant solutions.
          </p>
        </div>
        
        <div className="team-member">
          <div className="member-avatar">
            <div className="avatar-placeholder">SL</div>
          </div>
          <h4 className="member-name">Sarah Lee</h4>
          <p className="member-role">Head of Design</p>
          <p className="member-bio">
            Creative designer focused on user experience and beautiful, functional interfaces.
          </p>
        </div>
      </div>
    </div> --> */}
      </div>
    </section>
  )
}



