"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Monitor, Activity, Shield, Zap, Database, CheckCircle, FileCheck2, Flag, Edit3, Users2, BarChart3, Download, Upload } from 'lucide-react';
import Image from 'next/image';
import '../styles/Features.css'

export default function Demo() {
    const [currentStep, setCurrentStep] = useState(0);
    const containerRef = useRef(null);

  const steps = [
    {
        id: 1,
        side: 'left',
        icon: <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />,
        title: "Upload ECG Data",
        description: "Clinician uploads a .json or Monebo ECG file for analysis using a simple drag-and-drop or file selector.",
        color: "from-blue-500 to-cyan-500",
        screenshot: "/assets/upload.png"
    },
    {
        id: 2,
        side: 'right',
        icon: <FileCheck2 className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />,
        title: "Automatic Metadata Sync",
        description: "System reads and auto-syncs metadata from the uploaded file like duration, patient ID, lead info.",
        color: "from-green-500 to-emerald-500",
        screenshot: "/assets/processing.png"
    },
    {
        id: 3,
        side: 'left',
        icon: <Flag className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />,
        title: "Event Marking by Technician",
        description: "Technician adds spike markers on the ECG graph. Events can be single points or continuous ranges.",
        color: "from-yellow-500 to-orange-500",
        screenshot: "/assets/event_marking.png"
    },
    {
        id: 4,
        side: 'right',
        icon: <Edit3 className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />,
        title: "Editable Events",
        description: "Marked events can be reviewed and edited later for precision and consistency.",
        color: "from-purple-500 to-pink-500",
        screenshot: "/assets/edit_event_marking.png"
    },
    {
        id: 5,
        side: 'left',
        icon: <Users2 className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400" />,
        title: "Clinician Review",
        description: "Clinician reviews the technician's markings with role-based access to validate clinical accuracy.",
        color: "from-indigo-500 to-blue-500",
        screenshot: "/assets/approve_event.png"
    },
    {
        id: 6,
        side: 'right',
        icon: <Download className="w-6 h-6 sm:w-8 sm:h-8 text-rose-400" />,
        title: "JSON Export",
        description: "All marked events and metadata can be exported as a JSON file for reporting, integration, or research.",
        color: "from-rose-500 to-red-500",
        screenshot: "/assets/download_events.png"
    }
];


    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const container:any = containerRef.current;
            const rect = container.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Check if the container is in view
            if (rect.bottom < 0 || rect.top > windowHeight) {
                return;
            }

            // Calculate scroll progress through the container
            // The container should be tall enough to allow scrolling through all steps
            const containerHeight = container.offsetHeight;
            const scrolledDistance = -rect.top;
            
            // Ensure we have positive progress values
            const progress = Math.max(0, Math.min(1, scrolledDistance / (containerHeight - windowHeight)));
            
            // Calculate current step based on progress
            // 0 = header, 1-6 = steps
            const totalSteps = steps.length + 1; // +1 for header
            const step = Math.floor(progress * totalSteps);
            
            setCurrentStep(Math.max(0, Math.min(steps.length, step)));
        };

        // Throttle scroll events for better performance
        let ticking = false;
        const throttledHandleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', throttledHandleScroll);
        handleScroll(); // Initial call

        return () => window.removeEventListener('scroll', throttledHandleScroll);
    }, [steps.length]);

    return (
        <div className='min-h-screen demo'>
            {/* Container with sufficient height for scrolling through all steps */}
            <div 
                ref={containerRef}
                className="relative demo"
                style={{ 
                    height: `${(steps.length + 2) * 100}vh`, // Extra height for smooth transitions
                }}
            >
                {/* Background video */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="fixed top-0 left-0 w-full h-full object-cover z-0 opacity-30 "
                    style={{ pointerEvents: 'none' }}
                >
                    <source src="/assets/unwatermark_ecg_extended.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Sticky content container */}
                <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
                    
                    {/* Header Section */}
                    <div className={`demo absolute inset-0 flex items-center justify-center transition-all duration-1000 z-10 px-4 ${
                        currentStep === 0 
                            ? 'opacity-100 scale-100' 
                            : 'opacity-0 scale-90 pointer-events-none'
                    }`}>
                        <div className="text-center max-w-4xl mx-auto">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                                <span className="bg-gradient-to-r from-white via-yellow-500 to-amber-500 bg-clip-text text-transparent">
                                    How it Works
                                </span>
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2">
                                Lets Walk Through the step by step process of how this application works.
                            </p>
                        </div>
                    </div>

                    {/* Central Screenshots Container */}
                    <div className={`relative z-20 transition-all duration-1000 ${
                        currentStep === 0 
                            ? 'opacity-0 scale-75' 
                            : 'opacity-100 scale-100'
                    }`}>
                        <div className="relative">
                            {/* Screenshot Display */}
                            <div className="w-72 h-48 sm:w-80 sm:h-56 md:w-96 md:h-72 lg:w-[700px] lg:h-[450px] xl:w-[800px] xl:h-[500px] bg-[linear-gradient(135deg,rgba(255,193,7,0.1)_0%,rgba(255,235,59,0.1)_100%)] border border-[rgba(255,193,7,0.2)] rounded-2xl lg:rounded-[24px] backdrop-blur-md shadow-2xl flex items-center justify-center relative overflow-hidden mx-auto">
                                
                                {/* Active Screenshot */}
                                {currentStep > 0 && currentStep <= steps.length && (
                                    <div className="relative w-full h-full p-2 sm:p-4">
                                        <Image
                                            src={steps[currentStep - 1].screenshot}
                                            alt={`${steps[currentStep - 1].title} Screenshot`}
                                            fill
                                            className="object-contain rounded-lg"
                                            style={{ padding: '8px' }}
                                        />
                                        
                                        {/* Screenshot overlay */}
                                        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 bg-black/80 rounded-lg p-2 sm:p-3">
                                            <div className="flex items-center justify-center space-x-2">
                                                {steps[currentStep - 1].icon}
                                                <span className="text-white text-xs sm:text-sm font-semibold">
                                                    {steps[currentStep - 1].title}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Placeholder for header state */}
                                {currentStep === 0 && (
                                    <div className="text-center text-gray-400">
                                        <Monitor className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" />
                                        <span className="text-xs sm:text-sm">Scroll to see Steps</span>
                                    </div>
                                )}
                            </div>

                            {/* Progress Indicators */}
                            <div className="absolute -bottom-12 sm:-bottom-16 left-1/2 transform -translate-x-1/2">
                                <div className="flex space-x-1.5 sm:space-x-2">
                                    {steps.map((step, index) => (
                                        <div
                                            key={step.id}
                                            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-500 ${
                                                currentStep > index + 1
                                                    ? 'bg-amber-400 scale-125'
                                                    : currentStep === index + 1
                                                        ? 'bg-amber-400 scale-110 shadow-lg shadow-amber-400/50'
                                                        : 'bg-gray-600'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step Content Panels - Mobile: Bottom positioned, Desktop: Side positioned */}
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className={`absolute z-30 transition-all duration-1000 ${
                                currentStep === step.id 
                                    ? 'opacity-100 translate-x-0 translate-y-0' 
                                    : 'opacity-0'
                            } 
                            
                            /* Mobile: Bottom positioning */
                            bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8
                            
                            /* Desktop: Side positioning */
                            lg:bottom-auto lg:left-auto lg:right-auto lg:top-1/2 lg:transform lg:-translate-y-1/2 lg:max-w-xs xl:max-w-sm
                            ${
                                step.side === 'left'
                                    ? `lg:left-4 xl:left-8 2xl:left-16 ${
                                        currentStep === step.id ? 'lg:translate-x-0' : 'lg:-translate-x-full'
                                    }`
                                    : `lg:right-4 xl:right-8 2xl:right-16 ${
                                        currentStep === step.id ? 'lg:translate-x-0' : 'lg:translate-x-full'
                                    }`
                            }
                            
                            /* Mobile: Slide up animation */
                            ${currentStep === step.id ? 'translate-y-0' : 'translate-y-full lg:translate-y-0'}
                            `}
                        >
                            <div className="bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-2xl max-w-md mx-auto lg:max-w-none">
                                {/* Step Number */}
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center mb-3 sm:mb-4 mx-auto shadow-lg`}>
                                    <span className="text-white font-bold text-sm sm:text-base lg:text-lg">{step.id}</span>
                                </div>

                                {/* Icon */}
                                <div className="flex justify-center mb-3 sm:mb-4">
                                    {step.icon}
                                </div>

                                {/* Content */}
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white text-center mb-2 sm:mb-3 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-gray-300 text-sm sm:text-base text-center leading-relaxed">
                                    {step.description}
                                </p>

                                {/* Decorative Line */}
                                <div className={`mt-3 sm:mt-4 h-1 bg-gradient-to-r ${step.color} rounded-full mx-auto w-12 sm:w-16`}></div>
                            </div>

                            {/* Connection Line - Hidden on mobile, visible on desktop */}
                            <div className={`absolute top-1/2 ${
                                step.side === 'left' 
                                    ? 'right-0 translate-x-full' 
                                    : 'left-0 -translate-x-full'
                            } w-8 md:w-16 xl:w-28 h-px bg-gradient-to-r ${step.color} opacity-60 hidden lg:block`}></div>
                        </div>
                    ))}

                    {/* Scroll Progress Indicator */}
                    <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-center z-40">
                        <div className="text-gray-400 text-xs sm:text-sm mb-2">
                            {currentStep === 0 ? 'Scroll to explore features' : `Steps ${currentStep} of ${steps.length}`}
                        </div>
                        <div className="w-1 h-12 sm:h-16 bg-gray-700 rounded-full mx-auto overflow-hidden">
                            <div
                                className="w-full bg-gradient-to-t from-amber-500 to-white rounded-full transition-all duration-500 ease-out"
                                style={{ 
                                    height: `${Math.min(100, Math.max(0, (currentStep / steps.length) * 100))}%` 
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}