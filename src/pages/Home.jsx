import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Heart } from 'lucide-react';
import homeData from '../data/homePageData.json';
import menuData from '../data/menuData.json';
import instagramData from '../data/instagramData.json';

const Home = () => {
    const featuredItems = menuData.menuItems.filter(item => item.isPopular).slice(0, 3);
    const recentPosts = instagramData.posts.slice(0, 6);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: 'var(--space-3xl)' }}>
                        <div className="hero-content">
                            <h1 className="hero-title">{homeData.hero.title}</h1>
                            <p className="hero-subtitle">{homeData.hero.subtitle}</p>
                            <p className="hero-description">{homeData.hero.description}</p>
                            <div className="hero-buttons">
                                <Link to={homeData.hero.cta.primary.link} className="btn btn-secondary">
                                    {homeData.hero.cta.primary.text}
                                    <ArrowRight size={20} />
                                </Link>
                                <Link to={homeData.hero.cta.secondary.link} className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
                                    {homeData.hero.cta.secondary.text}
                                </Link>
                            </div>
                        </div>
                        <div>
                            <img
                                src={homeData.hero.image}
                                alt="Food"
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
                        <h2 className="gradient-text">{homeData.categories.title}</h2>
                    </div>
                    <div className="grid grid-3">
                        {homeData.categories.items.map((category, index) => (
                            <Link
                                key={index}
                                to={`/menu?category=${category.name.toLowerCase()}`}
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                <div className="card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>
                                        {category.icon}
                                    </div>
                                    <h3 className="card-title">{category.name}</h3>
                                    <p className="card-text">{category.count} Recipes</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Recipes */}
            <section className="section" style={{ background: 'var(--color-white)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3xl)' }}>
                        <div>
                            <h2 className="gradient-text">{homeData.featured.title}</h2>
                            <p className="card-text">{homeData.featured.subtitle}</p>
                        </div>
                        <Link to="/menu" className="btn btn-outline">
                            View All <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid grid-3">
                        {featuredItems.map((item) => (
                            <Link key={item.id} to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="card">
                                    <div className="card-image">
                                        <img src={item.image} alt={item.name} />
                                        <div style={{
                                            position: 'absolute',
                                            top: 'var(--space-md)',
                                            right: 'var(--space-md)',
                                            background: 'white',
                                            borderRadius: 'var(--radius-full)',
                                            padding: 'var(--space-sm)',
                                            boxShadow: 'var(--shadow-md)',
                                            cursor: 'pointer'
                                        }}>
                                            <Heart size={20} />
                                        </div>
                                    </div>
                                    <div className="card-content">
                                        <h3 className="card-title">{item.name}</h3>
                                        <p className="card-text">{item.description}</p>
                                    </div>
                                    <div className="card-footer">
                                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                                            ⏱️ {item.prepTime}
                                        </span>
                                        <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                                            ₹{item.price}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram Feed Preview */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
                        <h2 className="gradient-text">{homeData.instagram.title}</h2>
                        <p className="card-text" style={{ fontSize: '1.125rem' }}>{homeData.instagram.subtitle}</p>
                    </div>

                    <div className="grid grid-3">
                        {recentPosts.map((post) => (
                            <div key={post.id} className="card">
                                <div className="card-image">
                                    <img src={post.image} alt={post.caption} />
                                </div>
                                <div className="card-content">
                                    <p className="card-text" style={{ fontSize: '0.9375rem' }}>
                                        {post.caption.substring(0, 100)}...
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-md)', color: 'var(--color-text-light)', fontSize: '0.875rem' }}>
                                        <Heart size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                        <span>{post.likes}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-xl">
                        <Link to="/gallery" className="btn btn-primary">
                            <Instagram size={20} />
                            {homeData.instagram.buttonText}
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="section" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: 'var(--space-3xl)' }}>
                        <div>
                            <img
                                src={homeData.about.image}
                                alt="About"
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                        <div>
                            <h2 style={{ color: 'white', marginBottom: 'var(--space-lg)' }}>{homeData.about.title}</h2>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', opacity: 0.95, marginBottom: 'var(--space-xl)' }}>
                                {homeData.about.description}
                            </p>
                            <Link to="/about" className="btn btn-secondary">
                                {homeData.about.buttonText}
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
