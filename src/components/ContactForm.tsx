import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { Send, Loader2, CheckCircle2, AlertCircle, Mail, ShieldAlert } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { checkRateLimit, recordSubmissionAttempt } from '../utils/rateLimit';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website_url_hp?: string;
}

export const ContactForm: React.FC = () => {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'rate_limited'>('idle');
  const [cooldownMinutes, setCooldownMinutes] = useState<number>(0);

  const myEmail = 'dsimongomes@gmail.com';

  useEffect(() => {
    const status = checkRateLimit();
    if (!status.allowed) {
      setSubmitStatus('rate_limited');
      setCooldownMinutes(status.remainingMinutes);
    }
  }, []);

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
      website_url_hp: '',
    },
    validate,
    onSubmit: async (values, { resetForm }) => {
      if (values.website_url_hp) {
        setSubmitStatus('success');
        resetForm();
        return;
      }

      const limitCheck = checkRateLimit();
      if (!limitCheck.allowed) {
        setSubmitStatus('rate_limited');
        setCooldownMinutes(limitCheck.remainingMinutes);
        return;
      }

      setSubmitStatus('loading');
      
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      try {
        if (serviceId && templateId && publicKey) {
          await emailjs.send(
            serviceId,
            templateId,
            {
              name: values.name,
              from_name: values.name,
              email: values.email,
              from_email: values.email,
              reply_to: values.email,
              subject: values.subject,
              title: values.subject,
              message: values.message,
              to_email: myEmail,
            },
            publicKey
          );
        } else {
          const bodyContent = `Olá David,\n\nNome: ${values.name}\nE-mail para resposta: ${values.email}\n\nMensagem:\n${values.message}\n\n---\nEnviado através do portfólio.`;
          const mailtoUrl = `mailto:${myEmail}?subject=${encodeURIComponent(
            `[Portfólio] ${values.subject}`
          )}&body=${encodeURIComponent(bodyContent)}`;

          window.location.href = mailtoUrl;
        }

        recordSubmissionAttempt();
        setSubmitStatus('success');
        resetForm();

        const postSubmitCheck = checkRateLimit();
        if (!postSubmitCheck.allowed) {
          setSubmitStatus('rate_limited');
          setCooldownMinutes(postSubmitCheck.remainingMinutes);
        } else {
          setTimeout(() => setSubmitStatus('idle'), 6000);
        }
      } catch (err) {
        console.error('Erro ao enviar mensagem:', err);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 6000);
      }
    },
  });

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#30363d]/60 pb-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#58a6ff]" />
          Envie uma Mensagem
        </h3>
        <p className="text-xs text-[#8b949e] mt-1">
          A mensagem será enviada diretamente para dsimongomes@gmail.com.
        </p>
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-semibold text-[#8b949e]">
              Seu Nome
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ex: João Silva"
              aria-invalid={!!(formik.touched.name && formik.errors.name)}
              aria-describedby={formik.touched.name && formik.errors.name ? "name-error" : undefined}
              className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
                formik.touched.name && formik.errors.name
                  ? 'border-[#f85149] focus:ring-[#f85149]/30'
                  : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
              }`}
              {...formik.getFieldProps('name')}
            />
            {formik.touched.name && formik.errors.name && (
              <p id="name-error" className="text-xs text-[#f85149] flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{formik.errors.name}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-[#8b949e]">
              Seu E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Ex: joao@email.com"
              aria-invalid={!!(formik.touched.email && formik.errors.email)}
              aria-describedby={formik.touched.email && formik.errors.email ? "email-error" : undefined}
              className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
                formik.touched.email && formik.errors.email
                  ? 'border-[#f85149] focus:ring-[#f85149]/30'
                  : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
              }`}
              {...formik.getFieldProps('email')}
            />
            {formik.touched.email && formik.errors.email && (
              <p id="email-error" className="text-xs text-[#f85149] flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{formik.errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="subject" className="text-xs font-semibold text-[#8b949e]">
            Assunto da Mensagem
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Ex: Proposta de projeto front-end"
            aria-invalid={!!(formik.touched.subject && formik.errors.subject)}
            aria-describedby={formik.touched.subject && formik.errors.subject ? "subject-error" : undefined}
            className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
              formik.touched.subject && formik.errors.subject
                ? 'border-[#f85149] focus:ring-[#f85149]/30'
                : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
            }`}
            {...formik.getFieldProps('subject')}
          />
          {formik.touched.subject && formik.errors.subject && (
            <p id="subject-error" className="text-xs text-[#f85149] flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{formik.errors.subject}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="message" className="text-xs font-semibold text-[#8b949e]">
            Sua Mensagem
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Escreva detalhadamente a sua mensagem..."
            aria-invalid={!!(formik.touched.message && formik.errors.message)}
            aria-describedby={formik.touched.message && formik.errors.message ? "message-error" : undefined}
            className={`w-full px-3.5 py-2.5 bg-[#0d1117] border rounded-lg text-xs text-white placeholder-[#8b949e] focus:outline-none focus:ring-1 transition-all ${
              formik.touched.message && formik.errors.message
                ? 'border-[#f85149] focus:ring-[#f85149]/30'
                : 'border-[#30363d] focus:border-[#58a6ff] focus:ring-[#58a6ff]/30'
            }`}
            {...formik.getFieldProps('message')}
          />
          {formik.touched.message && formik.errors.message && (
            <p id="message-error" className="text-xs text-[#f85149] flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{formik.errors.message}</span>
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true" tabIndex={-1}>
          <input
            type="text"
            name="website_url_hp"
            tabIndex={-1}
            autoComplete="off"
            value={formik.values.website_url_hp}
            onChange={formik.handleChange}
          />
        </div>

        {submitStatus === 'rate_limited' && (
          <div className="p-3 bg-[#f85149]/10 border border-[#f85149]/40 rounded-lg flex items-start gap-2.5 text-xs text-[#f85149]">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Limite temporário de envios atingido.</p>
              <p className="text-[#8b949e] mt-0.5">
                Por segurança, permitimos até 3 mensagens por hora. Aguarde cerca de {cooldownMinutes} {cooldownMinutes === 1 ? 'minuto' : 'minutos'} para tentar novamente ou envie um e-mail direto.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="submit"
            disabled={submitStatus === 'loading' || submitStatus === 'rate_limited'}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#1f6feb] hover:bg-[#388bfd] disabled:bg-[#1f6feb]/50 disabled:opacity-60 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed select-none active:scale-95"
          >
            {submitStatus === 'loading' ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Enviando...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Enviar Mensagem</span>
              </>
            )}
          </button>

          {submitStatus === 'success' && (
            <p className="text-xs text-[#3fb950] font-mono flex items-center gap-1.5" role="status">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Mensagem enviada com sucesso!</span>
            </p>
          )}
          {submitStatus === 'error' && (
            <p className="text-xs text-[#f85149] font-mono flex items-center gap-1.5" role="alert">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <span>Ocorreu um erro ao enviar a mensagem. Tente novamente.</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
