"use client"
import '../styles/Features.css'
import React, { useState, useEffect, useRef } from 'react';
import {
    Activity,
    Shield,
    Zap,
    Database,
    Monitor,
    CheckCircle,
    Brain,
    Clock,
    Users,
    Lock,
    BarChart3,
    Smartphone,
    File,
    Folder,
    Crosshair,
    Download,
    LayoutDashboard
} from 'lucide-react';

const features = [
    {
        id: 1,
        icon: <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Interactive Visualizations",
        description: "Clinicians and technicians can explore ECG data visually using rich, interactive charts and waveform displays.",
        color: "from-red-500 to-pink-500",
        bgColor: "bg-white",
        iconColor: "text-red-400"
    },
    {
        id: 2,
        icon: <Folder className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Upload & Sync Automation",
        description: "Upload raw ECG data (in JSON or Monebo format), and automatically sync generated metadata for streamlined processing.",
        color: "from-purple-500 to-indigo-500",
        bgColor: "bg-purple-900/20",
        iconColor: "text-purple-400"
    },
    {
        id: 3,
        icon: <Crosshair className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Flexible Event Marking",
        description: "Mark key events like spikes or anomalies in the ECG — either as single points or continuous time ranges. Events can also be edited later.",
        color: "from-yellow-500 to-orange-500",
        bgColor: "bg-yellow-900/20",
        iconColor: "text-yellow-400"
    },
    {
        id: 4,
        icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Multi-role Review Process",
        description: "Supports collaboration between different roles. Clinicians upload and initiate review. Technicians mark and update events",
        color: "from-green-500 to-emerald-500",
        bgColor: "bg-green-900/20",
        iconColor: "text-green-400"
    },
    {
        id: 5,
        icon: <Download className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "JSON Export for Integration",
        description: "Export the annotated ECG data and event information in standard JSON format for integration with other systems or research studies.",
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-900/20",
        iconColor: "text-blue-400"
    },
    {
        id: 6,
        icon: <LayoutDashboard className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Dashboard for Trend Analysis",
        description: "Visualize ECG patterns, compare different event timelines. Helps clinicians make faster and more informed decisions.",
        color: "from-indigo-500 to-purple-500",
        bgColor: "bg-indigo-900/20",
        iconColor: "text-indigo-400"
    },
];

