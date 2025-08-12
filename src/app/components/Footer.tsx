"use client"
import React from 'react';
import { 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Twitter, 
  Linkedin, 
  Github, 
  Facebook,
  ArrowUp,
  Zap,
  Shield,
  Activity
} from 'lucide-react';
import '../styles/Footer.css'


export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer border-t border-white/10 bg-black/30 backdrop-blur-sm">
      {/* Background Effects */}
      {/* <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div> */}

      {/* Animated Grid Background */}
      {/* <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 gap-1 h-full">
          {Array.from({ length: 144 }).map((_, i) => (
            <div 
              key={i} 
              className="border border-white/10 animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
      </div> */}

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-18">
            
            {/* Company Info */}
            <div className="space-y-6   rounded-4xl border-none">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 goToTop rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                  Plotlyzt
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Advanced ECG monitoring and analysis platform designed to revolutionize cardiac care with AI-powered insights and real-time monitoring.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {[
                  { icon: Twitter, href: "#", color: "hover:text-blue-400" },
                  { icon: Linkedin, href: "#", color: "hover:text-blue-600" },
                  { icon: Github, href: "#", color: "hover:text-gray-400" },
                  { icon: Facebook, href: "#", color: "hover:text-blue-500" }
                ].map(({ icon: Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20 transition-all duration-300 hover:scale-110 hover:bg-white/20 ${color} group`}
                  >
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>Quick Links</span>
              </h4>
              <ul className="space-y-3">
                {['Features', 'How it Works', 'Demo', 'Documentation', 'Support'].map((item, index) => (
                  <li key={index}>
                    {item.toLowerCase().startsWith('how') && 
                     <a 
                      href={'#demo'} 
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2 group"
                    ></a>
                    }
                    <a 
                      href={'#'+item.toLowerCase()} 
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

     

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-400" />
                <span>Get in Touch</span>
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3 group">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      5th Floor Ajmera Aditya Summit<br />
                      7th C Main road, 3rd cross<br />
                      Koramangala, Karnataka
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 group">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <a href="tel:+919606533700" className="text-gray-400 hover:text-white transition-colors">
                    +91 96 0653 3700
                  </a>
                </div>

                <div className="flex items-center space-x-3 group">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <a href="mailto:info@probeplus.in" className="text-gray-400 hover:text-white transition-colors">
                    info@probeplus.in
                  </a>
                </div>
              </div>

              {/* Newsletter Signup */}
              {/* <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <h5 className="text-sm font-semibold text-white mb-3">Stay Updated</h5>
                <div className="flex space-x-2">
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                  <button className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 hover:scale-105">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 bg-black/30 backdrop-blur-sm">
          <div className=" mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                <span className="text-gray-400 text-sm">
                  © 2025 Plotlyzt. All rights reserved.
                </span>
                <div className="flex space-x-4 text-sm">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                  <span className="text-gray-600">•</span>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                  <span className="text-gray-600">•</span>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
                </div>
              </div>

              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="group goToTop p-3 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
              >
                <ArrowUp className="w-5 h-5 group-hover:translate-y-1 transition-transform " />
              </button>
            </div>
          </div>
        </div>


      </div>
    </footer>
  );
}