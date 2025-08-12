'use client'
import React, { useState, useEffect, useRef } from 'react';
import "../styles/About.css";

export default function AboutUsSection() {
    const [isVisible, setIsVisible] = useState({});
    const headingRef = useRef(null);
    const storyRef = useRef(null);
    const visualRef = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '-50px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const elementId = entry.target.getAttribute('data-element');
                setIsVisible(prev => ({
                    ...prev,
                    [elementId]: entry.isIntersecting
                }));
            });
        }, observerOptions);

        const elements = [headingRef.current, storyRef.current, visualRef.current];
        elements.forEach(el => {
            if (el) observer.observe(el);
        });

        return () => {
            elements.forEach(el => {
                if (el) observer.unobserve(el);
            });
        };
    }, []);

    return (
        <section className="about-us">
            <div className="container">
                {/* Header Section */}
                <div 
                    ref={headingRef}
                    data-element="heading"
                    className={`header-section transform transition-all duration-1000 ease-out ${
                        isVisible.heading 
                            ? 'translate-y-0 opacity-100' 
                            : '-translate-y-20 opacity-0'
                    }`}
                >
                    <div className="section-badge">
                        <span className="badge-text">About Plotlyzt</span>
                    </div>
                    
                    <h2 
                        className={`main-title transform transition-all duration-1000 delay-200 ${
                            isVisible.heading 
                                ? 'translate-y-0 opacity-100' 
                                : '-translate-y-10 opacity-0'
                        }`} 
                        id="heading"
                    >
                        Designed <span className="gradient-text-about-us"> to Detect</span>. <br /> Built <span></span>
                        <span className="gradient-text-about-us">to Assist.</span>
                    </h2>
                    
                    <p 
                        className={`main-description transform transition-all duration-1000 delay-400 ${
                            isVisible.heading 
                                ? 'translate-y-0 opacity-100' 
                                : 'translate-y-10 opacity-0'
                        }`}
                    >
                        Plotlyzt lets users visually explore time-series data, mark suspicious
                        patterns, and collaborate easily with others to ensure every critical
                        signal gets the attention it deserves.
                    </p>
                </div>

                {/* Story Section */}
                <div className="story-section">
                    <div className="story-content">
                        <div 
                            ref={storyRef}
                            data-element="story"
                            className={`story-text transform transition-all duration-1000 ease-out ${
                                isVisible.story 
                                    ? 'translate-x-0 opacity-100' 
                                    : '-translate-x-20 opacity-0'
                            }`}
                        >
                            <h3 className="story-title">The Heartbeat Behind Plotlyzt</h3>
                            
                            <p 
                                className={`story-description transform transition-all duration-800 delay-200 ${
                                    isVisible.story 
                                        ? 'translate-y-0 opacity-100' 
                                        : 'translate-y-10 opacity-0'
                                }`}
                            >
                                Plotlyzt began as a side project when we saw how difficult it was
                                for technicians to manually review long ECG waveforms using outdated
                                tools.
                            </p>
                            
                            <p 
                                className={`story-description transform transition-all duration-800 delay-400 ${
                                    isVisible.story 
                                        ? 'translate-y-0 opacity-100' 
                                        : 'translate-y-10 opacity-0'
                                }`}
                            >
                                We asked ourselves: "What if marking events was as easy as
                                highlighting text?" That idea turned into a powerful visualization
                                and annotation platform. Today, Plotlyzt helps teams quickly spot
                                anomalies, mark ranges, and export structured data for further
                                review or analysis.
                            </p>
                        </div>
                        
                        <div 
                            ref={visualRef}
                            data-element="visual"
                            className={`story-visual transform transition-all duration-1000 ease-out ${
                                isVisible.visual 
                                    ? 'translate-x-0 opacity-100' 
                                    : 'translate-x-20 opacity-0'
                            }`}
                        >
                            <div className="visual-element">
                                <div 
                                    className={`floating-card card-1 transform transition-all duration-700 ${
                                        isVisible.visual ? 'animate-float-1' : ''
                                    }`}
                                >
                                    <div className="card-icon">🚀</div>
                                    <div className="card-text">Innovation</div>
                                </div>
                                
                                <div 
                                    className={`floating-card card-2 transform transition-all duration-700 ${
                                        isVisible.visual ? 'animate-float-2' : ''
                                    }`}
                                >
                                    <div className="card-icon">🎯</div>
                                    <div className="card-text">Precision</div>
                                </div>
                                
                                <div 
                                    className={`floating-card card-3 transform transition-all duration-700 ${
                                        isVisible.visual ? 'animate-float-3' : ''
                                    }`}
                                >
                                    <div className="card-icon">💎</div>
                                    <div className="card-text">Quality</div>
                                </div>
                                
                                <div 
                                    className={`floating-card card-4 transform transition-all duration-700 ${
                                        isVisible.visual ? 'animate-float-4' : ''
                                    }`}
                                >
                                    <div className="card-icon">🪄</div>
                                    <div className="card-text">Simplicity</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes float-1 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-15px) rotate(1deg); }
                }
                @keyframes float-2 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-12px) rotate(-1deg); }
                }
                @keyframes float-3 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-18px) rotate(0.5deg); }
                }
                @keyframes float-4 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-14px) rotate(-0.5deg); }
                }
                
                .animate-float-1 { 
                    animation: float-1 6s ease-in-out infinite; 
                    animation-delay: 0s;
                }
                .animate-float-2 { 
                    animation: float-2 8s ease-in-out infinite; 
                    animation-delay: 0.5s;
                }
                .animate-float-3 { 
                    animation: float-3 7s ease-in-out infinite; 
                    animation-delay: 1s;
                }
                .animate-float-4 { 
                    animation: float-4 9s ease-in-out infinite; 
                    animation-delay: 1.5s;
                }
            `}</style>
        </section>
    );
}