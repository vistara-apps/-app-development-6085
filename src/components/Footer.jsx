import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Youtube,
  ExternalLink 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/nkopava',
      color: 'hover:text-blue-600'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/nkopava',
      color: 'hover:text-pink-600'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/nkopava',
      color: 'hover:text-red-600'
    }
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'info@nkopava.cz',
      link: 'mailto:info@nkopava.cz'
    },
    {
      icon: Phone,
      label: 'Telefon',
      value: '+420 123 456 789',
      link: 'tel:+420123456789'
    },
    {
      icon: MapPin,
      label: 'Adresa',
      value: 'Sportovní hala Opava, Opava 746 01',
      link: 'https://maps.google.com/?q=Sportovní+hala+Opava'
    }
  ];

  const quickLinks = [
    { name: 'O klubu', href: '#hero' },
    { name: 'Hráči', href: '#players' },
    { name: 'Zápasy', href: '#matches' },
    { name: 'Tabulka', href: '#league' },
    { name: 'Sponzoři', href: '#sponsors' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">OL</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Nohejbalový Klub Opava</h3>
                <p className="text-gray-400">Opava Lions Hub</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Profesionální nohejbalový klub z Opavy soutěžící v 1. lize České republiky. 
              Jsme hrdí na naši tradici a úspěchy, které dosahujeme díky skvělému týmu 
              hráčů a podpoře našich fanoušků.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center transition-colors ${social.color} hover:bg-gray-700`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Rychlé odkazy</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors hover:underline text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Kontakt</h4>
            <ul className="space-y-4">
              {contactInfo.map((contact) => {
                const IconComponent = contact.icon;
                return (
                  <li key={contact.label}>
                    <a
                      href={contact.link}
                      target={contact.link.startsWith('http') ? '_blank' : '_self'}
                      rel={contact.link.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="flex items-start space-x-3 text-gray-300 hover:text-white transition-colors group"
                    >
                      <IconComponent className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">{contact.label}</p>
                        <p className="text-sm flex items-center">
                          {contact.value}
                          {contact.link.startsWith('http') && (
                            <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Nohejbalový Klub Opava. Všechna práva vyhrazena.
            </p>
            
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Ochrana soukromí
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Podmínky použití
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;