import { useParams, Link } from 'react-router-dom';
import { Clock, Users, ChefHat, ArrowLeft, Heart, Share2 } from 'lucide-react';
import blogData from '../data/blogData.json';

const RecipeDetail = () => {
    const { slug } = useParams();
    const recipe = blogData.posts.find(post => post.slug === slug);

    if (!recipe) {
        return (
            <div className="container" style={{ padding: 'var(--space-4xl) 0', textAlign: 'center' }}>
                <h2>Recipe not found</h2>
                <Link to="/recipes" className="btn btn-primary mt-xl">
                    Back to Recipes
                </Link>
            </div>
        );
    }

    return (
        <div>
            {/* Back Button */}
            <section style={{ padding: 'var(--space-xl) 0', background: 'var(--color-background)' }}>
                <div className="container">
                    <Link to="/recipes" className="btn btn-outline" style={{ display: 'inline-flex' }}>
                        <ArrowLeft size={18} />
                        Back to Recipes
                    </Link>
                </div>
            </section>

            {/* Recipe Hero */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'center' }}>
                        <div>
                            <div style={{
                                display: 'inline-block',
                                background: blogData.categories.find(c => c.id === recipe.category)?.color || 'var(--color-accent)',
                                color: 'white',
                                padding: 'var(--space-xs) var(--space-lg)',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                marginBottom: 'var(--space-lg)'
                            }}>
                                {recipe.category}
                            </div>
                            <h1 style={{ fontSize: '3rem', marginBottom: 'var(--space-lg)' }}>{recipe.title}</h1>
                            <p className="card-text" style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: 'var(--space-2xl)' }}>
                                {recipe.excerpt}
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', color: 'var(--color-text-light)', marginBottom: 'var(--space-xs)' }}>
                                        <Clock size={20} />
                                        <span style={{ fontSize: '0.875rem' }}>Prep Time</span>
                                    </div>
                                    <p style={{ fontWeight: '700', color: 'var(--color-text)' }}>{recipe.readTime}</p>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', color: 'var(--color-text-light)', marginBottom: 'var(--space-xs)' }}>
                                        <Users size={20} />
                                        <span style={{ fontSize: '0.875rem' }}>Servings</span>
                                    </div>
                                    <p style={{ fontWeight: '700', color: 'var(--color-text)' }}>{recipe.servings}</p>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', color: 'var(--color-text-light)', marginBottom: 'var(--space-xs)' }}>
                                        <ChefHat size={20} />
                                        <span style={{ fontSize: '0.875rem' }}>Difficulty</span>
                                    </div>
                                    <p style={{ fontWeight: '700', color: 'var(--color-accent)' }}>{recipe.difficulty}</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                                <button className="btn btn-secondary">
                                    <Heart size={18} />
                                    Save Recipe
                                </button>
                                <button className="btn btn-outline">
                                    <Share2 size={18} />
                                    Share
                                </button>
                            </div>
                        </div>

                        <div>
                            <img
                                src={recipe.image}
                                alt={recipe.title}
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Ingredients & Instructions */}
            <section className="section" style={{ background: 'var(--color-white)' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ gap: 'var(--space-3xl)', alignItems: 'start' }}>
                        {/* Ingredients */}
                        <div className="card" style={{ padding: 'var(--space-2xl)', position: 'sticky', top: 'var(--space-2xl)' }}>
                            <h2 style={{ marginBottom: 'var(--space-xl)' }}>Ingredients</h2>
                            <ul style={{ listStyle: 'none' }}>
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li
                                        key={index}
                                        style={{
                                            padding: 'var(--space-md)',
                                            marginBottom: 'var(--space-sm)',
                                            background: 'var(--color-background)',
                                            borderRadius: 'var(--radius-md)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-md)'
                                        }}
                                    >
                                        <span style={{ color: 'var(--color-accent)', fontWeight: '700' }}>✓</span>
                                        <span>{ingredient}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Nutrition */}
                            {recipe.nutrition && (
                                <div style={{ marginTop: 'var(--space-2xl)', padding: 'var(--space-lg)', background: 'var(--gradient-primary)', borderRadius: 'var(--radius-lg)', color: 'white' }}>
                                    <h3 style={{ marginBottom: 'var(--space-md)', color: 'white' }}>Nutrition (per serving)</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                        <div>
                                            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Calories</p>
                                            <p style={{ fontWeight: '700', fontSize: '1.125rem' }}>{recipe.nutrition.calories}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '^C^C0.875rem', opacity: 0.9 }}>Protein</p>
                                            <p style={{ fontWeight: '700', fontSize: '1.125rem' }}>{recipe.nutrition.protein}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Carbs</p>
                                            <p style={{ fontWeight: '700', fontSize: '1.125rem' }}>{recipe.nutrition.carbs}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Fat</p>
                                            <p style={{ fontWeight: '700', fontSize: '1.125rem' }}>{recipe.nutrition.fat}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Instructions */}
                        <div>
                            <h2 style={{ marginBottom: 'var(--space-xl)' }}>Instructions</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                                {recipe.instructions.map((instruction, index) => (
                                    <div key={index} style={{ display: 'flex', gap: 'var(--space-lg)' }}>
                                        <div style={{
                                            minWidth: '40px',
                                            height: '40px',
                                            background: 'var(--gradient-primary)',
                                            color: 'white',
                                            borderRadius: 'var(--radius-full)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: '700'
                                        }}>
                                            {index + 1}
                                        </div>
                                        <p style={{ lineHeight: '1.8', paddingTop: 'var(--space-sm)' }}>{instruction}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Tips */}
                            {recipe.tips && (
                                <div style={{
                                    marginTop: 'var(--space-3xl)',
                                    padding: 'var(--space-xl)',
                                    background: '#FFF9DB',
                                    borderLeft: '4px solid #FFD700',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <h3 style={{ marginBottom: 'var(--space-md)', color: 'var(--color-text)' }}>💡 Pro Tip</h3>
                                    <p style={{ color: 'var(--color-text-light)' }}>{recipe.tips}</p>
                                </div>
                            )}
                        </div>
                    </div >
                </div >
            </section >
        </div >
    );
};

export default RecipeDetail;
