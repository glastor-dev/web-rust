import Image from 'next/image';
import { GithubIcon, InstagramIcon, Mail, TelegramIcon, WhatsAppIcon } from '@/components/ui/Icon';

export function FooterSocial() {
  return (
    <div>
      <p className="text-xs font-bold text-white tracking-widest mb-5">Síguenos</p>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/glastor-core"
            target="_blank"
            rel="noopener noreferrer"
            title="GLASTOR Core en GitHub"
            aria-label="GLASTOR Core en GitHub"
            className="text-zinc-400 hover:text-brand hover:scale-110 transition-all inline-flex items-center justify-center"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/5491132578591"
            target="_blank"
            rel="noopener noreferrer"
            title="Contactar por WhatsApp"
            aria-label="Contactar por WhatsApp"
            className="text-zinc-400 hover:text-brand hover:scale-110 transition-all inline-flex items-center justify-center"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>
          <a
            href="https://t.me/zerhocool"
            target="_blank"
            rel="noopener noreferrer"
            title="Contactar por Telegram"
            aria-label="Contactar por Telegram"
            className="text-zinc-400 hover:text-brand hover:scale-110 transition-all inline-flex items-center justify-center"
          >
            <TelegramIcon className="w-5 h-5" />
          </a>
          <a
            href="https://instagram.com/glastorgroup"
            target="_blank"
            rel="noopener noreferrer"
            title="GLASTOR en Instagram"
            aria-label="GLASTOR en Instagram"
            className="text-zinc-400 hover:text-brand hover:scale-110 transition-all inline-flex items-center justify-center"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:founder@glastor.es"
            title="Enviar correo a founder@glastor.es"
            aria-label="Enviar correo a founder@glastor.es"
            className="text-zinc-400 hover:text-brand hover:scale-110 transition-all inline-flex items-center justify-center"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <a
            href="https://auth.afip.gob.ar/contribuyente_/login.xhtml"
            target="_blank"
            rel="noopener noreferrer"
            className="relative block h-14 w-10 opacity-60 hover:opacity-100 transition-opacity"
          >
            <Image
              src="/images/DATAWEB.jpg"
              alt="Data fiscal"
              fill
              sizes="40px"
              className="object-contain rounded-sm grayscale hover:grayscale-0 transition-all duration-300"
            />
          </a>
          <Image
            src="https://res.cloudinary.com/dzualplqi/image/upload/f_auto,q_auto,w_60/v1783566465/iso-27001_hzcz5n.webp"
            alt="ISO 27001 Certified"
            width={100}
            height={100}
            className="h-14 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity rounded-sm grayscale hover:grayscale-0"
          />
        </div>
      </div>
    </div>
  );
}
