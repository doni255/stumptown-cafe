import { useState } from 'react';

interface Question {
  id: number;
  text: string;
  options: { text: string; value: string }[];
}

interface Product {
  id: string;
  name: string;
  tag: string;
  roastLevel: number;
  notes: string[];
  price: number;
  image: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How do you normally brew your coffee?",
    options: [
      { text: "Drip or Pour Over", value: "drip" },
      { text: "Espresso Machine", value: "espresso" },
      { text: "Cold Brew Maker", value: "cold_brew" },
      { text: "French Press", value: "french_press" }
    ]
  },
  {
    id: 2,
    text: "Which taste profile sounds most appealing?",
    options: [
      { text: "Citrus, chocolatey, and fruity highlights", value: "complex" },
      { text: "Smooth, sweet, vanilla & lemon highlights", value: "fruity" },
      { text: "Rich, bold, chocolate and dark undertones", value: "bold" },
      { text: "Refreshing, crisp, clean single-origin brew", value: "clean" }
    ]
  },
  {
    id: 3,
    text: "How do you prefer to enjoy your coffee?",
    options: [
      { text: "Hot and black to savor the pure origin notes", value: "black" },
      { text: "With a splash of milk or creamer", value: "milk" },
      { text: "Over ice, cold and refreshing", value: "ice" },
      { text: "Any way possible, I love experimenting!", value: "any" }
    ]
  }
];

const PRODUCTS: Product[] = [
  {
    id: "hair-bender",
    name: "Hair Bender",
    tag: "BLEND",
    roastLevel: 7,
    notes: ["Citrus", "Dark Chocolate", "Raisin"],
    price: 17.00,
    image: "https://www.stumptowncoffee.com/cdn/shop/files/SCR_Hair_Bender_72DPI.png?v=1775167285&width=720"
  },
  {
    id: "el-puente",
    name: "El Puente",
    tag: "HONDURAS SINGLE ORIGIN",
    roastLevel: 5,
    notes: ["Plum", "Vanilla", "Lemon"],
    price: 21.00,
    image: "https://www.stumptowncoffee.com/cdn/shop/files/SCR_Honduras_Puente_34_72.png?v=1749160320&width=1200"
  },
  {
    id: "sunrider",
    name: "Sunrider Cold Brew",
    tag: "SINGLE ORIGIN WHOLE BEAN",
    roastLevel: 6,
    notes: ["Ethiopia Yirgacheffe", "Sweet Citrus", "Silky Caramel"],
    price: 19.00,
    image: "https://www.stumptowncoffee.com/cdn/shop/files/Sunrider_Desktop_Tall.jpg?v=1782244926&width=2000"
  }
];

interface CafePageProps {
  onNavigate: (path: string) => void;
}

