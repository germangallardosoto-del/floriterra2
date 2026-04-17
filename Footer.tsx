import React, { useState } from 'react';
import { Leaf, Instagram, Twitter, Facebook, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onAdminAccess?: () => void;
}

export default function Footer({ onAdminAccess }: FooterProps) {
  const [lastClickTime, setLastClickTime] = useState(0);

  const handleLogoClick = () => {
    const currentTime = Date.now();
    const timeDiff = currentTime - lastClickTime;

    if (timeDiff > 0 && timeDiff < 500) {
      if (onAdminAccess) onAdminAccess();
      setLastClickTime(0);
    } else {
      setLastClickTime(currentTime);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-green text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div 
              className="flex items-center gap-2 mb-6 cursor-pointer group h-12"
              onClick={handleLogoClick}
            >
              <img 
                src="/src/components/ChatGPT Image 17 abr 2026, 10_51_36.png" 
                alt="Floriterra Logo" 
                className="h-full w-auto brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-8">
              Tu destino para encontrar la planta perfecta. Calidad, pasión y naturaleza en un solo lugar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Catálogo</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#interior" className="hover:text-white transition-colors">Plantas de Interior</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Novedades</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accesorios</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/50">Empresa</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cuidados</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Soporte</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-center gap-2"><Mail size={16} /> hola@floriterra.com</li>
              <li className="flex items-center gap-2"><Phone size={16} /> 272771</li>
              <li>Hijuelas, Chile</li>
              <li className="text-xs text-white/40 italic">Abierto de 8:00 a 15:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 text-center text-xs text-white/50">
          <p>© 2026 Floriterra. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
