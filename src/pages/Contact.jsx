import React, { useState } from 'react';
import Button from '../components/common/Button';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import RevealOnScroll from '../components/common/RevealOnScroll';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', message: 'Sending request...' });

        try {
            // 1. Prepare Data for Web3Forms (Email)
            const web3FormData = new FormData(e.target);
            web3FormData.append("access_key", "017c90ee-0925-4e04-ae80-dde5dadefca5");

            // 2. call Web3Forms API
            const emailPromise = fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: web3FormData
            });

            // 3. Call Backend API (MongoDB Storage)
            const dbPromise = fetch('http://localhost:5000/api/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            // Wait for both (or at least email)
            const [emailResponse, dbResponse] = await Promise.all([emailPromise, dbPromise]);
            const emailData = await emailResponse.json();

            if (emailResponse.ok) {
                setStatus({ type: 'success', message: 'Thank you! Your appointment request has been sent.' });
                setFormData({ name: '', email: '', phone: '', service: '', message: '' });
                alert("Success! Your message has been sent.");
            } else {
                setStatus({ type: 'error', message: emailData.message || 'Error sending email.' });
                alert("Error: " + emailData.message);
            }

        } catch (error) {
            console.error('Error:', error);
            setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="pt-20 pb-20">
            {/* Header */}
            <div className="bg-[var(--bg-charcoal)] py-20 text-center mb-16">
                <RevealOnScroll>
                    <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] mb-4 text-gradient">Contact Us</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto px-4">
                        Have a question or want to book an appointment? Reach out to us and we'll be happy to assist you.
                    </p>
                </RevealOnScroll>
            </div>

            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <RevealOnScroll delay={0.2}>
                    <div className="bg-[var(--bg-charcoal)] p-8 rounded-2xl border border-gray-800">
                        <h2 className="text-2xl font-bold mb-6 font-[var(--font-heading)]">Book an Appointment</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-400 mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg p-3 text-white focus:border-[var(--color-gold)] outline-none transition-colors"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-400 mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg p-3 text-white focus:border-[var(--color-gold)] outline-none transition-colors"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg p-3 text-white focus:border-[var(--color-gold)] outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-2">Service Interest</label>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg p-3 text-white focus:border-[var(--color-gold)] outline-none transition-colors"
                                >
                                    <option value="">Select a Service</option>
                                    <option value="Hair">Hair Styling</option>
                                    <option value="Makeup">Bridal Makeup</option>
                                    <option value="Spa">Spa & Massage</option>
                                    <option value="Skin">Skin Treatment</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg p-3 text-white focus:border-[var(--color-gold)] outline-none transition-colors"
                                ></textarea>
                            </div>
                            <Button variant="primary" className="w-full">Send Request</Button>
                        </form>
                    </div>
                </RevealOnScroll>

                {/* Info & Map */}
                <RevealOnScroll delay={0.4}>
                    <div className="space-y-12">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6 font-[var(--font-heading)]">Get in Touch</h2>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-4">
                                    <div className="text-[var(--color-gold)] text-xl mt-1"><FaMapMarkerAlt /></div>
                                    <div>
                                        <h3 className="font-bold text-white">Location</h3>
                                        <p className="text-gray-400">123 Luxury Lane, Fashion District, Cityville</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-[var(--color-gold)] text-xl mt-1"><FaPhone /></div>
                                    <div>
                                        <h3 className="font-bold text-white">Phone</h3>
                                        <p className="text-gray-400">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-[var(--color-gold)] text-xl mt-1"><FaEnvelope /></div>
                                    <div>
                                        <h3 className="font-bold text-white">Email</h3>
                                        <p className="text-gray-400">info@nexussalon.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-[var(--color-gold)] text-xl mt-1"><FaWhatsapp /></div>
                                    <div>
                                        <h3 className="font-bold text-white">WhatsApp</h3>
                                        <p className="text-gray-400">+1 (555) 987-6543</p>
                                        <a href="https://wa.me/15559876543" target="_blank" rel="noreferrer" className="text-[var(--color-gold)] hover:underline text-sm">Chat with us</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Embed */}
                        <div className="h-80 w-full rounded-2xl overflow-hidden border border-gray-800 relative">
                            {/* Placeholder Map */}
                            <iframe
                                title="Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.46!2d78.4!3d17.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzAwLjAiTiA3OMKwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1612423456789!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
        </div>
    );
};

export default Contact;
