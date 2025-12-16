import { useState } from 'react';
import { Heart, Instagram } from 'lucide-react';
import instagramData from '../data/instagramData.json';
import siteConfig from '../data/siteConfig.json';

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredPosts = activeCategory === 'all'
        ? instagramData.posts
        : instagramData.posts.filter(post => post.category === activeCategory);

    return (
        <div>
            {/* Hero */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container text-center">
                    <h1 className="hero-title">Food Gallery</h1>
                    <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        A visual feast of my culinary creations. Follow me on Instagram for daily food inspiration!
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="section" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: '0' }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        gap: 'var(--space-md)',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        marginBottom: 'var(--space-2xl)'
                    }}>
                        {instagramData.categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className="btn"
                                style={{
                                    background: activeCategory === category ? 'var(--gradient-primary)' : 'white',
                                    color: activeCategory === category ? 'white' : 'var(--color-text)',
                                    border: activeCategory === category ? 'none' : '2px solid var(--color-primary)',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="section" style={{ paddingTop: 'var(--space-xl)' }}>
                <div className="container">
                    <div className="grid grid-3">
                        {filteredPosts.map((post) => (
                            <div key={post.id} className="card">
                                <div className="card-image">
                                    <img src={post.image} alt={post.caption} />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                                        padding: 'var(--space-lg)',
                                        color: 'white',
                                        opacity: 0,
                                        transition: 'opacity var(--transition-base)'
                                    }}
                                        className="gallery-overlay">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                                            <Heart size={16} fill="white" />
                                            <span style={{ fontSize: '0.875rem' }}>{post.likes}</span>
                                        </div>
                                        <p style={{ fontSize: '0.875rem' }}>{post.caption.substring(0, 80)}...</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram CTA */}
            <section className="section" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="container text-center">
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'white',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto var(--space-lg)',
                        boxShadow: 'var(--shadow-xl)'
                    }}>
                        <Instagram size={40} color="var(--color-accent)" />
                    </div>
                    <h2 style={{ color: 'white', marginBottom: 'var(--space-lg)' }}>
                        Follow Me on Instagram!
                    </h2>
                    <p style={{ color: 'white', fontSize: '1.125rem', opacity: 0.95, marginBottom: 'var(--space-2xl)', maxWidth: '600px', margin: '0 auto var(--space-2xl)' }}>
                        Join me for behind-the-scenes, cooking tips, and daily food inspiration
                    </p>
                    <a
                        href={siteConfig.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{ background: 'white', color: 'var(--color-accent)' }}
                    >
                        <Instagram size={20} />
                        {siteConfig.contact.instagram}
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
