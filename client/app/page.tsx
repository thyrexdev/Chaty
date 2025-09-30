"use client"
import { useState } from 'react';
import { MessageCircle, Users, Zap, Shield, Globe, Code, ExternalLink, Github, Mail, Send, Check } from 'lucide-react';

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Messaging",
      description: "Instant message delivery with WebSocket technology for seamless communication."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User Management",
      description: "Complete user system with authentication, profiles, and contact management."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Private",
      description: "Built with security best practices and encrypted communication channels."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Responsive Design",
      description: "Beautiful, modern interface that works perfectly on all devices and screen sizes."
    }
  ];

  const techStack = [
    { name: "Next.js", color: "bg-black text-white" },
    { name: "React", color: "bg-blue-500 text-white" },
    { name: "Socket.io", color: "bg-green-600 text-white" },
    { name: "Node.js", color: "bg-green-500 text-white" },
    { name: "MongoDB", color: "bg-green-700 text-white" },
    { name: "TailwindCSS", color: "bg-cyan-500 text-white" },
    { name: "TypeScript", color: "bg-blue-600 text-white" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed w-full top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">

              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Chaty
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#tech" className="text-gray-600 hover:text-gray-900 transition-colors">Tech Stack</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                View Demo
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Modern Real-time
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {' '}Chat Application
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A full-stack messaging platform built with Next.js, Socket.io, and modern web technologies. 
                Features real-time messaging, user authentication, and a beautiful responsive interface.
              </p>
              <div className="flex space-x-4">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                  <ExternalLink className="w-5 h-5" />
                  <span>Live Demo</span>
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-gray-400 hover:shadow-lg transition-all duration-300 flex items-center space-x-2">
                  <Github className="w-5 h-5" />
                  <span>View Code</span>
                </button>
              </div>
            </div>
            
            {/* Chat Preview */}
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                  {/* Chat Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold">ChatFlow Demo</h3>
                        <p className="text-sm opacity-80">3 users online</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Messages */}
                  <div className="p-4 space-y-4 h-72 overflow-hidden">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
                        A
                      </div>
                      <div className="bg-gray-100 rounded-lg px-3 py-2 max-w-48">
                        <p className="text-sm">Hey! This chat app looks amazing! 🚀</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2 flex-row-reverse">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">
                        Y
                      </div>
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg px-3 py-2 max-w-48">
                        <p className="text-sm">Thanks! Built with Next.js and Socket.io</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                        B
                      </div>
                      <div className="bg-gray-100 rounded-lg px-3 py-2 max-w-48">
                        <p className="text-sm">The real-time features work perfectly!</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Input */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t">
                    <div className="flex items-center space-x-2">
                      <input 
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" 
                        placeholder="Type a message..."
                        disabled
                      />
                      <button className="bg-blue-600 text-white p-2 rounded-lg">
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white shadow-lg animate-pulse">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for a modern messaging experience, built with enterprise-grade technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105"
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 ${
                  activeFeature === index 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built With Modern Technology</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Leveraging the latest tools and frameworks for optimal performance and developer experience
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {techStack.map((tech, index) => (
              <span 
                key={index} 
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg ${tech.color}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
          
          {/* Architecture Overview */}
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Architecture Overview</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Frontend</h4>
                <p className="text-gray-600">Next.js with React, TypeScript, and Tailwind CSS for a modern, responsive UI</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Real-time</h4>
                <p className="text-gray-600">Socket.io for instant messaging and live user status updates</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Backend</h4>
                <p className="text-gray-600">Node.js API with MongoDB for secure data storage and user authentication</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work Together?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            I&apos;m a full-stack developer passionate about building modern, scalable web applications. 
            Let&apos;s bring your next project to life!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span>Full-stack Development</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span>Real-time Applications</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5" />
              <span>Modern UI/UX Design</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 mb-8">
              Interested in working together? Let&apos;s discuss your project requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a 
                href="mailto:your.email@example.com" 
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>your.email@example.com</span>
              </a>
              <a 
                href="#" 
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>GitHub Profile</span>
              </a>
              <a 
                href="#" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Hire Me on Upwork
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">ChatFlow</span>
            </div>
            <p className="text-gray-400">
              © 2024 Built with ❤️ for modern web development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}