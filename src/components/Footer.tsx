import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="container-section py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold">📈</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Stock Analyser</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Empowering Indian retail investors with data-driven stock insights and expert consultation.
            </p>
          </div>
          
          {/* Product */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/analyze" className="text-gray-600 hover:text-primary-700 transition-colors">Stock Analysis</Link></li>
              <li><Link href="/consult" className="text-gray-600 hover:text-primary-700 transition-colors">Expert Consultation</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Features</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Disclaimer</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2026 Your Stock Analyser. All rights reserved. Data sourced from NSE & BSE.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-primary-700 transition-colors">Twitter</a>
              <a href="#" className="text-gray-500 hover:text-primary-700 transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-500 hover:text-primary-700 transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
