import { useNavigate } from 'react-router-dom';

// Colorful Coin SVG
const CoinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className="inline-block">
    <defs>
      <linearGradient id="coinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
    </defs>
    <circle cx="10" cy="10" r="8" fill="url(#coinGrad)" stroke="#1F2937" strokeWidth="2"/>
    <text x="10" y="14" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1F2937">$</text>
  </svg>
);

// Animated Status Icons
const StatusIcon = ({ status }) => {
  if (status === 'success') {
    return (
      <div className="relative">
        <svg width="20" height="20" viewBox="0 0 20 20" className="animate-glow">
          <rect x="2" y="2" width="16" height="16" rx="4" fill="#22C55E" stroke="#1F2937" strokeWidth="2"/>
          <path d="M5 10 L8 13 L15 6" stroke="#FFF" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
      </div>
    );
  }
  if (status === 'pending') {
    return (
      <div className="relative">
        <svg width="20" height="20" viewBox="0 0 20 20">
          <rect x="2" y="2" width="16" height="16" rx="4" fill="#FACC15" stroke="#1F2937" strokeWidth="2"/>
          <text x="10" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1F2937">...</text>
        </svg>
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
      </div>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20">
      <rect x="2" y="2" width="16" height="16" rx="4" fill="#EF4444" stroke="#1F2937" strokeWidth="2"/>
      <text x="10" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFF">X</text>
    </svg>
  );
};

// Arrow icon
const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" className="group-hover:translate-x-1 transition-transform">
    <rect x="2" y="2" width="16" height="16" rx="4" fill="#EC4899" stroke="#1F2937" strokeWidth="2"/>
    <polygon points="8,5 14,10 8,15" fill="#FFF"/>
  </svg>
);

function TransactionCard({ transaction }) {
  const navigate = useNavigate();

  const statusText = {
    success: 'SUCCESS',
    pending: 'PENDING',
    failed: 'FAILED',
  };

  const statusColors = {
    success: { bg: 'from-green-400 to-green-600', text: '#22C55E' },
    pending: { bg: 'from-yellow-400 to-yellow-600', text: '#FACC15' },
    failed: { bg: 'from-red-400 to-red-600', text: '#EF4444' },
  };

  const statusColor = statusColors[transaction.status] || statusColors.pending;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleCardClick = () => {
    navigate(`/transactions/${transaction.id}`);
  };

  return (
    <div className="relative group">
      {/* Rainbow glow on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-70 blur-sm transition-opacity duration-300"></div>

      <div
        className="relative pixel-card p-4 cursor-pointer group-hover:-translate-y-1 transition-all duration-300"
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick();
          }
        }}
        aria-label={`Lihat detail transaksi ${transaction.id}`}
      >
        {/* Top color bar */}
        <div className={`absolute top-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r ${statusColor.bg}`}></div>

        <div className="flex justify-between items-start mb-3 mt-1">
          <h3 className="font-pixel text-[10px] text-black">{transaction.game}</h3>
          <div className="flex items-center gap-2">
            <StatusIcon status={transaction.status} />
            <span
              className="font-pixel text-[8px] px-2 py-1 rounded-full text-white"
              style={{ backgroundColor: statusColor.text }}
            >
              {statusText[transaction.status]}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="pixel-text text-sm text-gray-600">
            <span className="font-bold">ID:</span> {transaction.id}
          </p>
          <p className="pixel-text text-sm text-gray-600">
            <span className="font-bold">Date:</span> {formatDate(transaction.date)}
          </p>
          <p className="pixel-text text-sm text-gray-600">
            <span className="font-bold">Product:</span> {transaction.productName}
          </p>
        </div>

        {/* Amount section with colorful background */}
        <div
          className="flex items-center justify-between mt-3 pt-3 rounded-lg px-2"
          style={{ background: `${statusColor.text}15` }}
        >
          <span className="pixel-text text-sm text-gray-600">Total:</span>
          <div className="flex items-center">
            <CoinIcon size={24} />
            <span className="font-pixel text-sm ml-1" style={{ color: statusColor.text }}>
              {parseInt(transaction.amount).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Arrow indicator */}
        <div className="flex justify-end mt-2">
          <ArrowIcon />
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;