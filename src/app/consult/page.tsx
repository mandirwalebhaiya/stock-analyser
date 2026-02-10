'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Textarea from '@/components/Textarea';
import Card from '@/components/Card';
import Section from '@/components/Section';

export default function ConsultPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    experienceLevel: '',
    stockName: '',
    stockSymbol: '',
    market: '',
    investmentAmount: '',
    investmentType: '',
    analysisType: [] as string[],
    riskAppetite: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAnalysisTypeChange = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      analysisType: prev.analysisType.includes(type)
        ? prev.analysisType.filter((t) => t !== type)
        : [...prev.analysisType, type],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          mobile: '',
          experienceLevel: '',
          stockName: '',
          stockSymbol: '',
          market: '',
          investmentAmount: '',
          investmentType: '',
          analysisType: [],
          riskAppetite: '',
          message: '',
        });
      }, 3000);
    }, 1500);
  };

  if (submitted) {
    return (
      <Section className="py-32 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Consultation Request Submitted!</h1>
          <p className="text-xl text-gray-600 mb-8">
            Thank you! Our SEBI-registered experts will review your request and get back to you within 24–48 hours via email.
          </p>
          <Link href="/">
            <Button size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <>
      {/* Page Header */}
      <Section className="gradient-primary pt-12 pb-0 text-white">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Stock Consultation Form</h1>
            <p className="text-lg">Connect with SEBI-registered portfolio managers for expert advice.</p>
          </div>
        </div>
      </Section>

      {/* Main Content */}
      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* SECTION A: PERSONAL DETAILS */}
            <Card variant="elevated" padding="lg">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center text-sm font-bold">1</span>
                  Personal Details
                </h2>
                <p className="text-gray-600 text-sm mt-2">Let us know who you are</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />

                <Input
                  label="Mobile Number"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                  required
                />

                <Select
                  label="Experience Level"
                  name="experienceLevel"
                  value={formData.experienceLevel}
                  onChange={handleInputChange}
                  options={[
                    { value: 'beginner', label: 'Beginner (< 1 year investing)' },
                    { value: 'intermediate', label: 'Intermediate (1-5 years)' },
                    { value: 'advanced', label: 'Advanced (5+ years)' },
                  ]}
                  required
                />
              </div>
            </Card>

            {/* SECTION B: STOCK & INVESTMENT DETAILS */}
            <Card variant="elevated" padding="lg">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center text-sm font-bold">2</span>
                  Stock & Investment Details
                </h2>
                <p className="text-gray-600 text-sm mt-2">Which stock are you interested in?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Stock Name"
                  name="stockName"
                  value={formData.stockName}
                  onChange={handleInputChange}
                  placeholder="e.g., Reliance Industries"
                  required
                />

                <Input
                  label="Stock Symbol (NSE/BSE)"
                  name="stockSymbol"
                  value={formData.stockSymbol}
                  onChange={handleInputChange}
                  placeholder="e.g., RELIANCE"
                  required
                />

                <Select
                  label="Market"
                  name="market"
                  value={formData.market}
                  onChange={handleInputChange}
                  options={[
                    { value: 'nse', label: 'NSE' },
                    { value: 'bse', label: 'BSE' },
                  ]}
                  required
                />

                <Select
                  label="Investment Amount Range"
                  name="investmentAmount"
                  value={formData.investmentAmount}
                  onChange={handleInputChange}
                  options={[
                    { value: '10k-50k', label: '₹10,000 - ₹50,000' },
                    { value: '50k-100k', label: '₹50,000 - ₹1,00,000' },
                    { value: '100k-500k', label: '₹1,00,000 - ₹5,00,000' },
                    { value: '500k-1l', label: '₹5,00,000 - ₹10,00,000' },
                    { value: '1l+', label: '₹10,00,000+' },
                  ]}
                  required
                />
              </div>
            </Card>

            {/* SECTION C: ANALYSIS PREFERENCE */}
            <Card variant="elevated" padding="lg">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center text-sm font-bold">3</span>
                  Analysis Preference
                </h2>
                <p className="text-gray-600 text-sm mt-2">What's your investment strategy?</p>
              </div>

              <div className="space-y-6">
                {/* Investment Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Investment Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { value: 'short-term', label: 'Short-term', desc: '< 6 months' },
                      { value: 'swing', label: 'Swing Trading', desc: '1-4 weeks' },
                      { value: 'long-term', label: 'Long-term', desc: '3+ years' },
                    ].map((type) => (
                      <label key={type.value} className="relative cursor-pointer">
                        <input
                          type="radio"
                          name="investmentType"
                          value={type.value}
                          checked={formData.investmentType === type.value}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className={`p-4 border-2 rounded-lg transition-all ${
                          formData.investmentType === type.value
                            ? 'border-primary-700 bg-primary-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}>
                          <p className="font-semibold text-gray-900">{type.label}</p>
                          <p className="text-xs text-gray-600">{type.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Analysis Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Analysis Type (Select all that apply)</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { value: 'technical', label: 'Technical', icon: '📈' },
                      { value: 'fundamental', label: 'Fundamental', icon: '💼' },
                      { value: 'both', label: 'Both', icon: '🎯' },
                    ].map((type) => (
                      <label key={type.value} className="relative cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.analysisType.includes(type.value)}
                          onChange={() => handleAnalysisTypeChange(type.value)}
                          className="sr-only"
                        />
                        <div className={`p-4 border-2 rounded-lg transition-all flex items-center gap-2 ${
                          formData.analysisType.includes(type.value)
                            ? 'border-primary-700 bg-primary-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}>
                          <span className="text-2xl">{type.icon}</span>
                          <p className="font-semibold text-gray-900">{type.label}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Risk Appetite */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Risk Appetite</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { value: 'low', label: 'Low Risk', desc: 'Stable, dividend-focused' },
                      { value: 'medium', label: 'Medium Risk', desc: 'Balanced portfolio' },
                      { value: 'high', label: 'High Risk', desc: 'Growth-focused' },
                    ].map((risk) => (
                      <label key={risk.value} className="relative cursor-pointer">
                        <input
                          type="radio"
                          name="riskAppetite"
                          value={risk.value}
                          checked={formData.riskAppetite === risk.value}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className={`p-4 border-2 rounded-lg transition-all ${
                          formData.riskAppetite === risk.value
                            ? 'border-accent-500 bg-accent-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}>
                          <p className="font-semibold text-gray-900">{risk.label}</p>
                          <p className="text-xs text-gray-600">{risk.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* MESSAGE & SUBMIT */}
            <Card variant="elevated" padding="lg">
              <Textarea
                label="Optional Message / Question"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Any specific concerns or questions about this stock? Let us know..."
                rows={5}
                helperText="Share details that will help our experts give you better insights"
              />

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>✓ Next Steps:</strong> We'll review your request and get back to you within 24–48 hours via email with a detailed analysis and call scheduling option.
                </p>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || !formData.fullName || !formData.email}
                size="lg"
                isLoading={isSubmitting}
                className="w-full bg-black hover:bg-gray-800 border-0 mt-8"
              >
                {isSubmitting ? 'Submitting...' : 'Request Stock Analysis'}
              </Button>
            </Card>
          </form>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'How long does consultation take?',
                a: 'Our experts review your request within 24–48 hours and provide detailed analysis with actionable insights.',
              },
              {
                q: 'Do I need to pay upfront?',
                a: 'No. Your consultation request is completely free. We charge only for premium advisory services (if you choose).',
              },
              {
                q: 'Are the experts SEBI-registered?',
                a: 'Yes. All our portfolio managers and consultants are SEBI-registered investment professionals with 10+ years experience.',
              },
              {
                q: 'Can I ask follow-up questions?',
                a: 'Absolutely. Our experts provide email support for 30 days post-consultation at no extra cost.',
              },
              {
                q: 'Is my data confidential?',
                a: 'Yes. We follow strict data privacy policies and never share your information with third parties.',
              },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Q: {item.q}</h3>
                <p className="text-gray-700">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="gradient-primary rounded-2xl mx-auto max-w-4xl py-12 text-center text-white">
        <h3 className="text-2xl md:text-3xl font-bold mb-3">Get Your Free Analysis Today</h3>
        <p className="text-blue-100 mb-6">Expert insights delivered within 24–48 hours</p>
      </Section>
    </>
  );
}
