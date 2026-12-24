"use client";

export default function EducationSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="portfolio-shell">
        <div className="education-summary">
          <div>
            <span style={{ color: '#a1a3a4', font: '500 10px/1 var(--mono)', letterSpacing: '.15em', textTransform: 'uppercase' }}>
              ACADEMIC BACKGROUND
            </span>
            <h1 id="education-title" style={{ marginTop: '12px' }}>ITM DEHRADUN</h1>
            <div className="degree">Bachelor of Computer Applications (BCA)</div>
            <div className="graduation" style={{ marginTop: '8px' }}>Expected Graduation: 2028</div>
          </div>
          
          <div className="education-focus">
            <h2>FOUNDATIONAL LEARNING</h2>
            <p>
              Focusing on core computer science fundamentals, data structures, algorithms, and practical software engineering principles. Balancing academic coursework with real-world project execution and open-source exploration.
            </p>
          </div>
        </div>
        
        <div className="section-divider" />
      </div>
    </section>
  );
}