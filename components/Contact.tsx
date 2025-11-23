import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import { MailIcon } from './Icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // Send to our backend (works for both local proxy and Vercel production)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-32 pb-20 selection:bg-primary-500/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-20 animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-dark-muted font-light max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or looking to hire? <br className="hidden md:block" />
            Send me a message and let's start a conversation.
          </p>
        </div>

        <div className="bg-dark-card/30 border border-white/5 rounded-2xl p-8 md:p-12 animate-slide-up relative overflow-hidden backdrop-blur-sm shadow-2xl shadow-black/50" style={{ animationDelay: '0.2s' }}>
           
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-900/10 rounded-full blur-[80px] pointer-events-none"></div>

           {/* Success Overlay */}
           {status === 'success' ? (
             <div className="absolute inset-0 bg-dark-card/95 backdrop-blur-md flex flex-col items-center justify-center z-20 animate-fade-in p-8 text-center">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6 border border-green-500/20 shadow-lg shadow-green-900/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif text-white mb-4">Message Sent</h3>
                <p className="text-dark-muted mb-10 max-w-md font-light leading-relaxed">
                  Thank you, {formData.name}. I have received your email and will get back to you shortly at <span className="text-white">{CONTACT_INFO.email}</span>.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm tracking-widest uppercase rounded-lg"
                >
                  Send Another
                </button>
             </div>
           ) : null}

           {/* Error Overlay */}
           {status === 'error' ? (
             <div className="absolute inset-0 bg-dark-card/95 backdrop-blur-md flex flex-col items-center justify-center z-20 animate-fade-in p-8 text-center">
                <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-6 border border-red-500/20 shadow-lg shadow-red-900/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif text-white mb-4">Something went wrong</h3>
                <p className="text-dark-muted mb-10 max-w-md font-light leading-relaxed">
                  There was an error sending your message. Please try again or email me directly.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setStatus('idle')}
                    className="px-8 py-3 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm tracking-widest uppercase rounded-lg"
                  >
                    Try Again
                  </button>
                  <a 
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="px-8 py-3 bg-white text-black font-medium hover:bg-primary-400 transition-all duration-300 text-sm tracking-widest uppercase rounded-lg"
                  >
                    Email Directly
                  </a>
                </div>
             </div>
           ) : null}

           <form onSubmit={handleSubmit} className={`space-y-10 transition-opacity duration-500 relative z-10 ${status === 'success' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-2 group">
                 <label className="text-xs font-mono text-primary-400 uppercase tracking-wider group-focus-within:text-primary-300 transition-colors">Name</label>
                 <input 
                   type="text"
                   name="name"
                   required
                   value={formData.name}
                   onChange={handleChange}
                   disabled={status === 'submitting'}
                   className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary-500 outline-none transition-all placeholder-white/20 disabled:opacity-50 text-lg font-light"
                   placeholder="Jane Doe"
                 />
               </div>
               <div className="space-y-2 group">
                 <label className="text-xs font-mono text-primary-400 uppercase tracking-wider group-focus-within:text-primary-300 transition-colors">Email</label>
                 <input 
                   type="email"
                   name="email"
                   required
                   value={formData.email}
                   onChange={handleChange}
                   disabled={status === 'submitting'}
                   className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary-500 outline-none transition-all placeholder-white/20 disabled:opacity-50 text-lg font-light"
                   placeholder="jane@example.com"
                 />
               </div>
             </div>
             
             <div className="space-y-2 group">
               <label className="text-xs font-mono text-primary-400 uppercase tracking-wider group-focus-within:text-primary-300 transition-colors">Message</label>
               <textarea 
                 rows={4}
                 name="message"
                 required
                 value={formData.message}
                 onChange={handleChange}
                 disabled={status === 'submitting'}
                 className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary-500 outline-none transition-all placeholder-white/20 resize-none disabled:opacity-50 text-lg font-light leading-relaxed"
                 placeholder="Tell me about your project..."
               ></textarea>
             </div>

             <div className="flex justify-end pt-6">
               <button 
                 type="submit" 
                 disabled={status === 'submitting'}
                 className="relative px-10 py-4 bg-white text-black font-medium hover:bg-primary-500 hover:text-white transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed min-w-[180px] rounded-lg shadow-lg shadow-white/5 hover:shadow-primary-500/20"
               >
                 {status === 'submitting' ? (
                   <div className="flex items-center justify-center gap-3">
                     <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                     <span className="tracking-wide uppercase text-xs">Sending...</span>
                   </div>
                 ) : (
                   <span className="tracking-wide uppercase text-xs">Send Message</span>
                 )}
               </button>
             </div>
           </form>

           <div className="mt-16 pt-10 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left relative z-10">
              <div className="group">
                <div className="text-xs font-mono text-gray-500 uppercase mb-2 tracking-widest group-hover:text-primary-400 transition-colors">Email</div>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-xl text-white hover:text-primary-400 transition-colors font-serif italic">{CONTACT_INFO.email}</a>
              </div>
              <div className="group">
                 <div className="text-xs font-mono text-gray-500 uppercase mb-2 tracking-widest group-hover:text-primary-400 transition-colors">Socials</div>
                 <div className="space-x-6">
                   <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary-400 transition-colors text-lg border-b border-transparent hover:border-primary-400 pb-1">LinkedIn</a>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;