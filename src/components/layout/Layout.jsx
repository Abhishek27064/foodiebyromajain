import { Link } from 'react-router-dom';
import { Menu, X, Instagram, Mail, ChefHat, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import siteConfig from '../../data/siteConfig.json';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getCartCount } = useCart();
    const cartCount = getCartCount();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <ChefHat size={28} />
                    {siteConfig.siteName}
                </Link>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    {siteConfig.navigation.map((item, index) => (
                        <Link
                            key={index}
                            to={item.path}
                            className="navbar-link"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        to="/cart"
                        className="btn btn-primary"
                        style={{ position: 'relative', padding: 'var(--space-sm) var(--space-lg)' }}
                        onClick={() => setIsOpen(false)}
                    >
                        <ShoppingCart size={20} />
                        Cart
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: '#FF6B6B',
                                color: 'white',
                                borderRadius: '50%',
                                width: '24px',
                                height: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.75rem',
                                fontWeight: '700'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="navbar-mobile-toggle"        >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
};

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <h3 className="footer-title">{siteConfig.siteName}</h3>
                        <p style={{ opacity: 0.8, marginBottom: 'var(--space-lg)' }}>
                            {siteConfig.tagline}
                        </p>
                        <p style={{ opacity: 0.7 }}>{siteConfig.description}</p>
                    </div>

                    <div>
                        <h4 className="footer-title">Quick Links</h4>
                        {siteConfig.navigation.map((link, index) => (
                            <Link key={index} to={link.path} className="footer-link">
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div>
                        <h4 className="footer-title">Categories</h4>
                        <Link to="/menu?category=breakfast" className="footer-link">Breakfast</Link>
                        <Link to="/menu?category=lunch" className="footer-link">Lunch</Link>
                        <Link to="/menu?category=dinner" className="footer-link">Dinner</Link>
                        <Link to="/menu?category=desserts" className="footer-link">Desserts</Link>
                    </div>

                    <div>
                        <h4 className="footer-title">Connect</h4>
                        <a
                            href={siteConfig.contact.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            <Instagram size={18} />
                            {siteConfig.contact.instagram}
                        </a>
                        <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="footer-link"
                            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            <Mail size={18} />
                            Email Us
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {currentYear} {siteConfig.footer.copyright}
                </div>
            </div>
        </footer>
    );
};

export { Header, Footer };
