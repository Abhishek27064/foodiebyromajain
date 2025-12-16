import { Link, useLocation } from 'react-router-dom';
import { Check, Home, ShoppingBag } from 'lucide-react';

const OrderSuccess = () => {
    const location = useLocation();
    const orderId = location.state?.orderId || 'N/A';

    return (
        <div className="section">
            <div className="container text-center" style={{ padding: 'var(--space-4xl) 0' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    background: 'var(--gradient-primary)',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto var(--space-2xl)',
                    color: 'white',
                    boxShadow: 'var(--shadow-xl)'
                }}>
                    <Check size={60} />
                </div>
                <h1 style={{ marginBottom: 'var(--space-lg)' }}>Order Placed Successfully!</h1>
                <p className="card-text" style={{ fontSize: '1.125rem', marginBottom: 'var(--space-md)', maxWidth: '600px', margin: '0 auto var(--space-md)' }}>
                    Thank you for your order! We've received it and will start preparing your delicious meal.
                </p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-light)', marginBottom: 'var(--space-3xl)' }}>
                    Order ID: <strong style={{ color: 'var(--color-accent)' }}>{orderId}</strong>
                </p>

                <div style={{
                    background: 'var(--color-background)',
                    padding: 'var(--space-2xl)',
                    borderRadius: 'var(--radius-xl)',
                    marginBottom: 'var(--space-3xl)',
                    maxWidth: '600px',
                    margin: '0 auto var(--space-3xl)'
                }}>
                    <h3 style={{ marginBottom: 'var(--space-lg)' }}>What's Next?</h3>
                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: 'var(--gradient-primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: '700',
                                flexShrink: 0
                            }}>1</div>
                            <p>We'll call you shortly to confirm your order</p>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: 'var(--gradient-primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: '700',
                                flexShrink: 0
                            }}>2</div>
                            <p>Your food will be freshly prepared</p>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: 'var(--gradient-primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: '700',
                                flexShrink: 0
                            }}>3</div>
                            <p>Delivery within 30-45 minutes</p>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/" className="btn btn-primary">
                        <Home size={20} />
                        Back to Home
                    </Link>
                    <Link to="/menu" className="btn btn-outline">
                        <ShoppingBag size={20} />
                        Browse Menu
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
