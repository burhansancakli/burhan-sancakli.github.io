import React, { useState } from 'react';
import { Send, CheckCircle, Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const ContactPage = () => {
    const { t } = useLang();
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        fetch('https://formsubmit.co/burhan.sancakli@gmail.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                name: form.from_name.value,
                email: form.from_email.value,
                message: form.message.value,
            }),
        })
            .then((res) => {
                if (res.ok) {
                    setIsSuccess(true);
                    form.reset();
                    setTimeout(() => setIsSuccess(false), 4000);
                }
            })
            .catch((err) => console.error('FormSubmit Error:', err));
    };

    const contactInfo = [
        { icon: Mail, label: 'Email', value: 'burhan.sancakli@gmail.com', href: 'mailto:burhan.sancakli@gmail.com' },
        { icon: Phone, label: 'Phone', value: '+49 15510 988 173', href: 'tel:+491****8173' },
        { icon: MapPin, label: 'Location', value: 'Rostock, Germany', href: '#' },
    ];

    const socialLinks = [
        { icon: Github, label: 'GitHub', href: 'https://github.com/burhansancakli/' },
        { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/burhan-sancakli/' },
        { icon: Mail, label: 'Email', href: 'mailto:burhan.sancakli@gmail.com' },
    ];

    return (
        <div id="contact" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="text-center mb-16" data-animate="fade-up">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            {t.contact.sectionTitle}
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400 px-4">{t.contact.sectionSubtitle}</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    <div data-animate="fade-left">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6 text-white">{t.contact.sendMessage}</h2>
                            {isSuccess ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center" data-animate="scale-in">
                                    <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                                    <h3 className="text-2xl font-bold text-white mb-2">{t.contact.messageSent}</h3>
                                    <p className="text-gray-300">{t.contact.messageSentText}</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <input type="hidden" name="_captcha" value="false" />
                                    <input type="hidden" name="_next" value={window.location.href} />

                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">{t.contact.name}</label>
                                        <input
                                            type="text"
                                            name="from_name"
                                            id="name"
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                                            placeholder={t.contact.namePlaceholder}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">{t.contact.email}</label>
                                        <input
                                            type="email"
                                            name="from_email"
                                            id="email"
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                                            placeholder={t.contact.emailPlaceholder}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">{t.contact.message}</label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            required
                                            rows={5}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all resize-none"
                                            placeholder={t.contact.messagePlaceholder}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 rounded-lg transition-all flex items-center justify-center gap-2 relative overflow-hidden group"
                                    >
                                        <span className="relative z-10">{t.contact.sendBtn}</span>
                                        <Send size={18} className="relative z-10" />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6" data-animate="fade-right">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6 text-white">{t.contact.contactInfo}</h2>
                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <a
                                        key={index}
                                        href={info.href}
                                        className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors group"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                            <info.icon size={20} className="text-blue-400" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400">{info.label}</div>
                                            <div className="text-white font-medium">{info.value}</div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6 text-white">{t.contact.connectWithMe}</h2>
                            <div className="flex gap-4">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-500/50 transition-all"
                                        aria-label={social.label}
                                    >
                                        <social.icon size={20} className="text-gray-300" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h3 className="text-xl font-bold mb-3 text-white">{t.contact.letsBuild}</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                {t.contact.letsBuildText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
