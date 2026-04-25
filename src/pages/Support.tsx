import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Send, CheckCircle2, MessageSquare, LifeBuoy, AlertCircle, Library } from 'lucide-react';
import { motion } from 'motion/react';

export default function Support() {
  const [formKey, setFormKey] = useState(0);

  return (
    <div key={formKey} className="w-full">
      <SupportForm onReset={() => setFormKey(prev => prev + 1)} />
    </div>
  );
}

function SupportForm({ onReset }: { onReset: () => void }) {
  const [state, handleSubmit] = useForm("xnjllayv");

  if (state.succeeded) {
    return (
      <div className="flex h-[calc(100vh-120px)] items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[2rem] shadow-2xl text-center border-t-8 border-terracotta"
        >
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-50 text-green-600 mb-8">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-serif font-black text-sidebar mb-4 italic">Message Received!</h2>
          <p className="text-sidebar/60 font-medium mb-8">
            Asante sana! Your support request has been sent to the Akili Library administrators via Formspree. We'll get back to you shortly.
          </p>
          <button 
            onClick={onReset}
            className="w-full bg-sidebar text-cream font-black py-4 rounded-2xl uppercase tracking-[0.2em] text-xs hover:bg-terracotta transition-all shadow-xl shadow-sidebar/20"
          >
            Send Another Message
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-12 w-12 bg-terracotta rounded-2xl flex items-center justify-center text-cream shadow-lg rotate-3">
            <LifeBuoy className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-serif font-black text-sidebar tracking-tight italic">Support & Feedback</h1>
            <p className="text-sidebar/60 font-bold uppercase tracking-widest text-[10px]">Utumishi kwa Wote — Service to All</p>
          </div>
        </div>
        <p className="text-sidebar/70 text-lg max-w-2xl font-medium">
          Having issues with the library system? Or do you have suggestions to improve our services in Mombasa? 
          Send us a message .
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-sidebar/5 relative overflow-hidden"
          >
            {/* Design Accents */}
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <MessageSquare className="h-48 w-48 text-sidebar rotate-12" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="full-name" className="text-[10px] font-black uppercase tracking-[0.2em] text-sidebar/40 ml-1">
                    Your Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text" 
                    name="name"
                    required
                    placeholder="e.g. Amina Hassan"
                    className="w-full bg-cream/50 border-2 border-sidebar/5 rounded-2xl px-6 py-4 outline-none focus:border-terracotta focus:bg-white transition-all font-bold text-sidebar placeholder:text-sidebar/20 shadow-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-sidebar/40 ml-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email" 
                    name="email"
                    required
                    placeholder="amina@example.com"
                    className="w-full bg-cream/50 border-2 border-sidebar/5 rounded-2xl px-6 py-4 outline-none focus:border-terracotta focus:bg-white transition-all font-bold text-sidebar placeholder:text-sidebar/20 shadow-sm"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs font-bold mt-1" />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="subject" className="text-[10px] font-black uppercase tracking-[0.2em] text-sidebar/40 ml-1">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full bg-cream/50 border-2 border-sidebar/5 rounded-2xl px-6 py-4 outline-none focus:border-terracotta focus:bg-white transition-all font-bold text-sidebar appearance-none shadow-sm cursor-pointer"
                >
                  <option value="">Select a topic...</option>
                  <option value="Bug Report">System Bug Report</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Member Issue">Member Registration Issue</option>
                  <option value="Book Cataloging">Book Cataloging Issue</option>
                  <option value="Other">Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.2em] text-sidebar/40 ml-1">
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us more about your issue or suggestion..."
                  className="w-full bg-cream/50 border-2 border-sidebar/5 rounded-2xl px-6 py-4 outline-none focus:border-terracotta focus:bg-white transition-all font-bold text-sidebar placeholder:text-sidebar/20 shadow-sm resize-none"
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-xs font-bold mt-1" />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full bg-sidebar text-cream font-black py-5 rounded-2xl flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-sm hover:bg-terracotta transition-all shadow-2xl shadow-sidebar/20 disabled:opacity-50 group active:scale-95"
              >
                {state.submitting ? (
                  <div className="h-5 w-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <div className="space-y-8">
          <div className="bg-sidebar p-8 rounded-[2.5rem] text-cream relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-4">
              <AlertCircle className="h-12 w-12 text-white/10" />
            </div>
            <h3 className="text-xl font-serif font-black italic mb-4">Quick Tip</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-medium">
              If you are reporting a bug, please include the steps you took before the error occurred. This helps our technical team in Mombasa fix it faster
            </p>
            <div className="h-px w-full bg-white/10 mb-6"></div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-terracotta"></div>
                <span className="text-xs font-bold tracking-wider uppercase opacity-80">Response in 24h</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-sidebar/10 flex flex-col items-center justify-center text-center">
            <div className="h-16 w-16 bg-cream rounded-full flex items-center justify-center text-sidebar mb-4">
               <Library className="h-8 w-8" />
            </div>
            <h4 className="font-serif font-bold italic text-sidebar">Akili Admin</h4>
            <p className="text-[10px] uppercase font-black tracking-widest text-sidebar/40">Mombasa, Coast Province</p>
          </div>
        </div>
      </div>
    </div>
  );
}
