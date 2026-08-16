import React, { useState } from 'react';
import { useFormik } from 'formik';
import { Mail, MessageCircle, Linkedin, Github, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = (values: FormValues) => {
    const errors: Partial<FormValues> = {};
    
    if (!values.name) {
      errors.name = 'O nome é obrigatório';
    } else if (values.name.trim().length < 3) {
      errors.name = 'O nome deve ter pelo menos 3 caracteres';
    }

    if (!values.email) {
      errors.email = 'O e-mail é obrigatório';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
      errors.email = 'Formato de e-mail inválido';
    }

    if (!values.subject) {
      errors.subject = 'O assunto é obrigatório';
    } else if (values.subject.trim().length < 3) {
      errors.subject = 'O assunto deve ter pelo menos 3 caracteres';
    }

    if (!values.message) {
      errors.message = 'A mensagem é obrigatória';
    } else if (values.message.trim().length < 10) {
      errors.message = 'A mensagem deve ter pelo menos 10 caracteres';
    }

    return errors;
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    validate,
    onSubmit: async (values, { resetForm }) => {
      setSubmitStatus('loading');
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setSubmitStatus('success');
        resetForm();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } catch (error) {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    },
  });

  const contactInfo = [
    {
      name: "WhatsApp",
      value: "(34) 99820-0981",
      url: "https://wa.me/5534998200981",
      icon: <MessageCircle className="w-5 h-5 text-[#3fb950]" />,
    },
    {
      name: "E-mail Direto",
      value: "dsimongomes@gmail.com",
      url: "mailto:dsimongomes@gmail.com",
      icon: <Mail className="w-5 h-5 text-[#58a6ff]" />,
    },
    {
      name: "LinkedIn",
      value: "/in/david-simon-gomes",
      url: "https://www.linkedin.com/in/david-simon-gomes",
      icon: <Linkedin className="w-5 h-5 text-[#0077b5]" />,
    },
    {
      name: "GitHub",
      value: "davidgomes-dev",
      url: "https://github.com/davidgomes-dev",
      icon: <Github className="w-5 h-5 text-white" />,
    }
  ];

  return (
    <section id="contact" className="py-16 border-t border-[#30363d]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <Mail className="w-6 h-6 text-[#58a6ff] shrink-0" />
              <span>Vamos Conversar</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed max-w-md">
              Sinta-se à vontade para entrar em contato. Estou disponível para propostas, dúvidas sobre projetos ou oportunidades de desenvolvimento de software.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {contactInfo.map((info, idx) => (
              <a 
                key={idx}
                href={info.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] hover:border-[#8b949e]/40 rounded-xl flex items-center gap-4 transition-all duration-200 group"
              >
                <div className="p-2.5 bg-[#21262d] border border-[#30363d] rounded-lg group-hover:bg-[#30363d] transition-colors">
                  {info.icon}
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                    {info.name}
                  </h3>
                  <p className="text-xs font-mono text-white">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#30363d]/60 pb-4">
            <h3 className="text-base font-bold text-white">
              Envie uma Mensagem
            </h3>
            <p className="text-xs text-[#8b949e] mt-1">
              Preencha os campos abaixo para me enviar um e-mail diretamente.
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[10px] uppercase font-mono font-bold text-[#8b949e] tracking-wider">
                  Seu Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Ex: João Silva"
                  className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
                    formik.touched.name && formik.errors.name
                      ? 'border-[#f85149] focus:ring-[#f85149]/30'
                      : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
                  }`}
                  {...formik.getFieldProps('name')}
                />
                {formik.touched.name && formik.errors.name ? (
                  <p className="text-[10px] font-mono text-[#f85149] flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{formik.errors.name}</span>
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[10px] uppercase font-mono font-bold text-[#8b949e] tracking-wider">
                  Seu E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Ex: joao@email.com"
                  className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
                    formik.touched.email && formik.errors.email
                      ? 'border-[#f85149] focus:ring-[#f85149]/30'
                      : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
                  }`}
                  {...formik.getFieldProps('email')}
                />
                {formik.touched.email && formik.errors.email ? (
                  <p className="text-[10px] font-mono text-[#f85149] flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{formik.errors.email}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-[10px] uppercase font-mono font-bold text-[#8b949e] tracking-wider">
                Assunto da Mensagem
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Ex: Proposta de projeto front-end"
                className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
                  formik.touched.subject && formik.errors.subject
                    ? 'border-[#f85149] focus:ring-[#f85149]/30'
                    : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
                }`}
                {...formik.getFieldProps('subject')}
              />
              {formik.touched.subject && formik.errors.subject ? (
                <p className="text-[10px] font-mono text-[#f85149] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{formik.errors.subject}</span>
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-[10px] uppercase font-mono font-bold text-[#8b949e] tracking-wider">
                Sua Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Escreva detalhadamente a sua mensagem..."
                className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all resize-none ${
                  formik.touched.message && formik.errors.message
                    ? 'border-[#f85149] focus:ring-[#f85149]/30'
                    : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
                }`}
                {...formik.getFieldProps('message')}
              />
              {formik.touched.message && formik.errors.message ? (
                <p className="text-[10px] font-mono text-[#f85149] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{formik.errors.message}</span>
                </p>
              ) : null}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="submit"
                disabled={submitStatus === 'loading'}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#1f6feb] hover:bg-[#388bfd] disabled:bg-[#1f6feb]/60 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed select-none active:scale-95"
              >
                {submitStatus === 'loading' ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar Mensagem</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <p className="text-xs text-[#3fb950] font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mensagem enviada com sucesso!</span>
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-xs text-[#f85149] font-mono flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>Erro ao enviar. Tente novamente.</span>
                </p>
              )}
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
