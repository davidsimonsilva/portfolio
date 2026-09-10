import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { CONTACT_INFO_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="py-16 border-t border-[#30363d] scroll-mt-24" aria-label="Seção de Contato">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading 
            icon={<Mail className="w-6 h-6" />}
            title="Vamos Conversar"
            description="Sinta-se à vontade para entrar em contato. Estou disponível para propostas, dúvidas sobre projetos ou oportunidades de desenvolvimento de software."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3" aria-label="Canais de Contato">
            {CONTACT_INFO_DATA.map((info, idx) => (
              <a 
                key={idx}
                href={info.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${info.name}: ${info.value}`}
                className="p-4 bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] hover:border-[#58a6ff]/50 rounded-xl flex items-center gap-4 transition-all duration-200 group cursor-pointer"
              >
                <div className="p-2.5 bg-[#21262d] border border-[#30363d] rounded-lg group-hover:bg-[#30363d] transition-colors" aria-hidden="true">
                  {info.iconName === 'mail' ? (
                    <Mail className="w-5 h-5 text-[#58a6ff]" />
                  ) : info.iconName === 'linkedin' ? (
                    <Linkedin className="w-5 h-5 text-[#0077b5]" />
                  ) : (
                    <Github className="w-5 h-5 text-white" />
                  )}
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">
                    {info.name}
                  </h3>
                  <p className="text-xs font-medium text-white">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>
    </section>
  );
}