export function CafePage({ onNavigate }: CafePageProps) {
  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search & Navigation overlay states
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Quiz states
  const [quizStep, setQuizStep] = useState<number>(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  // Helper functions for Cart
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
    triggerToast(`Added ${product.name} to Cart`);
  };

  const updateQuantity = (productId: string, amount: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const freeShippingThreshold = 45;
  const neededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  // Quiz Logic
  const handleQuizAnswer = (answerValue: string) => {
    const nextAnswers = [...answers, answerValue];
    setAnswers(nextAnswers);
    
    if (quizStep < QUIZ_QUESTIONS.length) {
      setQuizStep(prev => prev + 1);
    }
    
    if (quizStep === QUIZ_QUESTIONS.length) {
      const hasEspresso = nextAnswers.includes("espresso") || nextAnswers.includes("bold");
      const hasColdBrew = nextAnswers.includes("cold_brew") || nextAnswers.includes("ice") || nextAnswers.includes("clean");
      
      let recommendation = PRODUCTS[1];
      if (hasEspresso) {
        recommendation = PRODUCTS[0];
      } else if (hasColdBrew) {
        recommendation = PRODUCTS[2];
      }
      
      setRecommendedProduct(recommendation);
      setQuizStep(QUIZ_QUESTIONS.length + 1);
    }
  };

  const resetQuiz = () => {
    setQuizStep(1);
    setAnswers([]);
    setRecommendedProduct(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      triggerToast(`Searching for "${searchQuery}"...`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#DF5734',
          color: '#FAF8F5',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(223, 87, 52, 0.3)',
          zIndex: 2000,
          fontWeight: 600,
          fontFamily: 'var(--font-heading)',
          animation: 'float 3s ease-in-out infinite',
          transition: 'all 0.3s ease'
        }}>
          {toastMessage}
        </div>
      )}

      {/* 1. Announcement Bar Marquee */}
      <div className="announcement-bar">
        <div className="marquee-track">
          {[...Array(6)].map((_, i) => (
            <div className="marquee-item" key={i}>
              <span>Free shipping on all orders over $45</span>
              <span className="marquee-separator">✦</span>
              <span>Save 15% on your first 5 shipments with code 15OFF5</span>
              <span className="marquee-separator">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Search Overlay */}
      <div className={`search-overlay ${isSearchOpen ? 'open' : ''}`}>
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <input 
            type="text" 
            placeholder="Search our coffees, beans and cafes..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="button" className="search-close-btn" onClick={() => setIsSearchOpen(false)}>×</button>
        </form>
      </div>

      {/* 3. Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          
          {/* Left Column Links */}
          <div className="navbar-left">
            <a href="#quiz" className="btn-quiz-pill" onClick={(e) => {
              e.preventDefault();
              document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
              setQuizStep(1);
            }}>
              Coffee Quiz
            </a>
            <ul className="nav-links">
              <li><a href="#featured" className="nav-link">Shop</a></li>
              <li><a href="#quiz" className="nav-link">Subscribe</a></li>
              <li>
                {/* Custom route transition link */}
                <a 
                  href="/uninote" 
                  className="nav-link" 
                  style={{ color: '#A5B4FC', fontWeight: 700 }}
                  onClick={(e) => { e.preventDefault(); onNavigate('/uninote'); }}
                >
                  Uninote AI ✦
                </a>
              </li>
              <li><a href="#el-puente" className="nav-link">Locations</a></li>
              <li><a href="#bundle" className="nav-link">Learn</a></li>
            </ul>
          </div>

          {/* Center Column Logo */}
          <div className="navbar-logo-container" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="logo-main">STUMPTOWN</div>
            <div className="logo-sub">Coffee Roasters</div>
          </div>

          {/* Right Column Icons */}
          <div className="navbar-right">
            {/* Search */}
            <button className="nav-icon" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            
            {/* Account */}
            <div style={{ position: 'relative' }}>
              <button className="nav-icon" aria-label="Account" onClick={() => setIsAccountOpen(!isAccountOpen)}>
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </button>
              
              {isAccountOpen && (
                <div className="account-modal">
                  <h4 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>Welcome back!</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Log in to view subscriptions and track shipments.</p>
                  <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => { setIsAccountOpen(false); triggerToast("Logging in..."); }}>
                    Log In
                  </button>
                  <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => setIsAccountOpen(false)}>
                    Create Account
                  </button>
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button className="nav-icon cart-btn" aria-label="Shopping Cart" onClick={() => setIsCartOpen(true)}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className="cart-badge-count">{cartTotalItems}</span>
            </button>
          </div>

        </div>
      </nav>

      {/* 4. Sliding Cart Side-Drawer */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <span className="cart-drawer-title">Your Cart ({cartTotalItems})</span>
          <button className="cart-close-btn" onClick={() => setIsCartOpen(false)}>Close ✕</button>
        </div>
        
        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '80px', color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>☕</div>
              <h3>Your cart is empty</h3>
              <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Fill it up with fresh whole bean beans!</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.product.id}>
                <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-notes">{item.product.notes.join(', ')}</div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => updateQuantity(item.product.id, -1)}>-</button>
                    <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.product.id, 1)}>+</button>
                  </div>
                </div>
                <div style={{ fontWeight: 700 }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="free-shipping-bar">
              <div className="free-shipping-text">
                {neededForFreeShipping > 0 ? (
                  <>Spend <strong style={{ color: 'var(--accent-orange)' }}>${neededForFreeShipping.toFixed(2)}</strong> more for free shipping!</>
                ) : (
                  <span style={{ color: 'green' }}>✓ You qualify for free shipping!</span>
                )}
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%` }}></div>
              </div>
            </div>

            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>

            <button className="btn-primary" style={{ width: '100%', borderRadius: '12px' }} onClick={() => triggerToast("Proceeding to checkout page...")}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {/* Hero Section: Sunrider */}
      <section id="sunrider" className="hero-section hero-section-adaptive">
        <div className="hero-right-container">
          <div className="hero-content-box">
            <h1 className="hero-title-retro">Sunrider</h1>
            <p className="hero-desc-white">
              You can't own the sun, but you can ride it. Meet Sunrider—our first single origin whole bean cold brew. Best enjoyed hot or cold.
            </p>
            <button className="btn-pill-white" onClick={() => addToCart(PRODUCTS[2])}>
              Add to Cart • $19.00
            </button>
          </div>
        </div>
      </section>

      {/* 5. Combined Double-Promo Card Grid (Bundle Up & Curious) */}
      <section id="double-promo" className="double-promo-section">
        <div className="double-promo-container">
          
          {/* Left Column: Bundle Up */}
          <div className="promo-column-card">
            <div className="promo-image-box">
              <img 
                src="https://cdn.builder.io/api/v1/image/assets%2F9b6836fa3ba643fe8fff0164397e2c60%2F0b7be0591b6c4be89daee82246416d9e?width=500" 
                alt="Curious Quiz Cat Illustration" 
                className="promo-image-rect"
              />
            </div>
            <h2 className="promo-card-title">Bundle Up</h2>
            <p className="promo-card-desc">
              Two iconic Stumptown blends in one best selling bundle.
            </p>
            <button 
              className="btn-wide-pill-arrow"
              onClick={() => {
                addToCart({
                  id: "classic-bundle",
                  name: "Classic Blend Bundle",
                  tag: "BUNDLE",
                  roastLevel: 6,
                  notes: ["Hair Bender", "Guatemala Single Origin"],
                  price: 34.00,
                  image: "https://www.stumptowncoffee.com/cdn/shop/files/SCR_Hair_Bender_72DPI.png?v=1775167285&width=720"
                });
              }}
            >
              <span className="btn-label-left">Pair Up</span>
              <span className="btn-arrow-right">➔</span>
            </button>
          </div>

          {/* Right Column: Curious? */}
          <div className="promo-column-card">
            <div className="promo-image-box">
              <img 
                src="https://cdn.builder.io/api/v1/image/assets%2F9b6836fa3ba643fe8fff0164397e2c60%2F4d8fc49769984d3b9aa4c0b5fa1ad2dd?width=500" 
                alt="Day & Night Bundle Cat Illustration" 
                className="promo-image-arch"
              />
            </div>
            <h2 className="promo-card-title">Curious?</h2>
            <p className="promo-card-desc">
              Our Coffee Quiz is the perfect way to find your favorite coffee
            </p>
            <button 
              className="btn-wide-pill-arrow"
              onClick={() => setQuizStep(1)}
            >
              <span className="btn-label-left">Take the Quiz</span>
              <span className="btn-arrow-right">➔</span>
            </button>
          </div>

        </div>
      </section>

      {/* Coffee Quiz Interactive Overlay Modal */}
      {quizStep > 0 && (
        <div className="quiz-modal-overlay" onClick={resetQuiz}>
          <div className="quiz-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="quiz-modal-close-btn" onClick={resetQuiz}>×</button>
            
            {quizStep <= QUIZ_QUESTIONS.length ? (
              <div className="quiz-interactive-card">
                <div className="quiz-header">
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>
                    QUESTION {quizStep} OF {QUIZ_QUESTIONS.length}
                  </span>
                  <div className="quiz-progress-bar">
                    <div 
                      className="quiz-progress-fill" 
                      style={{ width: `${(quizStep / QUIZ_QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <p className="quiz-question">{QUIZ_QUESTIONS[quizStep - 1].text}</p>
                <div className="quiz-options">
                  {QUIZ_QUESTIONS[quizStep - 1].options.map((opt, idx) => (
                    <button 
                      key={idx} 
                      className="quiz-option"
                      onClick={() => handleQuizAnswer(opt.value)}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="quiz-result-card">
                <div className="quiz-result-icon">✨</div>
                <h3 className="quiz-result-title">Your Coffee Soulmate:</h3>
                <p className="quiz-result-match">{recommendedProduct?.name}</p>
                <p className="quiz-result-desc">
                  Based on your preferences, we recommend the rich taste profiles of <strong>{recommendedProduct?.name}</strong>.
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
                  {recommendedProduct && (
                    <button className="btn-primary" style={{ backgroundColor: '#DF5734', border: 'none' }} onClick={() => addToCart(recommendedProduct)}>
                      Add to Cart • ${recommendedProduct.price.toFixed(2)}
                    </button>
                  )}
                  <button className="btn-secondary" style={{ color: 'white', borderColor: 'white' }} onClick={resetQuiz}>
                    Retake
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EL PUENTE Honduras Section */}
      <section id="el-puente" className="el-puente-section-custom">
        <div className="el-puente-backdrop-overlay">
          <div className="el-puente-container-exact">
            
            {/* Left transparent bag */}
            <div className="el-puente-bag-side">
              <img 
                src="https://www.stumptowncoffee.com/cdn/shop/files/SCR_Honduras_Puente_34_72.png?v=1749160320&width=1200" 
                alt="Honduras El Puente bag" 
                className="el-puente-overlay-bag-img"
              />
            </div>
            
            {/* Right text panel */}
            <div className="el-puente-text-side">
              <span className="el-puente-origin-tag">Honduras</span>
              <h2 className="el-puente-title-exact">EL PUENTE</h2>
              
              <div className="flavor-highlights">
                <span className="flavor-hl">Plum</span>
                <span className="flavor-dot">•</span>
                <span className="flavor-hl">Vanilla</span>
                <span className="flavor-dot">•</span>
                <span className="flavor-hl">Lemon</span>
              </div>
              
              <p className="el-puente-description-exact">
                Like our partnership with Moisés Herrera and Marysabel Caballero of Finca El Puente, this single-origin offering is warm and welcoming. It’s a quintessential coffee and we look forward to bringing it back to our menu year after year.
              </p>
              
              <button className="btn-buy-puente" onClick={() => addToCart(PRODUCTS[1])}>
                Buy El Puente
              </button>
            </div>
            
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured" className="featured-section">
        <div className="section-container">
          <div className="featured-header">
            <h2>Featured Products</h2>
            <p>Our best sellers, fresh from the roastery</p>
          </div>

          <div className="products-grid">
            {PRODUCTS.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-img" />
                  <span className="product-badge">{product.tag}</span>
                </div>
                <div className="product-info">
                  <div className="product-meta">
                    <div className="product-roast-container">
                      <span className="roast-label">Roast Level:</span>
                      <div className="roast-meter">
                        {[...Array(10)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`roast-dot ${i < product.roastLevel ? 'active' : ''}`}
                          ></div>
                        ))}
                      </div>
                      <span className="roast-label" style={{ marginLeft: '4px' }}>{product.roastLevel}/10</span>
                    </div>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <ul className="product-notes">
                    {product.notes.map((note, index) => (
                      <li key={index} className="product-note-item">{note}</li>
                    ))}
                  </ul>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button className="btn-add-cart" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Floating Bottom-Left Help Button Widget */}
      <button className="floating-help-btn" onClick={() => setIsHelpOpen(!isHelpOpen)}>
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"></circle>
          <path d="M12 16h.01M12 8a2.5 2.5 0 0 1 2.5 2.5c0 1.5-1.5 2-2.5 3" stroke="currentColor" strokeWidth="2.5" fill="none"></path>
        </svg>
        <span>Help</span>
      </button>

      {isHelpOpen && (
        <div className="help-widget-card">
          <div className="help-header">
            <span>Stumptown Support</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setIsHelpOpen(false)}>×</button>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>How can we help you today?</p>
          <ul className="help-links">
            <li className="help-link-item" onClick={() => triggerToast("Directing to subscription support...")}>✦ Manage My Subscriptions</li>
            <li className="help-link-item" onClick={() => triggerToast("Opening brewing guides...")}>✦ Brewing Guides & Recipes</li>
            <li className="help-link-item" onClick={() => triggerToast("Opening store directory...")}>✦ Cafe Locator & Hours</li>
            <li className="help-link-item" onClick={() => triggerToast("Opening live chat...")}>✦ Chat with a Coffee Expert</li>
          </ul>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h3>STUMPTOWN.</h3>
            <p>Craft coffee roasted with passion, sourced ethically, and shared with coffee lovers around the world since 1999.</p>
          </div>
          <div className="footer-links-col">
            <h4>Shop</h4>
            <ul className="footer-links">
              <li><a href="#sunrider" className="footer-link">Cold Brew</a></li>
              <li><a href="#featured" className="footer-link">Single Origin</a></li>
              <li><a href="#featured" className="footer-link">Blends</a></li>
              <li><a href="#bundle" className="footer-link">Gift Bundles</a></li>
            </ul>
          </div>
          <div className="footer-links-col">
            <h4>Learn More</h4>
            <ul className="footer-links">
              <li><a href="#quiz" className="footer-link">Coffee Quiz</a></li>
              <li><a href="#el-puente" className="footer-link">Finca El Puente</a></li>
              <li>
                <a 
                  href="/uninote" 
                  className="footer-link"
                  style={{ color: '#C7D2FE', fontWeight: 600 }}
                  onClick={(e) => { e.preventDefault(); onNavigate('/uninote'); }}
                >
                  Uninote AI Logs ➔
                </a>
              </li>
              <li><a href="#" className="footer-link">Sourcing Practices</a></li>
            </ul>
          </div>
          <div className="footer-newsletter">
            <h4>Stay Fresh</h4>
            <p>Subscribe to receive brewing tips, special offers, and early product releases.</p>
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); triggerToast("Signed up for Newsletter!"); }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-btn">
                ➔
              </button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Stumptown Coffee Roasters. All rights reserved.</p>
          <p>Created with pride by Antigravity AI.</p>
        </div>
      </footer>
    </>
  );
}
