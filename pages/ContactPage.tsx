
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';
import { CheckIcon } from '../components/icons/CheckIcon';
import { PaperAirplaneIcon } from '../components/icons/PaperAirplaneIcon';

const ContactPage: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
    const [aiResponse, setAiResponse] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setError('');
        
        const prompt = `
            You are a helpful customer service AI for BolaVision, a football media platform. A user has submitted a contact form.
            Your task is to:
            1. Analyze the user's message to understand its intent (e.g., support, partnership, feedback, etc.).
            2. Generate a polite and professional confirmation message.
            3. Acknowledge receipt of their message.
            4. Based on the likely intent, give them an estimated response time (e.g., "within 24-48 hours for support queries," "our partnerships team will review your proposal," etc.).
            5. Thank them for contacting BolaVision.

            The user's message is:
            Subject: ${formData.subject}
            Message: ${formData.message}
            
            Generate only the confirmation message to show back to the user. Do not include any headers or introductory text like "Here is the confirmation message:".
        `;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setAiResponse(response.text);
            setStatus('success');
        } catch (err) {
            console.error(err);
            setError('We are sorry, but there was an issue sending your message. Please try again later or contact us directly at info@bolavision.com.');
            setStatus('error');
        }
    };

    const handleReset = () => {
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
        setStatus('idle');
        setAiResponse('');
        setError('');
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto bg-bolavision-grey p-8 rounded-lg shadow-xl">
                <h1 className="text-4xl font-black tracking-tight mb-4">Contact Us</h1>
                
                {status === 'success' ? (
                    <div className="text-center">
                        <div className="w-16 h-16 bg-bolavision-green rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckIcon className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-bolavision-gold mb-2">Message Sent!</h2>
                        <p className="text-gray-300 mb-6">Thank you for getting in touch. Here is your confirmation:</p>
                        <blockquote className="bg-black/50 border-l-4 border-bolavision-gold text-left p-4 rounded-r-lg italic text-gray-300">
                             {aiResponse.split('\n').map((paragraph, index) => (
                                paragraph.trim() && <p key={index} className="mb-2">{paragraph.trim()}</p>
                            ))}
                        </blockquote>
                        <button onClick={handleReset} className="mt-8 bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                            Send Another Message
                        </button>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Have questions, feedback, or partnership inquiries? We'd love to hear from you. Fill out the form below, and we'll get back to you as soon as possible.
                        </p>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
                                    <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className={inputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Your Email</label>
                                    <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className={inputClasses} />
                                </div>
                            </div>
                             <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                                <select name="subject" id="subject" required value={formData.subject} onChange={handleChange} className={selectClasses}>
                                    <option>General Inquiry</option>
                                    <option>Technical Support</option>
                                    <option>Partnership Proposal</option>
                                    <option>Feedback & Suggestions</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                                <textarea name="message" id="message" rows={5} required value={formData.message} onChange={handleChange} className={inputClasses} placeholder="Tell us how we can help..."></textarea>
                            </div>
                            
                            {error && <p className="text-red-400 text-sm">{error}</p>}

                            <div className="pt-2">
                                <button type="submit" disabled={status === 'loading'} className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                                    {status === 'loading' ? (
                                        <>
                                            <SpinnerIcon className="w-6 h-6" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                         <>
                                            <PaperAirplaneIcon className="w-6 h-6" />
                                            <span>Send Message</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ContactPage;