export default function FeaturesPage() {
    const [visibleFeatures, setVisibleFeatures] = useState(new Set());
    const [scrollProgress, setScrollProgress] = useState(0);
    const sectionRef = useRef<any>(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate overall scroll progress
            const sectionTop = rect.top;
            const sectionHeight = rect.height;
            const progress = Math.max(0, Math.min(1, (windowHeight - sectionTop) / sectionHeight));
            setScrollProgress(progress);

            // Check which cards should be visible
            const newVisibleFeatures = new Set(visibleFeatures);

            cardRefs.current.forEach((cardRef:any, index:any) => {
                if (cardRef) {
                    const cardRect = cardRef.getBoundingClientRect();
                    const cardCenter = cardRect.top + cardRect.height / 2;

                    // Show card when it's about to enter the viewport
                    if (cardCenter < windowHeight + 200) {
                        newVisibleFeatures.add(index);
                    }
                }
            });

            if (newVisibleFeatures.size !== visibleFeatures.size) {
                setVisibleFeatures(newVisibleFeatures);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial call

        return () => window.removeEventListener('scroll', handleScroll);
    }, [visibleFeatures]);

    const getCardStyle = (index:any) => {
        const isVisible = visibleFeatures.has(index);
        const delay = index * 100; // Staggered animation delay

        return {
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(100px) scale(0.95)',
            opacity: isVisible ? 1 : 0,
            transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        };
    };

    // Calculate cards per row based on screen size
    const getCardsPerRow = () => {
        if (typeof window !== 'undefined') {
            if (window.innerWidth >= 1280) return 4; // xl
            if (window.innerWidth >= 1024) return 3; // lg
            if (window.innerWidth >= 768) return 2;  // md
            return 1; // sm
        }
        return 3;
    };

    const [cardsPerRow, setCardsPerRow] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            setCardsPerRow(getCardsPerRow());
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section ref={sectionRef} className="min-h-screen py-10 sm:py-20 features">
            {/* Header */}
            <div className="container mx-auto px-4 mb-12 sm:mb-16">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-block">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-yellow-600 to-amber-600 bg-clip-text text-transparent leading-tight">
                            Explore features crafted for technicians
                        </h1>
                        <div className="h-1 bg-gradient-to-r from-white via-yellow-600 to-white rounded-full mb-6 sm:mb-8"></div>
                    </div>
                    <p className="text-sm sm:text-xl md:text-xl text-white leading-relaxed px-2">
                        Discover the comprehensive suite of tools designed to revolutionize cardiac care and patient monitoring.
                    </p>
                </div>
            </div>

            {/* Features Grid */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            ref={el => cardRefs.current[index] = el}
                            className="group w-full"
                            style={getCardStyle(index)}
                        >
                            {/* Glass morphism card that blurs video background */}
                            <div className="
                                relative overflow-hidden rounded-xl sm:rounded-2xl 
                                bg-white/5 backdrop-blur-2xl
                                border border-white/10
                                hover:bg-white/10 hover:border-white/20
                                hover:shadow-2xl hover:shadow-yellow-500/20 
                                transition-all duration-500
                                transform hover:-translate-y-2 hover:scale-105
                                before:absolute before:inset-0 before:rounded-xl before:sm:rounded-2xl
                                before:bg-gradient-to-br before:from-white/10 before:to-transparent
                                before:pointer-events-none
                                h-full min-h-[280px] sm:min-h-[320px]
                            ">
                                {/* Subtle gradient overlay for depth */}
                                <div className={`
                                    absolute inset-0 rounded-xl sm:rounded-2xl
                                    bg-gradient-to-br ${feature.color} 
                                    opacity-5 group-hover:opacity-10 
                                    transition-opacity duration-500
                                    pointer-events-none
                                `}></div>

                                {/* Content */}
                                <div className="relative p-4 sm:p-6 md:p-8 h-full z-10 flex flex-col">
                                    {/* Icon container with glass effect */}
                                    <div className={`
                                        w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 
                                        flex items-center justify-center flex-shrink-0
                                        bg-white/10 backdrop-blur-xl
                                        border border-white/20
                                        ${feature.iconColor} 
                                        group-hover:scale-110 group-hover:bg-white/15
                                        transition-all duration-500
                                        shadow-lg group-hover:shadow-xl
                                    `}>
                                        {feature.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-white transition-colors leading-tight">
                                        {feature.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-white/90 leading-relaxed text-sm sm:text-base group-hover:text-white transition-colors flex-grow">
                                        {feature.description}
                                    </p>

                                    {/* Bottom accent line */}
                                    <div className={`
                                        absolute bottom-0 left-0 right-0 h-1 
                                        bg-gradient-to-r ${feature.color} 
                                        transform scale-x-0 group-hover:scale-x-100 
                                        transition-transform duration-500
                                        rounded-b-xl sm:rounded-b-2xl
                                    `}></div>

                                    {/* Card number */}
                                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-40 group-hover:opacity-60 transition-opacity">
                                        <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white/40">{String(feature.id).padStart(2, '0')}</span>
                                    </div>
                                </div>

                                {/* Enhanced glow effect on hover */}
                                <div className={`
                                    absolute -inset-1 rounded-xl sm:rounded-2xl 
                                    bg-gradient-to-br ${feature.color} 
                                    opacity-0 group-hover:opacity-15 
                                    transition-opacity duration-500 
                                    pointer-events-none blur-xl -z-10
                                `}></div>

                                {/* Top shine effect */}
                                <div className="
                                    absolute top-0 left-0 right-0 h-px
                                    bg-gradient-to-r from-transparent via-white/50 to-transparent
                                    group-hover:via-white/70 transition-all duration-500
                                "></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}