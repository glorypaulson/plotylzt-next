'use client'
import React, { useState, useEffect, useRef } from 'react';

export default function UseCasesPage() {
    const [isVisible, setIsVisible] = useState({});
    const [scrollY, setScrollY] = useState(0);
    const [activeSection, setActiveSection] = useState(0);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);
    const sectionRefs = useRef([]);

    const useCases = [
        {
            id: 'cardiology',
            icon: '🫀',
            category: 'Cardiology Clinics',
            title: 'Clinical ECG Analysis',
            subtitle: 'Precision Diagnosis',
            description: 'Revolutionary ECG analysis platform that transforms patient data into actionable insights. Upload, annotate arrhythmias, and generate comprehensive diagnostic reports with AI-powered accuracy.',
            features: ['Real-time annotation engine', 'AI-powered anomaly detection', 'Comprehensive report generation', 'Patient data security'],
            stats: { number: '2.5M+', label: 'ECGs Analyzed' },
            color: 'from-red-500/20 via-pink-500/10 to-rose-400/20',
            accentColor: 'from-red-400 to-pink-500',
            glowColor: 'shadow-red-500/20',
            particles: generateParticles(8, 'red')
        },
        {
            id: 'research',
            icon: '🧬',
            category: 'Research Institutes',
            title: 'Large-Scale Data Analysis',
            subtitle: 'Scientific Discovery',
            description: 'Unlock the secrets hidden in massive ECG datasets. Advanced batch processing, trend analysis, and ML-ready exports enable groundbreaking cardiovascular research.',
            features: ['Massive batch processing', 'Advanced trend analytics', 'ML dataset preparation', 'Research collaboration tools'],
            stats: { number: '500+', label: 'Research Papers' },
            color: 'from-blue-500/20 via-cyan-500/10 to-teal-400/20',
            accentColor: 'from-blue-400 to-cyan-500',
            glowColor: 'shadow-blue-500/20',
            particles: generateParticles(12, 'blue')
        },
        {
            id: 'hospitals',
            icon: '🏥',
            category: 'Hospitals',
            title: 'Collaborative Care',
            subtitle: 'Team Excellence',
            description: 'Bridge the gap between medical professionals. Real-time collaboration platform that connects doctors, technicians, and specialists for unified patient care.',
            features: ['Real-time multi-user collaboration', 'Instant notification system', 'Cross-department integration', 'Quality assurance workflows'],
            stats: { number: '150+', label: 'Hospitals Connected' },
            color: 'from-emerald-500/20 via-green-500/10 to-lime-400/20',
            accentColor: 'from-emerald-400 to-green-500',
            glowColor: 'shadow-emerald-500/20',
            particles: generateParticles(10, 'emerald')
        },
        // {
        //     id: 'medical-devices',
        //     icon: '⚡',
        //     category: 'Medical Device Companies',
        //     title: 'AI Validation & Testing',
        //     subtitle: 'Technology Validation',
        //     description: 'Validate your AI algorithms with gold-standard manually annotated datasets. Benchmark performance, ensure accuracy, and accelerate device certification.',
        //     features: ['AI algorithm benchmarking', 'Gold-standard datasets', 'Performance validation', 'Regulatory compliance support'],
        //     stats: { number: '99.7%', label: 'Validation Accuracy' },
        //     color: 'from-purple-500/20 via-violet-500/10 to-indigo-400/20',
        //     accentColor: 'from-purple-400 to-violet-500',
        //     glowColor: 'shadow-purple-500/20',
        //     particles: generateParticles(15, 'purple')
        // },
        // {
        //     id: 'telemedicine',
        //     icon: '📱',
        //     category: 'Telemedicine Platforms',
        //     title: 'Remote ECG Review',
        //     subtitle: 'Distance Care',
        //     description: 'Break geographical barriers in healthcare. Cloud-powered remote ECG analysis with mobile accessibility and instant collaboration capabilities.',
        //     features: ['Cloud-native architecture', 'Mobile-first design', 'Instant remote access', 'Secure data transmission'],
        //     stats: { number: '24/7', label: 'Global Availability' },
        //     color: 'from-orange-500/20 via-amber-500/10 to-yellow-400/20',
        //     accentColor: 'from-orange-400 to-amber-500',
        //     glowColor: 'shadow-orange-500/20',
        //     particles: generateParticles(9, 'orange')
        // },
        {
            id: 'startups',
            icon: '🚀',
            category: 'Healthcare Startups',
            title: 'Rapid Integration',
            subtitle: 'Innovation Acceleration',
            description: 'Launch faster with our plug-and-play ECG analysis infrastructure. APIs, dashboards, and data exports that transform ideas into market-ready solutions.',
            features: ['Developer-friendly APIs', 'Customizable dashboards', 'Scalable infrastructure', 'Startup-friendly pricing'],
            stats: { number: '48hr', label: 'Integration Time' },
            color: 'from-indigo-500/20 via-blue-500/10 to-sky-400/20',
            accentColor: 'from-indigo-400 to-blue-500',
            glowColor: 'shadow-indigo-500/20',
            particles: generateParticles(11, 'indigo')
        }
    ];

    function generateParticles(count, color) {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 1,
            delay: Math.random() * 2,
            duration: Math.random() * 3 + 2,
            color
        }));
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        const handleMouseMove = (e) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePosition({
                    x: (e.clientX - rect.left) / rect.width,
                    y: (e.clientY - rect.top) / rect.height
                });
            }
        };

        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-100px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const elementId = entry.target.getAttribute('data-element');
                const index = parseInt(elementId.split('-')[1]);
                
                setIsVisible(prev => ({
                    ...prev,
                    [elementId]: entry.isIntersecting
                }));

                if (entry.isIntersecting && !isNaN(index)) {
                    setActiveSection(index);
                }
            });
        }, observerOptions);

        sectionRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        window.addEventListener('scroll', handleScroll);
        document.addEventListener('mousemove', handleMouseMove);

        return () => {
            sectionRefs.current.forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div 
            ref={containerRef}
            className="min-h-screen  relative overflow-hidden"
          
        >
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Dynamic Mesh Gradient */}
                <div 
                    className="absolute inset-0 opacity-30"
                />
            </div>

            {/* Header Section */}
            <div className="relative z-10 container mx-auto px-6 py-32">
                <div className="text-center mt-20">
                    <div className="relative inline-block mb-12">
                        <div className="absolute -inset-6  blur-2xl rounded-full animate-pulse"></div>
                        <div className="relative">
                            <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-blue-200 to-purple-200 mb-8">
                                PLOTLYZT
                            </h1>
                            <div className="text-2xl md:text-3xl font-light text-slate-400 uppercase">
                                Healthcare Revolution
                            </div>
                        </div>
                    </div>
                </div>

                {/* Use Cases Timeline */}
                <div className="relative">
                    {/* Central Timeline Line */}
                    <div className="absolute left-1/2 transform -translate-x-px h-full w-px bg-gradient-to-b from-transparent via-slate-600 to-transparent"></div>
                    
                    {useCases.map((useCase, index) => (
                        <div
                            key={useCase.id}
                            ref={el => sectionRefs.current[index] = el}
                            data-element={`section-${index}`}
                            className={`relative mb-32 transition-all duration-1000 ${
                                index % 2 === 0 ? 'text-left' : 'text-right'
                            }`}
                        >
                            {/* Timeline Node */}
                            <div className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border border-gray-400 transition-all duration-500 z-0 ${
                                isVisible[`section-${index}`] 
                                    ? `bg-gradient-to-r ${useCase.accentColor} ${useCase.glowColor} shadow-2xl scale-150` 
                                    : 'bg-slate-700 scale-100'
                            }`}>
                                <div className={`absolute inset-0 rounded-full ${isVisible[`section-${index}`] ? 'animate-ping' : ''} bg-gradient-to-r ${useCase.accentColor} opacity-20`}></div>
                            </div>

                            {/* Content Panel */}
                            <div className={`relative ${index % 2 === 0 ? 'pr-1/2 mr-8' : 'pl-1/2 ml-8'}`}>
                                <div className={`relative overflow-hidden rounded-3xl backdrop-blur-xl border-4 border-gray-700/50 transition-all duration-700 hover:scale-105 ${
                                    isVisible[`section-${index}`] 
                                        ? 'translate-y-0 opacity-100' 
                                        : index % 2 === 0 ? '-translate-x-20 opacity-0' : 'translate-x-20 opacity-0'
                                }`}
                                style={{ 
                                    transitionDelay: `${index * 200}ms`,
                                    background: `linear-gradient(135deg, ${useCase.color.replace(/\/\d+/g, '/5')}, rgba(15, 23, 42, 0.8))`
                                }}>
                                    
                                    {/* Particle System */}
                                    <div className="absolute inset-0 overflow-hidden">
                                        {useCase.particles.map(particle => (
                                            <div
                                                key={particle.id}
                                                className={`absolute w-1 h-1 bg-${particle.color}-400/30 rounded-full`}
                                                style={{
                                                    left: `${particle.x}%`,
                                                    top: `${particle.y}%`,
                                                    animation: `float ${particle.duration}s ease-in-out infinite`,
                                                    animationDelay: `${particle.delay}s`
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 p-12">
                                        {/* Header */}
                                        <div className={`flex items-center gap-6 mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                            <div className={`relative text-8xl transition-all duration-500 hover:scale-110 ${isVisible[`section-${index}`] ? 'animate-bounce' : ''}`}>
                                                {useCase.icon}
                                                <div className={`absolute inset-0 blur-xl opacity-50 bg-gradient-to-r ${useCase.accentColor}`}></div>
                                            </div>
                                            <div className={`${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                                <div className="text-slate-400 text-sm font-mono uppercase tracking-wider mb-2">
                                                    {useCase.category}
                                                </div>
                                                <h2 className="text-4xl md:text-5xl font-black text-slate-100 mb-2 leading-tight">
                                                    {useCase.title}
                                                </h2>
                                                <div className={`text-xl font-light bg-gradient-to-r ${useCase.accentColor} bg-clip-text text-transparent`}>
                                                    {useCase.subtitle}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        <div className={`mb-8 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                            <div className={`inline-block bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl px-6 py-3 ${useCase.glowColor}`}>
                                                <div className={`text-3xl font-black bg-gradient-to-r ${useCase.accentColor} bg-clip-text text-transparent`}>
                                                    {useCase.stats.number}
                                                </div>
                                                <div className="text-slate-400 text-sm font-medium">
                                                    {useCase.stats.label}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-slate-300 text-lg leading-relaxed mb-8">
                                            {useCase.description}
                                        </p>

                                        {/* Features Grid */}
                                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                            {useCase.features.map((feature, idx) => (
                                                <div 
                                                    key={idx} 
                                                    className={`flex items-center gap-3 transition-all duration-300 hover:scale-105 ${
                                                        index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                                    }`}
                                                    style={{ transitionDelay: `${idx * 100}ms` }}
                                                >
                                                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${useCase.accentColor} animate-pulse`}></div>
                                                    <span className="text-slate-200 font-medium">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Action Button */}
                                        <div className={`${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                            <button className={`group relative bg-gradient-to-r ${useCase.accentColor} text-white px-8 py-4 rounded-2xl font-bold overflow-hidden transition-all duration-300 hover:scale-110 ${useCase.glowColor} hover:shadow-2xl`}>
                                                <span className="relative z-10">Explore Solution</span>
                                                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-32 h-32 bg-gradient-to-br ${useCase.accentColor} opacity-10 blur-3xl`}></div>
                                    <div className={`absolute bottom-0 ${index % 2 === 0 ? 'left-0' : 'right-0'} w-24 h-24 bg-gradient-to-tr ${useCase.accentColor} opacity-5 blur-2xl`}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
                    50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
                }
            `}</style> */}
        </div>
    );
}