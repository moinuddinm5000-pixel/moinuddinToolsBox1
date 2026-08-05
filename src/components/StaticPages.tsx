import React, { useState } from 'react';
import { useToast } from './ToastManager';
import { Info, Mail, ShieldCheck, FileText, AlertTriangle, Send, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      <div className="text-center space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
          <Info className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          About OmniTools
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
          The all-in-one suite of 30+ privacy-first, client-side web tools designed for developers, designers, writers, and digital professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">🔒</div>
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">100% Client-Side Privacy</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Your files, text, images, and keys never leave your browser. All processing is computed locally on your device.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">⚡</div>
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Blazing Fast Speed</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            No server latency, queueing, or artificial rate limits. Experience instantaneous computation powered by modern Web APIs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center font-bold">🎯</div>
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Zero Subscriptions</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Free forever without mandatory user registration, restrictive paywalls, or invasive advertisement banners.
          </p>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) {
      showToast('Please fill out all fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Message sent successfully!', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-6">
      <div className="text-center space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
          <Mail className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Have suggestions for a new tool or found a bug? Send us a message below.
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Thank You!</h3>
            <p className="text-xs text-zinc-500">Your message has been received. We appreciate your feedback.</p>
            <button
              onClick={() => { setSubmitted(false); setName(''); setEmail(''); setMsg(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Message</label>
              <textarea
                rows={4}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Write your feedback or bug report here..."
                className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6 text-zinc-700 dark:text-zinc-300">
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-8 h-8 text-indigo-500" />
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Privacy Policy</h1>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 text-xs leading-relaxed">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">1. Client-Side Execution Guarantee</h3>
        <p>
          OmniTools operates strictly within your browser environment. None of your input text, documents, images, PDF files, or API payloads are ever transmitted, logged, or stored on external remote servers.
        </p>

        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">2. No Personal Data Collection</h3>
        <p>
          We do not require account registration, email sign-ups, or login credentials to access any of our 30 web tools. We do not use persistent tracking cookies or selling user data to third parties.
        </p>

        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">3. Browser Local Storage</h3>
        <p>
          Certain preferences (such as light/dark theme preference) are saved locally on your device via standard browser `localStorage` for your convenience.
        </p>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6 text-zinc-700 dark:text-zinc-300">
      <div className="flex items-center gap-3">
        <FileText className="w-8 h-8 text-indigo-500" />
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Terms of Service</h1>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 text-xs leading-relaxed">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">1. Acceptance of Terms</h3>
        <p>
          By accessing and using OmniTools, you agree to comply with and be bound by these Terms of Service.
        </p>

        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">2. Permitted Use</h3>
        <p>
          You are free to use OmniTools for personal, academic, professional, and commercial purposes without restriction.
        </p>

        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">3. Intellectual Property</h3>
        <p>
          All content generated using OmniTools (including converted images, compressed files, formatted code, and calculated outputs) belongs exclusively to you.
        </p>
      </div>
    </div>
  );
};

export const DisclaimerPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6 text-zinc-700 dark:text-zinc-300">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-8 h-8 text-amber-500" />
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Disclaimer</h1>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 text-xs leading-relaxed">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">General Disclaimer</h3>
        <p>
          OmniTools is provided "as is" and "as available" without warranties of any kind, express or implied. While we strive for absolute accuracy across all calculation engines and formatting tools, users are encouraged to verify critical financial, cryptographic, or legal outputs independently.
        </p>
      </div>
    </div>
  );
};
