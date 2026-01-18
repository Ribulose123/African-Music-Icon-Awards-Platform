import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AMIANavigation } from '@/app/components/AMIANavigation';
import { HomePage } from '@/app/pages/HomePage';
import { AboutPage } from '@/app/pages/AboutPage';
import { CategoriesPage } from '@/app/pages/CategoriesPage';
import { NomineesPage } from '@/app/pages/NomineesPage';
// import { VotingPage } from '@/app/pages/VotingPage'; // Commented out - Coming Soon
import { WinnersPage } from '@/app/pages/WinnersPage';
import { HallOfFamePage } from '@/app/pages/HallOfFamePage';
import { EventNightPage } from '@/app/pages/EventNightPage';
import { NewsPage } from '@/app/pages/NewsPage';
import { Instagram, Twitter, Facebook, Youtube, Mail } from 'lucide-react';
import { LanguageProvider, useLanguage } from '@/app/context/LanguageContext';
import { ThemeProvider } from '@/app/context/ThemeContext';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Scroll to top when page changes - instant scroll for immediate response
    window.scrollTo(0, 0);
    // Ensure body can scroll - force it!
    document.body.style.overflow = '';
    document.body.style.overflowY = 'auto';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = 'scroll';
  }, [currentPage]);

  // Ensure scrolling is always enabled on mount
  useEffect(() => {
    document.body.style.overflow = '';
    document.body.style.overflowY = 'auto';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = 'scroll';
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'categories':
        return <CategoriesPage onNavigate={setCurrentPage} />;
      case 'nominees':
        return <NomineesPage onNavigate={setCurrentPage} />;
      // case 'voting':
      //   return <VotingPage onNavigate={setCurrentPage} />; // Commented out - Coming Soon
      case 'winners':
        return <WinnersPage onNavigate={setCurrentPage} />;
      case 'hall-of-fame':
        return <HallOfFamePage onNavigate={setCurrentPage} />;
      case 'event':
        return <EventNightPage onNavigate={setCurrentPage} />;
      case 'news':
        return <NewsPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen dark:bg-black dark:text-white light:bg-white light:text-black">
          {/* Navigation */}
          <AMIANavigation currentPage={currentPage} onNavigate={setCurrentPage} />

          {/* Page Content */}
          <AnimatePresence mode="wait">
            <motion.main
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {renderPage()}
            </motion.main>
          </AnimatePresence>

          {/* Footer */}
          <Footer onNavigate={setCurrentPage} />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 dark:bg-black light:bg-white flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-raleway text-6xl font-bold tracking-tight dark:text-white light:text-black mb-4">
            AMI
          </h1>
          <div className="w-32 h-[2px] bg-gradient-to-r from-[#6401CF] to-[#FF4350] mx-auto" />
        </motion.div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 dark:bg-black light:bg-white border-t dark:border-white/5 light:border-black/10">
      <div className="max-w-full lg:max-w-[80%] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        {/* Minimal Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* Navigation */}
          <div>
            <h4 className="font-inter text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 uppercase tracking-wider mb-3 lg:mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 lg:space-y-3 dark:text-neutral-400 light:text-neutral-600 font-inter text-xs lg:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.categories')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('nominees')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.nominees')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('winners')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.winners')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('hall-of-fame')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.hallOfFame')}
                </button>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-inter text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 uppercase tracking-wider mb-3 lg:mb-4">
              {t('nav.about')}
            </h4>
            <ul className="space-y-2 lg:space-y-3 dark:text-neutral-400 light:text-neutral-600 font-inter text-xs lg:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('news')}
                  className="dark:hover:text-white light:hover:text-black transition-colors"
                >
                  {t('nav.news')}
                </button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Press</button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Contact</button>
              </li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="font-inter text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 uppercase tracking-wider mb-3 lg:mb-4">
              Partners
            </h4>
            <ul className="space-y-2 lg:space-y-3 dark:text-neutral-400 light:text-neutral-600 font-inter text-xs lg:text-sm">
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Sponsors</button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Media Partners</button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Broadcasters</button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-inter text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 uppercase tracking-wider mb-3 lg:mb-4">
              Legal
            </h4>
            <ul className="space-y-2 lg:space-y-3 dark:text-neutral-400 light:text-neutral-600 font-inter text-xs lg:text-sm">
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Privacy</button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Terms</button>
              </li>
              <li>
                <button className="dark:hover:text-white light:hover:text-black transition-colors">Cookies</button>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-inter text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 uppercase tracking-wider mb-3 lg:mb-4">
              Follow
            </h4>
            <div className="flex gap-3 lg:gap-4">
              <button className="dark:text-neutral-400 dark:hover:text-white light:text-neutral-600 light:hover:text-black transition-colors">
                <Instagram className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
              <button className="dark:text-neutral-400 dark:hover:text-white light:text-neutral-600 light:hover:text-black transition-colors">
                <Twitter className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
              <button className="dark:text-neutral-400 dark:hover:text-white light:text-neutral-600 light:hover:text-black transition-colors">
                <Youtube className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom - Minimal */}
        <div className="pt-6 lg:pt-8 border-t dark:border-white/5 light:border-black/10 text-[10px] lg:text-xs dark:text-neutral-600 light:text-neutral-400 font-inter">
          <p>© {currentYear} African Music Icon Awards. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ Icon }: { Icon: any }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="w-10 h-10 bg-neutral-900 border border-white/20 rounded-full flex items-center justify-center text-[#6401CF] hover:bg-gradient-to-r hover:from-[#6401CF] hover:to-[#FF4350] hover:text-white transition-all"
    >
      <Icon className="w-5 h-5" />
    </motion.button>
  );
}