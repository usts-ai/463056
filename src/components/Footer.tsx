import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const links = [
    { title: 'À propos', url: '#about' },
    { title: 'Politique de confidentialité', url: '#privacy' },
    { title: 'Conditions d\'utilisation', url: '#terms' },
    { title: 'Contact', url: '#contact' },
    { title: 'Support', url: '#support' }
  ];

  const socials = [
    { 
      name: 'LinkedIn',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
      url: '#linkedin'
    },
    { 
      name: 'Twitter',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
        </svg>
      ),
      url: '#twitter'
    },
    { 
      name: 'Facebook',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      ),
      url: '#facebook'
    },
    { 
      name: 'Instagram',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
      url: '#instagram'
    }
  ];

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="bg-gray-100 pt-12 pb-8 mt-12"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="w-full md:w-4/12 mb-8 md:mb-0"
          >
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-[#002D62] rounded-md flex items-center justify-center mr-3">
                <span className="text-white text-lg font-bold">BI</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">BâtiExpert</h2>
            </div>
            <p className="text-gray-600 mb-4 pr-4">
              Solution complète pour l'expertise immobilière et bâtiment. Facilitez la gestion de vos dossiers clients et la création de rapports professionnels.
            </p>
            <div className="flex space-x-4 mt-6">
              {socials.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ y: -5, color: '#002D62' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + (index * 0.1) }}
                  className="text-gray-500 hover:text-[#002D62] transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <div className="w-full md:w-8/12">
            <div className="flex flex-wrap">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="w-full sm:w-6/12 md:w-3/12 mb-8"
              >
                <h3 className="text-gray-800 font-semibold mb-4">Solutions</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Expertise immobilière</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Gestion de dossiers</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Génération de rapports</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Export PDF</a></li>
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="w-full sm:w-6/12 md:w-3/12 mb-8"
              >
                <h3 className="text-gray-800 font-semibold mb-4">Ressources</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Centre d'aide</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Documentation</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Blog</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Webinaires</a></li>
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="w-full sm:w-6/12 md:w-3/12 mb-8"
              >
                <h3 className="text-gray-800 font-semibold mb-4">Entreprise</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">À propos</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Carrières</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Partenaires</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#002D62] transition-colors">Presse</a></li>
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.3 }}
                className="w-full sm:w-6/12 md:w-3/12 mb-8"
              >
                <h3 className="text-gray-800 font-semibold mb-4">Contact</h3>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" />
                    </svg>
                    <span>10 Rue de la Paix, 75002 Paris</span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" />
                    </svg>
                    <span>01 23 45 67 89</span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" />
                    </svg>
                    <span>contact@batiexpert.fr</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} BâtiExpert. Tous droits réservés.
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link, index) => (
              <motion.a
                key={link.title}
                href={link.url}
                whileHover={{ color: '#002D62' }}
                className="text-gray-500 text-sm hover:text-[#002D62] transition-colors"
              >
                {link.title}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
