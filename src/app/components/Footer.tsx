import { Link } from 'react-router';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#2b81e3] rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-lg">M</span>
              </div>
              <span className="font-semibold text-lg text-black">Multimodalidad</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Sitio web hecho para la clase de Multimodalidad: teoría, investigación y pedagogía de lenguas adicionales.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-600 hover:text-[#2b81e3] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/research"
                  className="text-sm text-gray-600 hover:text-[#2b81e3] transition-colors"
                >
                  What is it?
                </Link>
              </li>
              <li>
                <Link
                  to="/publications"
                  className="text-sm text-gray-600 hover:text-[#2b81e3] transition-colors"
                >
                  Pedagogy and Multimodality
                </Link>
              </li>
              <li>
                <Link
                  to="/teaching"
                  className="text-sm text-gray-600 hover:text-[#2b81e3] transition-colors"
                >
                  Affordances
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail size={16} className="text-[#2b81e3]" />
                <span>mperor.rivas@correounivalle.edu.co</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail size={16} className="text-[#2b81e3]" />
                <span>mayra.pereira@correounivalle.edu.co</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin size={16} className="text-[#2b81e3]" />
                <span>Universidad del Valle, Maestría EILIC</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-gray-500">
            © {currentYear} Multimodalidad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
