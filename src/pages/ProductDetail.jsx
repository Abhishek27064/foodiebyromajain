import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Check, Clock, Users, Leaf } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import menuData from '../data/menuData.json';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const product = menuData.menuItems.find(item => item.id === parseInt(id));

    if (!product) {
        return (
            <div className="container" style={{ padding: 'var(--space-4xl) 0', textAlign: 'center' }}>
                <h2>Product not found</h2>
                <Link to="/menu" className="btn btn-primary mt-xl">
                    Back to Menu
                </Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const relatedItems = menuData.menuItems
        .filter(item => item.category === product.category && item.id !== product.id)
        .slice(0, 3);

    return (
        <div>
            {/* Back Button */}
            <section style={{ padding: 'var(--space-xl) 0', background: 'var(--color-background)' }}>
                <div className="container">
                    <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ display: 'inline-flex' }}>
                        <ArrowLeft size={18} />
                        Back
                    </button>
                </div>
            </section>

            {/* Product Detail */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'start' }}>
                        {/* Image */}
                        <div>
                            <div style={{ position: 'relative' }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                                />
                                {product.isPopular && (
                                    <div style={{
                                        position: 'absolute',
                                        top: 'var(--space-lg)',
                                        left: 'var(--space-lg)',
                                        background: '#FF6B6B',
                                        color: 'white',
                                        padding: 'var(--space-sm) var(--space-lg)',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.875rem',
                                        fontWeight: '700',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-xs)'
                                    }}>
                                        🔥 POPULAR
                                    </div>
                                )}
                                <div style={{
                                    position: 'absolute',
                                    top: 'var(--space-lg)',
                                    right: 'var(--space-lg)',
                                    background: product.isVeg ? '#4CAF50' : '#E53935',
                                    color: 'white',
                                    padding: 'var(--space-sm) var(--space-md)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-xs)'
                                }}>
                                    {product.isVeg ? <Leaf size={16} /> : '🍗'}
                                    {product.isVeg ? 'VEG' : 'NON-VEG'}
                                </div>
                            </div>
                        </div>

                        {/* Info */}
                        <div>
                            <div style={{
                                display: 'inline-block',
                                background: menuData.categories.find(c => c.id === product.category)?.color || 'var(--color-accent)',
                                color: 'white',
                                padding: 'var(--space-xs) var(--space-lg)',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                marginBottom: 'var(--space-lg)'
                            }}>
                                {menuData.categories.find(c => c.id === product.category)?.icon} {product.category}
                            </div>

                            <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-lg)' }}>{product.name}</h1>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                    <Star size={24} fill="#FFB800" color="#FFB800" />
                                    <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>{product.rating}</span>
                                </div>
                                <span style={{ color: 'var(--color-text-light)' }}>|</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', color: 'var(--color-text-light)' }}>
                                    <Clock size={20} />
                                    <span>{product.prepTime}</span>
                                </div>
                                <span style={{ color: 'var(--color-text-light)' }}>|</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', color: 'var(--color-text-light)' }}>
                                    <Users size={20} />
                                    <span>{product.servings}</span>
                                </div>
                            </div>

                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: 'var(--space-2xl)' }}>
                                {product.description}
                            </p>

                            <div style={{
                                padding: 'var(--space-2xl)',
                                background: 'var(--gradient-primary)',
                                borderRadius: 'var(--radius-xl)',
                                marginBottom: 'var(--space-2xl)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ color: 'white', opacity: 0.9, marginBottom: 'var(--space-xs)' }}>Price</p>
                                        <p style={{ fontSize: '3rem', fontWeight: '800', color: 'white' }}>₹{product.price}</p>
                                    </div>
                                    <button
                                        onClick={handleAddToCart}
                                        className="btn btn-add-to-cart-detail"
                                        style={{
                                            background: added ? '#4CAF50' : 'white',
                                            color: added ? 'white' : 'var(--color-accent)',
                                            padding: 'var(--space-lg) var(--space-2xl)',
                                            fontSize: '1.125rem',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        {added ? (
                                            <>
                                                <Check size={24} />
                                                Added to Cart!
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={24} />
                                                Add to Cart
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div style={{
                                padding: 'var(--space-xl)',
                                background: 'var(--color-background)',
                                borderRadius: 'var(--radius-lg)',
                                borderLeft: '4px solid var(--color-accent)'
                            }}>
                                <h4 style={{ marginBottom: 'var(--space-md)' }}>📦 Delivery Info</h4>
                                <p className="card-text">
                                    Delivery in {menuData.restaurant.deliveryTime}. Free delivery on orders above ₹{menuData.restaurant.freeDeliveryAbove}.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedItems.length > 0 && (
                <section className="section" style={{ background: 'var(--color-white)' }}>
                    <div className="container">
                        <h2 className="gradient-text" style={{ marginBottom: 'var(--space-2xl)' }}>You May Also Like</h2>
                        <div className="grid grid-3">
                            {relatedItems.map(item => (
                                <Link key={item.id} to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <div className="card">
                                        <div className="card-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="card-content">
                                            <h3 className="card-title">{item.name}</h3>
                                            <p className="card-text">{item.description}</p>
                                        </div>
                                        <div className="card-footer">
                                            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                                                ₹{item.price}
                                            </p>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Star size={16} fill="#FFB800" color="#FFB800" />
                                                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{item.rating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetail;
