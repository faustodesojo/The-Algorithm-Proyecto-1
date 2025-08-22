import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0d3953] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="https://horizons-cdn.hostinger.com/2a65d694-ae24-4b16-95ef-00143f1ec092/b1981ea43b8209d6ad38ee248bc31f55.jpg" alt="The Algorithm PRO Logo" className="w-10 h-10 rounded-lg" />
              <span className="text-xl font-bold">The Algorithm PRO</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Bot de trading automático de divisas que te ayuda a maximizar tus inversiones con un rendimiento promedio del 5% mensual.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Enlaces Rápidos</span>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/planes" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                  Planes
                </Link>
              </li>
              <li>
                <Link to="/monitoreo" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                  Monitoreo
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-[#28E9C4] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Contacto</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#28E9C4]" />
                <span className="text-gray-300 text-sm">info@algorithmpro.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#28E9C4]" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#28E9C4]" />
                <span className="text-gray-300 text-sm">Madrid, España</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 The Algorithm PRO. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;