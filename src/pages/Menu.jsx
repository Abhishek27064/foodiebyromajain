import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import menuData from '../data/menuData.json';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const { addToCart, cartItems } = useCart();
    const [addedItems, setAddedItems] = useState({});

    const filteredItems = activeCategory === 'all'
        ? menuData.menuItems
        : menuData.menuItems.filter(item => item.category === activeCategory);

    const handleAddToCart = (item) => {
        addToCart(item);
        setAddedItems(prev => ({ ...prev, [item.id]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [item.id]: false }));
        }, 1500);
    };

    return (
        <div>
            {/* Hero */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container text-center">
                    <h1 className="hero-title">Our Menu</h1>
                    <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        Fresh, delicious meals prepared with love. Order now for delivery or pickup!
                    </p>
                    <div style={{ marginTop: 'var(--space-xl)', display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', flexWrap: 'wrap', fontSize: '0.9375rem' }}>
                        <span>🚚 Delivery: {menuData.restaurant.deliveryTime}</span>
                        <span>💰 Min Order: ₹{menuData.restaurant.minimumOrder}</span>
                        <span>✨ Free Delivery above ₹{menuData.restaurant.freeDeliveryAbove}</span>
                    </div>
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
                        marginBottom: 'var(--space-3xl)'
                    }}>
                        {menuData.categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className="btn"
                                style={{
                                    background: activeCategory === category.id ? 'var(--gradient-primary)' : 'white',
                                    color: activeCategory === category.id ? 'white' : 'var(--color-text)',
                                    border: activeCategory === category.id ? 'none' : `2px solid ${category.color}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-sm)'
                                }}
                            >
                                <span style={{ fontSize: '1.25rem' }}>{category.icon}</span>
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Menu Items Grid */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="grid grid-3">
                        {filteredItems.map((item) => (
                            <div key={item.id} className="card">
                                <Link to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <div className="card-image">
                                        <img src={item.image} alt={item.name} />
                                        {item.isPopular && (
                                            <div style={{
                                                position: 'absolute',
                                                top: 'var(--space-md)',
                                                left: 'var(--space-md)',
                                                background: '#FF6B6B',
                                                color: 'white',
                                                padding: 'var(--space-xs) var(--space-md)',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: '0.75rem',
                                                fontWeight: '600',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-xs)'
                                            }}>
                                                🔥 POPULAR
                                            </div>
                                        )}
                                        <div style={{
                                            position: 'absolute',
                                            top: 'var(--space-md)',
                                            right: 'var(--space-md)',
                                            background: item.isVeg ? '#4CAF50' : '#E53935',
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '4px',
                                            border: '2px solid white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <div style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: 'white'
                                            }} />
                                        </div>
                                    </div>

                                    <div className="card-content">
                                        <h3 className="card-title">{item.name}</h3>
                                        <p className="card-text">{item.description}</p>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFB800' }}>
                                                <Star size={16} fill="#FFB800" />
                                                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--color-text)' }}>
                                                    {item.rating}
                                                </span>
                                            </div>
                                            <span style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>|</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                                                {item.prepTime}
                                            </span>
                                            <span style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>|</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                                                {item.servings}
                                            </span>
                                        </div>
                                    </div>
                                </Link>

                                <div style={{
                                    background: 'var(--gradient-primary)',
                                    padding: 'var(--space-lg)',
                                    borderBottomLeftRadius: 'var(--radius-xl)',
                                    borderBottomRightRadius: 'var(--radius-xl)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: 'white', opacity: 0.9, marginBottom: '4px' }}>
                                            Price
                                        </p>
                                        <p style={{ fontSize: '2rem', fontWeight: '800', color: 'white', margin: 0 }}>
                                            ₹{item.price}
                                        </p>
                                    </div>
                                    <button
                                        onClick={(e) => { e.preventDefault(); handleAddToCart(item); }}
                                        className="btn"
                                        style={{
                                            background: addedItems[item.id] ? '#4CAF50' : 'white',
                                            color: addedItems[item.id] ? 'white' : 'var(--color-accent)',
                                            padding: 'var(--space-sm) var(--space-lg)',
                                            transition: 'all 0.3s',
                                            fontWeight: '600'
                                        }}
                                    >
                                        {addedItems[item.id] ? (
                                            <>
                                                <Check size={18} />
                                                Added!
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={18} />
                                                Add to Cart
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Menu;
