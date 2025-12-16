import { useState } from 'react';
import { Mail, Instagram, Send } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    return (
        <div>
            {/* Hero */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container text-center">
                    <h1 className="hero-title">Get in Touch</h1>
                    <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        Have a question about a recipe? Want to collaborate? I'd love to hear from you!
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)' }}>
                        {/* Form */}
                        <div className="card" style={{ padding: 'var(--space-3xl)' }}>
                            <h2 style={{ marginBottom: 'var(--space-xl)' }}>Send Me a Message</h2>

                            {submitted ? (
                                <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: 'var(--gradient-primary)',
                                        borderRadius: 'var(--radius-full)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto var(--space-xl)',
                                        color: 'white'
                                    }}>
                                        <Send size={32} />
                                    </div>
                                    <h3>Message Sent!</h3>
                                    <p className="card-text">Thank you for reaching out. I'll get back to you soon!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>Your Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-md)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '2px solid #E0E0E0',
                                                fontFamily: 'inherit',
                                                fontSize: '1rem'
                                            }}
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>Your Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-md)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '2px solid #E0E0E0',
                                                fontFamily: 'inherit',
                                                fontSize: '1rem'
                                            }}
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>Your Message *</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="6"
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-md)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '2px solid #E0E0E0',
                                                fontFamily: 'inherit',
                                                fontSize: '1rem',
                                                resize: 'vertical'
                                            }}
                                            placeholder="Your message here..."
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                                        <Send size={20} />
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h3 style={{ marginBottom: 'var(--space-xl)' }}>Other Ways to Connect</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                                <a
                                    href={`mailto:${siteConfig.contact.email}`}
                                    className="card"
                                    style={{
                                        padding: 'var(--space-xl)',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-lg)'
                                    }}
                                >
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        background: 'var(--gradient-primary)',
                                        borderRadius: 'var(--radius-full)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        flexShrink: 0
                                    }}>
                                        <Mail size={28} />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: 'var(--space-xs)' }}>Email</h4>
                                        <p className="card-text">{siteConfig.contact.email}</p>
                                    </div>
                                </a>

                                <a
                                    href={siteConfig.contact.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="card"
                                    style={{
                                        padding: 'var(--space-xl)',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-lg)'
                                    }}
                                >
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        background: 'var(--gradient-secondary)',
                                        borderRadius: 'var(--radius-full)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        flexShrink: 0
                                    }}>
                                        <Instagram size={28} />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: 'var(--space-xs)' }}>Instagram</h4>
                                        <p className="card-text">{siteConfig.contact.instagram}</p>
                                    </div>
                                </a>
                            </div>

                            <div style={{
                                marginTop: 'var(--space-3xl)',
                                padding: 'var(--space-xl)',
                                background: 'var(--color-background)',
                                borderRadius: 'var(--radius-lg)',
                                borderLeft: '4px solid var(--color-accent)'
                            }}>
                                <h4 style={{ marginBottom: 'var(--space-md)' }}>📧 Response Time</h4>
                                <p className="card-text">
                                    I try to respond to all messages within 24-48 hours. For faster responses, feel free to DM me on Instagram!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
