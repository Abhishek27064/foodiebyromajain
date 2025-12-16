import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, MapPin, User, Phone, Mail, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import menuData from '../data/menuData.json';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, getCartTotal, clearCart } = useCart();
    const [orderType, setOrderType] = useState('delivery');
    const [paymentMethod, setPaymentMethod] = useState('online');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        notes: ''
    });

    const subtotal = getCartTotal();
    const deliveryFee = orderType === 'delivery' ? (subtotal >= menuData.restaurant.freeDeliveryAbove ? 0 : menuData.restaurant.deliveryFee) : 0;
    const total = subtotal + deliveryFee;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simulate order placement
        const orderData = {
            items: cartItems,
            customer: formData,
            orderType,
            paymentMethod,
            total,
            orderDate: new Date().toISOString()
        };

        console.log('Order placed:', orderData);

        // Clear cart
        clearCart();

        // Navigate to confirmation
        navigate('/order-success', { state: { orderId: `ORD${Date.now()}` } });
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div>
            {/* Hero */}
            <section className="hero" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-2xl)' }}>
                <div className="container">
                    <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Checkout</h1>
                    <p className="hero-description">Almost there! Complete your order</p>
                </div>
            </section>

            {/* Checkout Form */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'start' }}>
                        {/* Form */}
                        <div>
                            <form onSubmit={handleSubmit}>
                                {/* Order Type */}
                                <div className="card" style={{ padding: 'var(--space-2xl)', marginBottom: 'var(--space-xl)' }}>
                                    <h3 style={{ marginBottom: 'var(--space-lg)' }}>Order Type</h3>
                                    <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                                        <button
                                            type="button"
                                            onClick={() => setOrderType('delivery')}
                                            className="btn"
                                            style={{
                                                flex: 1,
                                                background: orderType === 'delivery' ? 'var(--gradient-primary)' : 'white',
                                                color: orderType === 'delivery' ? 'white' : 'var(--color-text)',
                                                border: orderType === 'delivery' ? 'none' : '2px solid var(--color-primary)',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <Truck size={20} />
                                            Delivery
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setOrderType('pickup')}
                                            className="btn"
                                            style={{
                                                flex: 1,
                                                background: orderType === 'pickup' ? 'var(--gradient-primary)' : 'white',
                                                color: orderType === 'pickup' ? 'white' : 'var(--color-text)',
                                                border: orderType === 'pickup' ? 'none' : '2px solid var(--color-primary)',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <MapPin size={20} />
                                            Pickup
                                        </button>
                                    </div>
                                </div>

                                {/* Customer Details */}
                                <div className="card" style={{ padding: 'var(--space-2xl)', marginBottom: 'var(--space-xl)' }}>
                                    <h3 style={{ marginBottom: 'var(--space-lg)' }}>Your Details</h3>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                                        <div>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>
                                                <User size={18} />
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="John Doe"
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-md)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '2px solid #E0E0E0',
                                                    fontFamily: 'inherit',
                                                    fontSize: '1rem'
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>
                                                <Phone size={18} />
                                                Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                placeholder="+91 98765 43210"
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-md)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '2px solid #E0E0E0',
                                                    fontFamily: 'inherit',
                                                    fontSize: '1rem'
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>
                                                <Mail size={18} />
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-md)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '2px solid #E0E0E0',
                                                    fontFamily: 'inherit',
                                                    fontSize: '1rem'
                                                }}
                                            />
                                        </div>

                                        {orderType === 'delivery' && (
                                            <div>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>
                                                    <MapPin size={18} />
                                                    Delivery Address *
                                                </label>
                                                <textarea
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleChange}
                                                    required={orderType === 'delivery'}
                                                    placeholder="Enter your complete address"
                                                    rows="3"
                                                    style={{
                                                        width: '100%',
                                                        padding: 'var(--space-md)',
                                                        borderRadius: 'var(--radius-md)',
                                                        border: '2px solid #E0E0E0',
                                                        fontFamily: 'inherit',
                                                        fontSize: '1rem',
                                                        resize: 'vertical'
                                                    }}
                                                />
                                            </div>
                                        )}

                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--space-sm)', fontWeight: '600' }}>
                                                Special Instructions
                                            </label>
                                            <textarea
                                                name="notes"
                                                value={formData.notes}
                                                onChange={handleChange}
                                                placeholder="Any special requests?"
                                                rows="2"
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-md)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '2px solid #E0E0E0',
                                                    fontFamily: 'inherit',
                                                    fontSize: '1rem',
                                                    resize: 'vertical'
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div className="card" style={{ padding: 'var(--space-2xl)' }}>
                                    <h3 style={{ marginBottom: 'var(--space-lg)' }}>Payment Method</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                                        <label style={{
                                            padding: 'var(--space-lg)',
                                            border: `2px solid ${paymentMethod === 'online' ? 'var(--color-accent)' : '#E0E0E0'}`,
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-md)',
                                            transition: 'all 0.3s'
                                        }}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="online"
                                                checked={paymentMethod === 'online'}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                style={{ width: '20px', height: '20px' }}
                                            />
                                            <CreditCard size={24} color="var(--color-accent)" />
                                            <div>
                                                <p style={{ fontWeight: '600' }}>Online Payment</p>
                                                <p className="card-text" style={{ fontSize: '0.875rem' }}>Pay securely with Credit/Debit Card, UPI, Wallet</p>
                                            </div>
                                        </label>

                                        <label style={{
                                            padding: 'var(--space-lg)',
                                            border: `2px solid ${paymentMethod === 'cod' ? 'var(--color-accent)' : '#E0E0E0'}`,
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-md)',
                                            transition: 'all 0.3s'
                                        }}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="cod"
                                                checked={paymentMethod === 'cod'}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                style={{ width: '20px', height: '20px' }}
                                            />
                                            <span style={{ fontSize: '1.5rem' }}>💵</span>
                                            <div>
                                                <p style={{ fontWeight: '600' }}>Cash on Delivery</p>
                                                <p className="card-text" style={{ fontSize: '0.875rem' }}>Pay when you receive your order</p>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
                                    <Check size={20} />
                                    Place Order - ₹{total}
                                </button>
                            </form>
                        </div>

                        {/* Order Summary */}
                        <div className="card" style={{ padding: 'var(--space-2xl)', position: 'sticky', top: 'var(--space-2xl)' }}>
                            <h3 style={{ marginBottom: 'var(--space-xl)' }}>Order Summary</h3>

                            <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: 'var(--space-lg)' }}>
                                {cartItems.map(item => (
                                    <div key={item.id} style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-md)', paddingBottom: 'var(--space-md)', borderBottom: '1px solid #F0F0F0' }}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: '600', marginBottom: '4px' }}>{item.name}</p>
                                            <p className="card-text" style={{ fontSize: '0.875rem' }}>Qty: {item.quantity}</p>
                                        </div>
                                        <p style={{ fontWeight: '600' }}>₹{item.price * item.quantity}</p>
                                    </div>
                                ))}
                            </div>

                            <div style={{ borderTop: '2px solid #E0E0E0', paddingTop: 'var(--space-lg)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                                    <span>Subtotal</span>
                                    <span style={{ fontWeight: '600' }}>₹{subtotal}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                                    <span>{orderType === 'delivery' ? 'Delivery Fee' : 'Pickup'}</span>
                                    <span style={{ fontWeight: '600', color: deliveryFee === 0 ? '#4CAF50' : 'var(--color-text)' }}>
                                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--space-lg)', borderTop: '2px solid #E0E0E0' }}>
                                    <span style={{ fontSize: '1.125rem', fontWeight: '700' }}>Total</span>
                                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>₹{total}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Checkout;
