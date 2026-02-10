'use client';

import Link from 'next/link';
import { useState } from 'react';
import Button from './Button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <nav className="container-section border-gray-200 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center group-hover:shadow-lg transition-shadow">
              <span className="text-white font-bold text-lg">📈</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Stock Analyser</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Indian Markets</p>
            </div>
          </Link>
          
          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-primary-700 font-medium transition-colors">
              Home
            </Link>
            <Link href="/analyze" className="text-gray-600 hover:text-primary-700 font-medium transition-colors">
              Analyze
            </Link>
            <Link href="/consult" className="text-gray-600 hover:text-primary-700 font-medium transition-colors">
              Consultation
            </Link>
          </div>
          
          {/* CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="md">
              Sign In
            </Button>
            <Button variant="primary" size="md">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pt-4 border-t border-gray-100 mt-4 space-y-3">
            <Link 
              href="/" 
              className="block text-gray-600 hover:text-primary-700 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/analyze" 
              className="block text-gray-600 hover:text-primary-700 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Analyze
            </Link>
            <Link 
              href="/consult" 
              className="block text-gray-600 hover:text-primary-700 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Consultation
            </Link>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="md" className="flex-1">
                Sign In
              </Button>
              <Button variant="primary" size="md" className="flex-1">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
