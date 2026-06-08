import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import ProductCard from '../components/ProductCard';

// ============================================
// MARIO BROS BACKGROUND DECORATIONS
// ============================================

// Mario Pipe decoration
const MarioPipe = ({ className, height = 120, flip = false }) => (
  <div
    className={`mario-pipe ${className}`}
    style={{
      height: height,
      width: height * 0.5,
      transform: flip ? 'scaleX(-1)' : 'none'
    }}
  >
    <div className="absolute w-full h-full" style={{
      background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 25%, #4ADE80 50%, #22C55E 75%, #16A34A 100%)',
      border: '4px solid #1F2937',
      borderRadius: '8px'
    }}>
      {/* Highlight */}
      <div className="absolute left-1 top-1 bottom-1 w-2 bg-green-300 opacity-50"></div>
    </div>
    {/* Cap */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[120%] h-6" style={{
      background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 100%)',
      border: '4px solid #1F2937',
      borderRadius: '6px'
    }}></div>
  </div>
);

// Brick Block decoration
const BrickBlock = ({ className }) => (
  <div className={`mario-brick ${className}`}></div>
);

// Question Block decoration
const QuestionBlock = ({ className }) => (
  <div className={`mario-question ${className}`}></div>
);

// Coin decoration
const MarioCoin = ({ className, size = 32 }) => (
  <div className={`mario-coin ${className}`} style={{ width: size, height: size }}></div>
);

// Cloud decoration
const MarioCloud = ({ className, scale = 1 }) => (
  <div className={`mario-cloud ${className}`} style={{ transform: `scale(${scale})` }}>
    <svg width="120" height="60" viewBox="0 0 120 60">
      <ellipse cx="30" cy="40" rx="28" ry="18" fill="white"/>
      <ellipse cx="60" cy="35" rx="35" ry="22" fill="white"/>
      <ellipse cx="90" cy="40" rx="28" ry="18" fill="white"/>
      <ellipse cx="45" cy="28" rx="22" ry="15" fill="white"/>
      <ellipse cx="75" cy="28" rx="22" ry="15" fill="white"/>
    </svg>
  </div>
);

// Hill/Mountain decoration
const MarioHill = ({ className }) => (
  <div className={`mario-hill ${className}`}>
    <svg width="200" height="100" viewBox="0 0 200 100">
      <path
        d="M0 100 Q50 20 100 60 Q150 100 200 100 Z"
        fill="#22C55E"
        stroke="#1F2937"
        strokeWidth="4"
      />
      <path
        d="M20 100 Q50 50 80 70 Q110 90 100 100 Z"
        fill="#16A34A"
      />
    </svg>
  </div>
);

// Bush decoration
const MarioBush = ({ className }) => (
  <div className={`mario-bush ${className}`}>
    <svg width="100" height="50" viewBox="0 0 100 50">
      <ellipse cx="50" cy="35" rx="48" ry="15" fill="#22C55E"/>
      <ellipse cx="25" cy="30" rx="23" ry="18" fill="#22C55E"/>
      <ellipse cx="75" cy="30" rx="23" ry="18" fill="#22C55E"/>
      <ellipse cx="50" cy="22" rx="25" ry="20" fill="#4ADE80"/>
      <ellipse cx="25" cy="28" rx="18" ry="14" fill="#4ADE80"/>
      <ellipse cx="75" cy="28" rx="18" ry="14" fill="#4ADE80"/>
    </svg>
  </div>
);

// Ground decoration
const MarioGround = () => (
  <div className="fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-0">
    <div className="w-full h-full" style={{
      background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 30px, #92400E 30px, #78350F 100%)',
      borderTop: '6px solid #1F2937'
    }}>
      {/* Grass tufts */}
      <div className="absolute top-0 left-0 w-full h-6 overflow-hidden">
        <svg width="200%" height="20" className="absolute top-0 left-0">
          <path d="M0 20 L10 5 L20 20 M30 20 L40 8 L50 20 M60 20 L70 3 L80 20 M100 20 L110 6 L120 20" stroke="#16A34A" strokeWidth="3" fill="none"/>
        </svg>
      </div>
    </div>
  </div>
);

