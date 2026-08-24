import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, CalendarHeart, Phone, MessageSquare } from 'lucide-react';
import { supabase, type BookingInsert } from '@/lib/supabase';
import { siteConfig, services } from '@/data/siteConfig';

type FormErrors = {
  full_name?: string;
  phone?: string;
  preferred_date?: string;
  preferred_time?: string;
  service?: string;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookingForm() {
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    preferred_date: '',
    preferred_time: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.full_name.trim()) newErrors.full_name = 'Please enter your full name';
    if (!form.phone.trim()) newErrors.phone = 'Please enter your phone number';
    else if (form.phone.replace(/\D/g, '').length < 7) newErrors.phone = 'Please enter a valid phone number';
    if (!form.preferred_date) newErrors.preferred_date = 'Please select a preferred date';
    if (!form.preferred_time) newErrors.preferred_time = 'Please select a preferred time';
    if (!form.service) newErrors.service = 'Please select a service';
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

    const booking: BookingInsert = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      preferred_date: form.preferred_date,
      preferred_time: form.preferred_time,
      service: form.service,
      message: form.message.trim() || null,
    };

    const { error } = await supabase.from('bookings').insert(booking);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
      return;
    }

    setStatus('success');
    setForm({ full_name: '', phone: '', preferred_date: '', preferred_time: '', service: '', message: '' });
  };

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM',
  ];

  const today = new Date().toISOString().split('T')[0];

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-8 py-16 text-center shadow-luxury"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="mt-5 font-heading text-2xl font-bold text-[var(--text)]">
          Request Received
        </h3>
        <p className="mt-3 max-w-md text-[var(--muted-text)]">
          Thank you! Your appointment request has been submitted. We will contact you shortly to confirm your booking. For urgent requests, please call us directly.
        </p>
        <a
          href={`tel:${siteConfig.phone}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-dark)]"
        >
          <Phone className="h-4 w-4" />
          {siteConfig.phoneDisplay}
        </a>
        <button
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm text-[var(--accent)] underline-offset-4 hover:underline"
        >
          Submit another request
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

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="full_name" className="label-luxury">
            Full Name <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            value={form.full_name}
            onChange={(e) => handleChange('full_name', e.target.value)}
            className={`input-luxury ${errors.full_name ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            placeholder="Your full name"
            aria-invalid={!!errors.full_name}
            aria-describedby={errors.full_name ? 'name-error' : undefined}
          />
          {errors.full_name && (
            <p id="name-error" className="mt-1.5 text-sm text-red-600">{errors.full_name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="label-luxury">
            Phone Number <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={`input-luxury ${errors.phone ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            placeholder="03XX XXXXXXX"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Service */}
        <div>
          <label htmlFor="service" className="label-luxury">
            Service <span className="text-[var(--primary)]">*</span>
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className={`input-luxury ${errors.service ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? 'service-error' : undefined}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
            <option value="Other">Other</option>
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1.5 text-sm text-red-600">{errors.service}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label htmlFor="preferred_date" className="label-luxury">
            Preferred Date <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            id="preferred_date"
            type="date"
            min={today}
            value={form.preferred_date}
            onChange={(e) => handleChange('preferred_date', e.target.value)}
            className={`input-luxury ${errors.preferred_date ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            aria-invalid={!!errors.preferred_date}
            aria-describedby={errors.preferred_date ? 'date-error' : undefined}
          />
          {errors.preferred_date && (
            <p id="date-error" className="mt-1.5 text-sm text-red-600">{errors.preferred_date}</p>
          )}
        </div>

        {/* Time */}
        <div>
          <label htmlFor="preferred_time" className="label-luxury">
            Preferred Time <span className="text-[var(--primary)]">*</span>
          </label>
          <select
            id="preferred_time"
            value={form.preferred_time}
            onChange={(e) => handleChange('preferred_time', e.target.value)}
            className={`input-luxury ${errors.preferred_time ? 'border-red-400 ring-1 ring-red-200' : ''}`}
            aria-invalid={!!errors.preferred_time}
            aria-describedby={errors.preferred_time ? 'time-error' : undefined}
          >
            <option value="">Select a time</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.preferred_time && (
            <p id="time-error" className="mt-1.5 text-sm text-red-600">{errors.preferred_time}</p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label-luxury">
            Message / Special Request <span className="text-[var(--muted-text)] font-normal">(optional)</span>
          </label>
          <textarea
            id="message"
            value={form.message}
            onChange={(e) => handleChange('message', e.target.value)}
            rows={4}
            className="input-luxury resize-none"
            placeholder="Any special requests or details we should know..."
          />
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
            Submitting...
          </>
        ) : (
          <>
            <CalendarHeart className="h-4 w-4" />
            Request Appointment
          </>
        )}
      </button>

      <p className="mt-4 text-center text-sm text-[var(--muted-text)]">
        Your request will be reviewed and we&apos;ll contact you to confirm.
      </p>

      {/* Quick contact */}
      <div className="mt-5 flex flex-col items-center gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-center">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
        >
          <Phone className="h-4 w-4" />
          Call {siteConfig.phoneDisplay}
        </a>
        <span className="hidden text-[var(--border-strong)] sm:inline">|</span>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
        >
          <MessageSquare className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
