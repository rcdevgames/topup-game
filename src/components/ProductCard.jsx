import { useNavigate } from 'react-router-dom';

// Colorful Coin SVG with animation
const CoinIcon = ({ size = 24, className = '' }) => (
  <div className={`inline-flex items-center justify-center ${className}`}>
    <svg width={size} height={size} viewBox="0 0 24 24" className="animate-spin-slow">
      <defs>
        <linearGradient id={`coinGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#coinGrad-${size})`} stroke="#1F2937" strokeWidth="2"/>
      <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1F2937">$</text>
    </svg>
  </div>
);

// Star decoration
const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" className="animate-sparkle">
    <polygon
      points="10,2 12,8 18,8 13,12 15,18 10,14 5,18 7,12 2,8 8,8"
      fill="#FFE66D"
      stroke="#1F2937"
      strokeWidth="1.5"
    />
  </svg>
);

// Local fallback image (game controller icon)
const FallbackImage = ({ className }) => (
  <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 ${className}`}>
    <svg width="64" height="64" viewBox="0 0 64 64">
      <rect x="8" y="20" width="48" height="28" rx="6" fill="#DC2626" stroke="#1F2937" strokeWidth="4"/>
      <circle cx="20" cy="34" r="7" fill="#1F2937"/>
      <rect x="42" y="28" width="12" height="12" rx="3" fill="#FACC15" stroke="#1F2937" strokeWidth="3"/>
      <rect x="50" y="22" width="6" height="6" rx="1" fill="#22C55E" stroke="#1F2937" strokeWidth="2"/>
    </svg>
  </div>
);

function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleBuy = () => {
    navigate(`/checkout/${product.id}`);
  };

  // Generate random color for card accent
  const cardColors = [
    { from: '#FF6B6B', to: '#EE5A5A' },
    { from: '#4ECDC4', to: '#3DBDB5' },
    { from: '#45B7D1', to: '#35A7C1' },
    { from: '#96CEB4', to: '#86BEA4' },
    { from: '#DDA0DD', to: '#CD90CD' },
    { from: '#F0E68C', to: '#E0D67C' },
  ];

  const colorIndex = product.id % cardColors.length;
  const accentColor = cardColors[colorIndex];

  return (
    <div className="relative group">
      {/* Rainbow border on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>

      <div
        className="relative pixel-card p-3 h-full flex flex-col hover-lift cursor-pointer"
        onClick={handleBuy}
      >
        {/* Colorful top accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-2 rounded-t-lg"
          style={{ background: `linear-gradient(90deg, ${accentColor.from}, ${accentColor.to})` }}
        ></div>

        {/* Product Image */}
        <div className="relative mb-3 mt-1 overflow-hidden rounded-lg" style={{ height: '112px', border: '3px solid #1F2937' }}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="absolute inset-0 hidden">
            <FallbackImage className="w-full h-full rounded-none" />
          </div>
          {/* Show fallback immediately if no image */}
          {!product.image && (
            <FallbackImage className="w-full h-full rounded-none" />
          )}

          {/* Floating coin decoration */}
          <div className="absolute -top-2 -right-2">
            <div className="relative">
              <CoinIcon size={28} />
              <div className="absolute -top-1 -right-1 animate-ping">
                <StarIcon />
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="font-pixel text-[9px] text-black mb-1 leading-relaxed line-clamp-2">
            {product.name}
          </h3>
          <p className="pixel-text text-sm text-gray-600 mb-2 line-clamp-2 flex-1">
            {product.description}
          </p>

          {/* Colorful price badge */}
          <div
            className="inline-flex items-center self-start px-3 py-1 rounded-full mb-2"
            style={{ background: `linear-gradient(135deg, ${accentColor.from}20, ${accentColor.to}20)`, border: `2px solid ${accentColor.from}` }}
          >
            <CoinIcon size={18} />
            <span className="font-pixel text-[10px] ml-1" style={{ color: accentColor.to }}>
              {parseInt(product.price).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleBuy();
          }}
          className="pixel-btn w-full mt-auto text-[9px] group-hover:pixel-btn-gold transition-all"
          aria-label={`Beli ${product.name}`}
        >
          <span className="flex items-center justify-center gap-2">
            BELI
            <svg width="12" height="12" viewBox="0 0 12 12" className="group-hover:translate-x-1 transition-transform">
              <polygon points="2,0 12,6 2,12" fill="currentColor"/>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;