// Background decorations container
const MarioBgDecorations = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {/* Clouds */}
    <MarioCloud className="top-16 left-8 animate-float" scale={0.8} />
    <MarioCloud className="top-24 right-12 animate-float-delayed" scale={1.2} />
    <MarioCloud className="top-48 left-1/3 animate-float-slow" scale={0.6} />
    <MarioCloud className="top-12 right-1/4 animate-float" scale={0.7} />

    {/* Pipes */}
    <MarioPipe className="top-1/3 left-4" height={100} />
    <MarioPipe className="bottom-24 right-8" height={140} flip={true} />
    <MarioPipe className="bottom-28 left-12" height={80} />

    {/* Brick blocks */}
    <BrickBlock className="top-40 right-20" />
    <BrickBlock className="top-56 left-24" />
    <BrickBlock className="bottom-32 right-1/4" />

    {/* Question blocks */}
    <QuestionBlock className="top-32 right-32" />
    <QuestionBlock className="top-64 left-16" />

    {/* Coins */}
    <MarioCoin className="top-48 right-1/3 animate-float" size={24} />
    <MarioCoin className="top-72 left-1/4 animate-float-delayed" size={20} />
    <MarioCoin className="bottom-40 right-1/3 animate-float-slow" size={28} />

    {/* Hills */}
    <MarioHill className="bottom-20 left-0" />
    <MarioHill className="bottom-20 right-0" />

    {/* Bushes */}
    <MarioBush className="bottom-20 left-1/4" />
    <MarioBush className="bottom-20 right-1/4" />

    {/* Ground */}
    <MarioGround />
  </div>
);

// ============================================
// FLOATING COINS (Interactive)
// ============================================
const FloatingCoin = ({ className, delay = 0 }) => (
  <div
    className={`absolute pointer-events-none ${className}`}
    style={{ animation: `float ${2}s ease-in-out ${delay}s infinite` }}
  >
    <svg width="32" height="32" viewBox="0 0 32 32">
      <defs>
        <linearGradient id="coinGrad32" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#coinGrad32)" stroke="#1F2937" strokeWidth="3"/>
      <text x="16" y="21" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1F2937">$</text>
    </svg>
  </div>
);

