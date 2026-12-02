import React, { useState } from 'react';

const EMAIL_ADDRESS = 'anselmco.lr@gmail.com';

const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const YoutubeIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/anxem',
    Icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chibuzor-obilor-4114421b',
    Icon: LinkedinIcon,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@anselmobilor',
    Icon: YoutubeIcon,
  },
];

const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        if (!trimmed) return 'Full name is required.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        if (trimmed.length > 80) return 'Name must be under 80 characters.';
        return '';
      case 'email':
        if (!trimmed) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return '';
      case 'message':
        if (!trimmed) return 'Please include a short message.';
        if (trimmed.length < 15) return 'Message should be at least 15 characters.';
        if (trimmed.length > 2000) return 'Message cannot exceed 2,000 characters.';
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    return !Object.values(nextErrors).some(Boolean);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;
    if (!validateAll()) return;

    setStatus('submitting');
    setStatusMessage('');

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
      );
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
      setStatus('success');
      setStatusMessage('Opening your default mail client with your message pre-filled.');
      setFormData({ name: '', email: '', message: '', honeypot: '' });
      setTouched({});
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) throw new Error('Failed to send message.');

      setStatus('success');
      setStatusMessage('Message transmitted successfully. I will get back to you shortly.');
      setFormData({ name: '', email: '', message: '', honeypot: '' });
      setTouched({});
    } catch {
      setStatus('error');
      setStatusMessage(`Transmission failed. Please email me directly at ${EMAIL_ADDRESS}.`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start bg-bgCard/30 border border-white/5 p-6 sm:p-8 md:p-12 rounded-sm">
      {/* Left Column: Info, Direct Email & Socials */}
      <div className="lg:col-span-5 space-y-6">
        <div className="text-xs font-mono uppercase tracking-widest text-accentCyan">
          Connect
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Initiate Contact.
        </h2>
        <p className="text-textMuted text-xs sm:text-sm leading-relaxed">
          Whether it's a technical inquiry, a product collaboration, or an engineering opportunity—my inbox is open for high-signal conversations.
        </p>

        {/* Direct Email Box with Copy Action */}
        <div className="p-3.5 bg-[#0b0f19] border border-white/10 rounded-sm flex items-center justify-between gap-3 font-mono text-xs">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="flex items-center gap-2.5 text-slate-300 hover:text-accentCyan transition-colors truncate"
          >
            <svg className="w-4 h-4 text-accentCyan shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span className="truncate">{EMAIL_ADDRESS}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/10 bg-white/5 text-[11px] text-textMuted hover:text-white hover:border-accentCyan/40 transition-colors cursor-pointer"
          >
            {copied ? (
              <span className="text-accentGreen">✓ Copied</span>
            ) : (
              <span>Copy</span>
            )}
          </button>
        </div>

        {/* Social Icon Links */}
        <div className="space-y-2.5 pt-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Social Profiles
          </div>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="w-10 h-10 border border-white/10 bg-[#0b0f19] flex items-center justify-center text-textMuted hover:border-accentCyan/50 hover:text-accentCyan hover:bg-accentCyan/5 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Validated Contact Form */}
      <div className="lg:col-span-7 w-full">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 font-mono text-xs">
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="text-slate-400 uppercase tracking-wider flex items-center justify-between"
            >
              <span>Full Name *</span>
              {touched.name && errors.name && (
                <span className="text-[11px] text-red-400 normal-case">{errors.name}</span>
              )}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Jane Doe"
              aria-invalid={Boolean(touched.name && errors.name)}
              className={`w-full bg-[#0b0f19] border px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none transition-colors ${
                touched.name && errors.name
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-white/10 focus:border-accentCyan/60'
              }`}
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="text-slate-400 uppercase tracking-wider flex items-center justify-between"
            >
              <span>Email Address *</span>
              {touched.email && errors.email && (
                <span className="text-[11px] text-red-400 normal-case">{errors.email}</span>
              )}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="jane@company.com"
              aria-invalid={Boolean(touched.email && errors.email)}
              className={`w-full bg-[#0b0f19] border px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none transition-colors ${
                touched.email && errors.email
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-white/10 focus:border-accentCyan/60'
              }`}
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="text-slate-400 uppercase tracking-wider flex items-center justify-between"
            >
              <span>Message *</span>
              <span className="text-[10px] text-slate-500">
                {formData.message.length}/2000
              </span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Briefly describe your project, role, or inquiry..."
              aria-invalid={Boolean(touched.message && errors.message)}
              className={`w-full bg-[#0b0f19] border px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none transition-colors resize-none ${
                touched.message && errors.message
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-white/10 focus:border-accentCyan/60'
              }`}
            />
            {touched.message && errors.message && (
              <p className="text-[11px] text-red-400">{errors.message}</p>
            )}
          </div>

          {status === 'success' && (
            <div
              role="status"
              className="p-3.5 bg-accentGreen/10 border border-accentGreen/30 text-accentGreen text-xs"
            >
              ✓ {statusMessage}
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs"
            >
              ! {statusMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 border border-accentCyan bg-accentCyan/10 text-accentCyan py-3.5 font-bold tracking-widest hover:bg-accentCyan/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors uppercase cursor-pointer"
          >
            {status === 'submitting' ? 'Transmitting...' : 'Transmit Message →'}
          </button>
        </form>
      </div>
    </div>
  );
}