'use client';

import Link from 'next/link';
import Button from '@/components/Button';
import Section from '@/components/Section';
import FeatureCard from '@/components/FeatureCard';
import HeroImage from '@/components/HeroImage';
import StepCard from '@/components/StepCard';
import BadgeRow from '@/components/BadgeRow';
import Card from '@/components/Card';

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <Section 
        className="pt-20 md:pt-32 bg-gradient-to-br from-primary-50/90 via-white/90 to-accent-50/90 bg-cover bg-center bg-fixed "
        style={{ backgroundImage: 'url(/bg-image.png)', backgroundAttachment: 'fixed' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center rounded-lg p-8">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1 space-y-6">
            <div>
              <p className="text-sm font-semibold text-primary-700 uppercase tracking-widest mb-3">
                🎯 For Indian Retail Investors
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Make Smarter Stock Decisions
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mt-4 leading-relaxed max-w-md">
                Data-driven analysis meets expert consultation. Understand technical signals, fundamental ratios, and risk metrics in plain English.
              </p>
            </div>
            
            {/* Social Proof */}
            <div className="flex items-center gap-6 py-4">
              <div>
                <p className="text-3xl font-bold text-gray-900">50K+</p>
                <p className="text-sm text-gray-600">Monthly Analyses</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">4.9★</p>
                <p className="text-sm text-gray-600">Investor Rating</p>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link href="/analyze">
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-gray-900 border-0" variant="primary">
                  Analyze Your Stock
                </Button>
              </Link>
              <Link href="/consult">
                <Button variant="outline" size="lg" className="w-full sm:w-auto hover:bg-blue-600 border-blue-600 text-white bg-gray-900" >
                  Request Expert Consultation
                </Button>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="text-xs text-gray-600 pt-4">
              ✓ No credit card required • ✓ 5-minute analysis • ✓ Data from NSE & BSE
            </div>
          </div>
          
          {/* Right: Hero Image */}
          <div className="order-1 lg:order-2">
            <HeroImage />
          </div>
        </div>
      </Section>
      
      {/* ===== KEY FEATURES SECTION ===== */}
      <Section className="bg-white">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary-700 uppercase tracking-widest mb-3">
            📊 Powerful Tools
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Analyze Stocks
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From technical indicators to fundamental ratios, get all the insights in one place.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon="📈"
            title="Technical Analysis"
            description="RSI, MACD, Bollinger Bands, Moving Averages, and 20+ indicators to identify trends and reversals."
          />
          <FeatureCard
            icon="💼"
            title="Fundamental Insights"
            description="P/E ratio, P/B ratio, ROE, Debt-to-Equity, and more. Understand company health at a glance."
          />
          <FeatureCard
            icon="⚠️"
            title="Risk Assessment"
            description="Volatility analysis, market correlation, and drawdown prediction to match your risk appetite."
          />
          <FeatureCard
            icon="📅"
            title="Short-term vs Long-term"
            description="Separate analysis for swing trading and long-term investing. Different strategies, clear insights."
          />
          <FeatureCard
            icon="🎯"
            title="Personalized Analysis"
            description="Answer 3 questions about your experience and get analysis tailored to your expertise level."
          />
          <FeatureCard
            icon="💬"
            title="Expert Review"
            description="Optional: Connect with SEBI-registered portfolio managers for in-depth consultation."
          />
        </div>
      </Section>
      
      {/* ===== HOW IT WORKS SECTION ===== */}
      <Section className="bg-gray-50">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary-700 uppercase tracking-widest mb-3">
            🚀 Simple Process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            3 Steps to Stock Insights
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <StepCard
            number={1}
            title="Enter Stock Details"
            description="Type in the stock name or symbol from NSE/BSE. Takes 30 seconds. No account needed."
          />
          <StepCard
            number={2}
            title="Choose Your Preference"
            description="Select your investment goal: short-term, swing, or long-term. Also pick your risk appetite."
          />
          <StepCard
            number={3}
            title="Get Instant Insights"
            description="Receive a detailed analysis with charts, signals, and actionable recommendations in seconds."
          />
        </div>
      </Section>
      
      {/* ===== TRUST & CREDIBILITY SECTION ===== */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Trust Badges */}
          <div>
            <p className="text-sm font-semibold text-primary-700 uppercase tracking-widest mb-4">
              🛡️ Why Trust Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Built for the Indian Market
            </h2>
            
            <div className="space-y-6">
              <BadgeRow icon="✅" text="Data from NSE & BSE official APIs — Always up-to-date" />
              <BadgeRow icon="📊" text="Analysis engine built by IIT & ex-Goldman Sachs engineers" />
              <BadgeRow icon="👨‍💼" text="Expert reviewers are SEBI-registered" />
              <BadgeRow icon="🇮🇳" text="Explanations in simple Hindi & English" />
              <BadgeRow icon="🔒" text="Zero advertisements, zero spamming" />
            </div>
          </div>
          
          {/* Right: Testimonial Card */}
          <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-blue-50 to-teal-50">
            <div className="space-y-6">
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>
              <blockquote>
                <p className="text-lg text-gray-900 font-semibold mb-2">
                  "This saved me from buying an overvalued stock. The risk assessment section was eye-opening."
                </p>
                <footer className="text-gray-600">
                  — Amit Kumar, Software Engineer, Bangalore
                </footer>
              </blockquote>
              <hr className="border-gray-200" />
              <blockquote>
                <p className="text-lg text-gray-900 font-semibold mb-2">
                  "Finally a tool that explains WHY a stock is good, not just HOW to buy it."
                </p>
                <footer className="text-gray-600">
                  — Priya Sharma, Business Owner, Mumbai
                </footer>
              </blockquote>
            </div>
          </Card>
        </div>
      </Section>
      
      {/* ===== FINAL CTA SECTION ===== */}
      <Section className="gradient-primary rounded-2xl mx-auto max-w-4xl py-16 md:py-20 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Start Analyzing Stocks Today
        </h2>
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-md mx-auto">
          Get your first analysis in under 5 minutes. No sign-up, no fees.
        </p>
        <Link href="/analyze">
          <Button
            size="lg"
            variant="primary"
            className="bg-gray-900 hover:bg-gray-800 border-0"
          >
            Start Stock Analysis →
          </Button>
        </Link>
      </Section>
    </>
  );
}
