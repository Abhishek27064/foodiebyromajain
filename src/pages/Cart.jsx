import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import menuData from '../data/menuData.json';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

    const subtotal = getCartTotal();
    const deliveryFee = subtotal >= menuData.restaurant.freeDeliveryAbove ? 0 : menuData.restaurant.deliveryFee;
    const total = subtotal + deliveryFee;

    if (cartItems.length === 0) {
        return (
            <div className="section">
                <div className="container text-center" style={{ padding: 'var(--space-4xl) 0' }}>
                    <div style={{
                        width: '120px',
                        height: '120px',
                        background: 'var(--color-background)',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto var(--space-2xl)',
                        color: 'var(--color-text-light)'
                    }}>
                        <ShoppingBag size={48} />
                    </div>
                    <h2 style={{ marginBottom: 'var(--space-lg)' }}>Your Cart is Empty</h2>
                    <p className="card-text" style={{ marginBottom: 'var(--space-2xl)' }}>
                        Looks like you haven't added anything to your cart yet
                    </p>
                    <Link to="/menu" className="btn btn-primary">
                        <ArrowRight size={20} />
                        Browse Menu
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Hero */}
            <section className="hero" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-2xl)' }}>
                <div className="container">
                    <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Shopping Cart</h1>
                    <p className="hero-description">{getCartCount()} items in your cart</p>
                </div>
            </section>

            {/* Cart Content */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'start' }}>
                        {/* Cart Items */}
                        <div>
                            <h3 style={{ marginBottom: 'var(--space-xl)' }}>Items</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                                {cartItems.map((item) => (
                                    <div key={item.id} className="card" style={{ padding: 'var(--space-lg)' }}>
                                        <div style={{ display: 'flex', gap: 'var(--space-lg)' }}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={{
                                                    width: '100px',
                                                    height: '100px',
                                                    borderRadius: 'var(--radius-md)',
                                                    objectFit: 'cover'
                                                }}
                                            />
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                                    <h4>{item.name}</h4>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            color: '#E53935',
                                                            cursor: 'pointer',
                                                            padding: 'var(--space-xs)'
                                                        }}
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>
                                                </div>
                                                <p className="card-text" style={{ fontSize: '0.875rem', marginBottom: 'var(--space-md)' }}>
                                                    {item.description}
                                                </p>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', background: 'var(--color-background)', borderRadius: 'var(--radius-md)', padding: 'var(--space-xs)' }}>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            style={{
                                                                background: 'white',
                                                                border: 'none',
                                                                width: '32px',
                                                                height: '32px',
                                                                borderRadius: 'var(--radius-md)',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                color: 'var(--color-accent)'
                                                            }}
                                                        >
                                                            <Minus size={16} />
                                                        </button>
                                                        <span style={{ fontWeight: '600', minWidth: '30px', textAlign: 'center' }}>
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            style={{
                                                                background: 'white',
                                                                border: 'none',
                                                                width: '32px',
                                                                height: '32px',
                                                                borderRadius: 'var(--radius-md)',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                color: 'var(--color-accent)'
                                                            }}
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                                                        ₹{item.price * item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="card" style={{ padding: 'var(--space-2xl)', position: 'sticky', top: 'var(--space-2xl)' }}>
                            <h3 style={{ marginBottom: 'var(--space-xl)' }}>Order Summary</h3>

                            <div style={{ borderBottom: '1px solid #E0E0E0', paddingBottom: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                                    <span className="card-text">Subtotal</span>
                                    <span style={{ fontWeight: '600' }}>₹{subtotal}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                                    <span className="card-text">Delivery Fee</span>
                                    <span style={{ fontWeight: '600', color: deliveryFee === 0 ? '#4CAF50' : 'var(--color-text)' }}>
                                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                                    </span>
                                </div>
                                {subtotal < menuData.restaurant.freeDeliveryAbove && (
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', marginTop: 'var(--space-md)' }}>
                                        Add ₹{menuData.restaurant.freeDeliveryAbove - subtotal} more for free delivery
                                    </p>
                                )}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2xl)' }}>
                                <span style={{ fontSize: '1.125rem', fontWeight: '700' }}>Total</span>
                                <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>₹{total}</span>
                            </div>

                            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                Proceed to Checkout
                                <ArrowRight size={20} />
                            </Link>

                            <Link to="/menu" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-md)' }}>
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Cart;