// Star decoration
const Star = ({ className, delay = 0 }) => (
  <div
    className={`absolute pointer-events-none ${className}`}
    style={{ animation: `sparkle ${1.5}s ease-in-out ${delay}s infinite` }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24">
      <polygon
        points="12,2 14,9 21,9 16,13 18,21 12,16 6,21 8,13 3,9 10,9"
        fill="#FFE66D"
        stroke="#1F2937"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

// Rainbow gradient logo
const RainbowLogo = () => (
  <div className="relative inline-block">
    <div className="w-28 h-28 mx-auto relative">
      {/* Rainbow glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-yellow-500 to-green-500 rounded-full blur-xl opacity-50 animate-pulse"></div>

      {/* Main circle */}
      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black shadow-pixel-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-yellow-500 to-green-500 animate-spin-slow" style={{ animationDuration: '10s' }}></div>
        <div className="absolute inset-1 rounded-full bg-white flex items-center justify-center">
          <span className="font-pixel text-3xl text-black">W</span>
        </div>
      </div>

      {/* Question block decoration */}
      <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-yellow-300 to-yellow-500 border-4 border-black rounded-lg flex items-center justify-center shadow-pixel-sm animate-bounce" style={{ animationDuration: '2s' }}>
        <span className="font-pixel text-lg text-black">?</span>
      </div>

      {/* Sparkle decorations */}
      <div className="absolute -bottom-1 -left-2">
        <Star delay={0} />
      </div>
      <div className="absolute -top-1 left-0">
        <Star delay={0.5} />
      </div>
    </div>
  </div>
);

// ============================================
// MAIN HOME PAGE
// ============================================
function Home() {
  const { products, categories, loadMoreProducts, searchProducts } = useGameStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    searchProducts(term);
    if (term) {
      setSelectedCategory('');
    }
  };

  const handleCategoryFilter = (categoryName) => {
    setSelectedCategory(categoryName);
    setSearchTerm('');
    searchProducts(categoryName);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    searchProducts('');
  };

  // Colorful category colors
  const categoryColors = [
    { from: '#FF6B6B', to: '#EE5A5A' },
    { from: '#4ECDC4', to: '#3DBDB5' },
    { from: '#45B7D1', to: '#35A7C1' },
    { from: '#96CEB4', to: '#86BEA4' },
    { from: '#DDA0DD', to: '#CD90CD' },
    { from: '#F0E68C', to: '#E0D67C' },
  ];

  return (
    <div className="min-h-screen pb-safe relative overflow-hidden mario-bg">
      {/* Mario Bros Background Decorations */}
      <MarioBgDecorations />

      {/* Floating interactive elements (on top of background) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        <FloatingCoin className="top-40 right-16" delay={0.5} />
        <FloatingCoin className="top-64 left-8" delay={1.5} />
        <FloatingCoin className="top-28 right-1/4" delay={2.5} />
        <Star className="top-48 left-20" delay={0.2} />
        <Star className="top-72 right-32" delay={0.8} />
      </div>

      {/* Main content */}
      <div className="relative z-20 p-4 space-y-6">
        {/* Header */}
        <header className="text-center pt-6 pb-8 page-background-rainbow">
          <RainbowLogo />

          <h1 className="pixel-heading-rainbow text-lg mt-4 mb-2">
            WAW STORE
          </h1>
          <p className="pixel-text text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Topup Game Favorite Kamu!
          </p>
        </header>

        {/* Search */}
        <div className="page-background p-3">
          <div className="relative">
            {/* Search icon - z-10 to stay above input */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <circle cx="10" cy="10" r="7" fill="none" stroke="#1F2937" strokeWidth="2.5"/>
                <line x1="15" y1="15" x2="21" y2="21" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Cari game atau produk..."
              className="pixel-input pl-14"
              aria-label="Pencarian produk"
            />
          </div>
        </div>

        {/* Categories */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="pixel-heading-rainbow text-xs">KATEGORI</h2>
            {(selectedCategory || searchTerm) && (
              <button
                onClick={clearFilters}
                className="pixel-text text-sm bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent font-bold hover:underline"
              >
                Lihat Semua
              </button>
            )}
          </div>
          <div className="flex overflow-x-auto space-x-3 pb-2 scrollbar-hide">
            {categories.map((cat, index) => {
              const colorIndex = index % categoryColors.length;
              const color = categoryColors[colorIndex];
              const isSelected = selectedCategory === cat.name;

              return (
                <button
                  key={cat.id}
                  className={`relative px-4 py-3 whitespace-nowrap transition-all focus:outline-none ${
                    isSelected ? 'scale-105' : 'hover:scale-105'
                  }`}
                  onClick={() => handleCategoryFilter(cat.name)}
                  style={{
                    background: isSelected
                      ? `linear-gradient(135deg, ${color.from}, ${color.to})`
                      : 'rgba(255,255,255,0.95)',
                    border: `4px solid ${isSelected ? color.from : '#1F2937'}`,
                    borderRadius: '8px',
                    boxShadow: isSelected
                      ? `6px 6px 0 0 ${color.to}`
                      : `4px 4px 0 0 #1F2937`
                  }}
                >
                  <span className="font-pixel text-[10px]" style={{ color: isSelected ? 'white' : color.from }}>{cat.name}</span>

                  {/* Shine effect on selected */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Products Grid */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="pixel-heading-rainbow text-xs">
              PRODUK {selectedCategory && `- ${selectedCategory.toUpperCase()}`}
            </h2>
            <span className="pixel-text text-sm bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent font-bold">
              {products.length} items
            </span>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12 page-background">
              <div className="w-24 h-24 mx-auto mb-4 relative">
                <div className="w-full h-full bg-gray-200 border-4 border-black rounded-lg flex items-center justify-center animate-shake">
                  <span className="font-pixel text-3xl">:(</span>
                </div>
                <div className="absolute -top-2 -right-2">
                  <FloatingCoin delay={0} />
                </div>
              </div>
              <p className="pixel-text text-lg bg-gradient-to-r from-gray-500 to-gray-600 bg-clip-text text-transparent">
                Tidak ada produk ditemukan
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <button
                onClick={loadMoreProducts}
                className="pixel-btn pixel-btn-rainbow w-full mt-6"
              >
                LOAD MORE
              </button>
            </>
          )}
        </section>

        {/* Bottom padding for navbar */}
        <div className="h-24"></div>
      </div>
    </div>
  );
}

export default Home;