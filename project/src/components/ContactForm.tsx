import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { supabase, type ContactInsert } from '@/lib/supabase';

type FormErrors = {
  name?: string;
  message?: string;
  email?: string;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name';
    if (!form.message.trim()) newErrors.message = 'Please enter your message';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setErrorMsg('');

    const contact: ContactInsert = {
      name: form.name.trim(),
      email: form.email.trim() || null,
      phone: form.phone.trim() || null,
      message: form.message.trim(),
    };

    const { error } = await supabase.from('contacts').insert(contact);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
      return;
    }

    setStatus('success');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-8 py-12 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="mt-5 font-heading text-2xl font-bold text-[var(--text)]">
          Message Sent
        </h3>
        <p className="mt-3 max-w-md text-[var(--muted-text)]">
          Thank you for reaching out! We&apos;ll get back to you as soon as possible.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm text-[var(--accent)] underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-luxury sm:p-8"
      noValidate
    >
      {status === 'error' && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          {errorMsg}
        </div>
      )}

      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c_name" className="label-luxury">
              Name <span className="text-[var(--primary)]">*</span>
            </label>
            <input
              id="c_name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`input-luxury ${errors.name ? 'border-red-400 ring-1 ring-red-200' : ''}`}
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="c_phone" className="label-luxury">
              Phone <span className="text-[var(--muted-text)] font-normal">(optional)</span>
            </label>
            <input
              id="c_phone"
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="input-luxury"
              placeholder="Your phone number"
            />
          </div>
        </div>

        <div>
          <label htmlFor="c_email" className="label-luxury">
            Email <span className="text-[var(--muted-text)] font-normal">(optional)</span>
          </label>
          <input
            id="c_email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={`input-luxury ${errors.email ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            placeholder="Your email address"
          />
          {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="c_message" className="label-luxury">
            Message <span className="text-[var(--primary)]">*</span>
          </label>
          <textarea
            id="c_message"
            value={form.message}
            onChange={(e) => handleChange('message', e.target.value)}
            rows={5}
            className={`input-luxury resize-none ${errors.message ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            placeholder="How can we help you?"
          />
          {errors.message && <p className="mt-1.5 text-sm text-red-600">{errors.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[var(--primary-dark)] hover:shadow-lg hover:shadow-[var(--primary)]/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
