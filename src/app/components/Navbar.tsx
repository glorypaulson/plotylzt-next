'use client'
import { useState, useEffect } from "react";
import "../styles/Navbar.css";
// import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when clicking on a link
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (isMenuOpen && !event.target.closest('#navbar')) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isMenuOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    return (
        <nav
            id="navbar"
            className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8 font-sans transition-all duration-300 ${
                isScrolled 
                    ? 'h-[60px] bg-black/20 backdrop-blur-md border-b border-white/10' 
                    : 'h-[70px] bg-transparent backdrop-blur-sm'
            }`}
        >
            {/* Logo */}
            <div className="logo text-lg sm:text-xl font-bold text-white drop-shadow-md z-50">
                Plotlyzt
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex nav-links items-center justify-center gap-6 xl:gap-10">
                <a 
                    href="#hero" 
                    className="text-base xl:text-lg font-semibold text-white drop-shadow-md hover:text-[#ffda73] transition-colors duration-300 relative group"
                >
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffda73] transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a 
                    href="#about" 
                    className="text-base xl:text-lg font-semibold text-white drop-shadow-md hover:text-[#ffda73] transition-colors duration-300 relative group"
                >
                    About
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffda73] transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a 
                    href="#features" 
                    className="text-base xl:text-lg font-semibold text-white drop-shadow-md hover:text-[#ffda73] transition-colors duration-300 relative group"
                >
                    Features
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffda73] transition-all duration-300 group-hover:w-full"></span>
                </a>
                 <a 
                    href="#use_cases" 
                    className="text-base xl:text-lg font-semibold text-white drop-shadow-md hover:text-[#ffda73] transition-colors duration-300 relative group"
                >
                    Use <span className="pl-2"></span> Cases
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffda73] transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a 
                    href="#contact" 
                    className="text-base xl:text-lg font-semibold text-white drop-shadow-md hover:text-[#ffda73] transition-colors duration-300 relative group"
                >
                    Contact
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffda73] transition-all duration-300 group-hover:w-full"></span>
                </a>
            </div>

            {/* Mobile Menu Button */}
            <button
                className="lg:hidden flex flex-col justify-center items-center w-8 h-8 z-50 relative"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle mobile menu"
            >
                <span 
                    className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                        isMenuOpen ? 'rotate-45 translate-y-2' : ''
                    }`}
                ></span>
                <span 
                    className={`block w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 ${
                        isMenuOpen ? 'opacity-0' : ''
                    }`}
                ></span>
                <span 
                    className={`block w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 ${
                        isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                    }`}
                ></span>
            </button>

            {/* Mobile Menu Overlay */}
            <div 
                className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
                    isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
            >
                {/* Background Overlay */}
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
                
                {/* Menu Container */}
                <div 
                    className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] backdrop-blur-xl border-l border-gray-600/30 shadow-2xl transform transition-transform duration-300 ${
                        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >
                   

                    {/* Menu Items */}
                    <div className="flex flex-col py-6 bg-[#383322] rounded-2xl">
                        <a 
                            href="#hero" 
                            onClick={handleLinkClick}
                            className="flex items-center px-6 py-4 text-lg font-semibold text-white hover:text-[#ffda73] hover:bg-gray-700/30 transition-all duration-200 border-l-4 border-transparent hover:border-[#ffda73]"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Home
                        </a>
                        <a 
                            href="#about" 
                            onClick={handleLinkClick}
                            className="flex items-center px-6 py-4 text-lg font-semibold text-white hover:text-[#ffda73] hover:bg-gray-700/30 transition-all duration-200 border-l-4 border-transparent hover:border-[#ffda73]"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            About
                        </a>
                        <a 
                            href="#features" 
                            onClick={handleLinkClick}
                            className="flex items-center px-6 py-4 text-lg font-semibold text-white hover:text-[#ffda73] hover:bg-gray-700/30 transition-all duration-200 border-l-4 border-transparent hover:border-[#ffda73]"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                            Features
                        </a>
                            <a 
                            href="#use_cases" 
                            onClick={handleLinkClick}
                            className="flex items-center px-6 py-4 text-lg font-semibold text-white hover:text-[#ffda73] hover:bg-gray-700/30 transition-all duration-200 border-l-4 border-transparent hover:border-[#ffda73]"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                            Case Studies
                        </a>
                        <a 
                            href="#contact" 
                            onClick={handleLinkClick}
                            className="flex items-center px-6 py-4 text-lg font-semibold text-white hover:text-[#ffda73] hover:bg-gray-700/30 transition-all duration-200 border-l-4 border-transparent hover:border-[#ffda73]"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Contact
                        </a>
                    </div>

                    
                </div>
            </div>

            {/* Theme Toggle Container (commented out as in original) */}
            <div className="hidden lg:block">
                {/* <ThemeToggle /> */}
            </div>
        </nav>
    );
}