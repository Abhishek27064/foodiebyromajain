import { Link } from 'react-router-dom';
import { Instagram, Mail, ArrowRight } from 'lucide-react';
import aboutData from '../data/aboutPageData.json';
import siteConfig from '../data/siteConfig.json';

const About = () => {
    return (
        <div>
            {/* Hero */}
            <section className="hero">
                <div className="container text-center">
                    <h1 className="hero-title">{aboutData.hero.title}</h1>
                    <p className="hero-subtitle">{aboutData.hero.subtitle}</p>
                </div>
            </section>

            {/* Story */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'center' }}>
                        <div>
                            <img
                                src={aboutData.hero.image}
                                alt="About"
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                        <div>
                            <h2 className="gradient-text" style={{ marginBottom: 'var(--space-xl)' }}>{aboutData.story.title}</h2>
                            {aboutData.story.paragraphs.map((para, index) => (
                                <p key={index} style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: 'var(--space-lg)', color: 'var(--color-text-light)' }}>
                                    {para}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission/Values */}
            <section className="section" style={{ background: 'var(--color-white)' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
                        <h2 className="gradient-text">{aboutData.mission.title}</h2>
                    </div>
                    <div className="grid grid-3">
                        {aboutData.mission.values.map((value, index) => (
                            <div key={index} className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
                                <div style={{ fontSize: '3rem', marginBottom: 'var(--space-lg)' }}>{value.icon}</div>
                                <h3 className="card-title">{value.title}</h3>
                                <p className="card-text">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
                        <h2 style={{ color: 'white' }}>{aboutData.stats.title}</h2>
                    </div>
                    <div className="grid grid-4">
                        {aboutData.stats.items.map((stat, index) => (
                            <div key={index} style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '3rem', fontWeight: '800', marginBottom: 'var(--space-sm)' }}>{stat.number}</p>
                                <p style={{ opacity: 0.9, fontSize: '1.125rem' }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Connect */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ maxWidth: '700px', margin: '0 auto' }}>
                        <h2 className="gradient-text" style={{ marginBottom: 'var(--space-lg)' }}>{aboutData.connect.title}</h2>
                        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: 'var(--space-2xl)' }}>
                            {aboutData.connect.description}
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href={siteConfig.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                <Instagram size={20} />
                                {siteConfig.contact.instagram}
                            </a>
                            <a href={`mailto:${siteConfig.contact.email}`} className="btn btn-outline">
                                <Mail size={20} />
                                Email Me
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--gradient-secondary)', color: 'white' }}>
                <div className="container text-center">
                    <h2 style={{ color: 'white', marginBottom: 'var(--space-lg)' }}>{aboutData.cta.title}</h2>
                    <p style={{ fontSize: '1.125rem', opacity: 0.95, marginBottom: 'var(--space-2xl)' }}>
                        {aboutData.cta.description}
                    </p>
                    <Link to="/menu" className="btn" style={{ background: 'white', color: 'var(--color-accent)' }}>
                        {aboutData.cta.buttonText}
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
