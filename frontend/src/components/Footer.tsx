import { FooterCTA } from './footer/FooterCTA';
import { FooterNav } from './footer/FooterNav';
import { FooterSocial } from './footer/FooterSocial';
import { FooterBottom } from './footer/FooterBottom';

export default function Footer() {
  return (
    <footer
      className="relative w-full border-t border-white/10 bg-[#050505] overflow-hidden"
      id="footer"
    >
      {/* Efecto Ascendente (Suelo Luminoso) */}
      <div className="absolute bottom-0 left-0 w-full h-125 bg-linear-to-t from-brand/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <FooterCTA />

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-6">
            <FooterNav />
            <FooterSocial />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}
