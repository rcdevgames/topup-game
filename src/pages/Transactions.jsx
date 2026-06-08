import { useGameStore } from '../store/gameStore';
import TransactionCard from '../components/TransactionCard';

// ============================================
// MARIO BROS BACKGROUND DECORATIONS
// ============================================

const MarioPipe = ({ className, height = 120, flip = false }) => (
  <div className={`mario-pipe ${className}`} style={{ height, width: height * 0.5, transform: flip ? 'scaleX(-1)' : 'none' }}>
    <div className="absolute w-full h-full" style={{
      background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 25%, #4ADE80 50%, #22C55E 75%, #16A34A 100%)',
      border: '4px solid #1F2937', borderRadius: '8px'
    }}>
      <div className="absolute left-1 top-1 bottom-1 w-2 bg-green-300 opacity-50"></div>
    </div>
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[120%] h-6" style={{
      background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 100%)',
      border: '4px solid #1F2937', borderRadius: '6px'
    }}></div>
  </div>
);

const BrickBlock = ({ className }) => <div className={`mario-brick ${className}`}></div>;
const QuestionBlock = ({ className }) => <div className={`mario-question ${className}`}></div>;
const MarioCoin = ({ className, size = 32 }) => (
  <div className={`mario-coin ${className}`} style={{ width: size, height: size }}></div>
);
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
const MarioHill = ({ className }) => (
  <div className={`mario-hill ${className}`}>
    <svg width="200" height="100" viewBox="0 0 200 100">
      <path d="M0 100 Q50 20 100 60 Q150 100 200 100 Z" fill="#22C55E" stroke="#1F2937" strokeWidth="4"/>
      <path d="M20 100 Q50 50 80 70 Q110 90 100 100 Z" fill="#16A34A"/>
    </svg>
  </div>
);
const MarioGround = () => (
  <div className="fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-0">
    <div className="w-full h-full" style={{
      background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 30px, #92400E 30px, #78350F 100%)',
      borderTop: '6px solid #1F2937'
    }}>
      <div className="absolute top-0 left-0 w-full h-6 overflow-hidden">
        <svg width="200%" height="20" className="absolute top-0 left-0">
          <path d="M0 20 L10 5 L20 20 M30 20 L40 8 L50 20 M60 20 L70 3 L80 20 M100 20 L110 6 L120 20" stroke="#16A34A" strokeWidth="3" fill="none"/>
        </svg>
      </div>
    </div>
  </div>
);

const MarioBgDecorations = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <MarioCloud className="top-8 left-8 animate-float" scale={0.6} />
    <MarioCloud className="top-20 right-12 animate-float-delayed" scale={0.8} />
    <MarioCloud className="top-40 left-1/4 animate-float-slow" scale={0.5} />

    <MarioPipe className="top-1/3 left-0" height={140} />
    <MarioPipe className="bottom-28 right-4" height={160} flip={true} />

    <BrickBlock className="top-28 right-16" />
    <BrickBlock className="top-52 left-20" />
    <BrickBlock className="bottom-36 right-24" />
    <BrickBlock className="bottom-44 left-1/3" />

    <QuestionBlock className="top-40 right-32" />
    <QuestionBlock className="top-60 left-12" />

    <MarioCoin className="top-36 right-1/3" size={28} />
    <MarioCoin className="top-68 left-1/4" size={24} />

    <MarioHill className="bottom-20 left-0" />
    <MarioHill className="bottom-20 right-0" />

    <MarioGround />
  </div>
);

// Animated Coin icon
const CoinIcon = ({ className }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" className={className}>
    <defs>
      <linearGradient id="coinGrad48" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="20" fill="url(#coinGrad48)" stroke="#1F2937" strokeWidth="4"/>
    <text x="24" y="30" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1F2937">$</text>
  </svg>
);

const Star = ({ className, delay = 0 }) => (
  <div className={`absolute pointer-events-none ${className}`} style={{ animation: `sparkle ${1.5}s ease-in-out ${delay}s infinite` }}>
    <svg width="32" height="32" viewBox="0 0 32 32">
      <polygon points="16,2 19,11 28,11 21,17 24,27 16,21 8,27 11,17 4,11 13,11" fill="#FFE66D" stroke="#1F2937" strokeWidth="2"/>
    </svg>
  </div>
);

const QuestionBlockLarge = ({ className }) => (
  <div className={`w-20 h-20 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 border-4 border-black rounded-lg flex items-center justify-center shadow-pixel-lg ${className}`}>
    <span className="font-pixel text-4xl text-black animate-pulse">?</span>
  </div>
);

const SpinningCoin = () => (
  <div className="relative">
    <div className="animate-spin-slow"><CoinIcon className="" /></div>
    <div className="absolute -top-2 -right-2 animate-bounce"><Star /></div>
  </div>
);

const FloatingCoin = ({ className, delay = 0 }) => (
  <div className={`absolute pointer-events-none ${className}`} style={{ animation: `float ${2}s ease-in-out ${delay}s infinite` }}>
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

function Transactions() {
  const { transactions, loadMoreTransactions } = useGameStore();

  return (
    <div className="min-h-screen pb-safe relative overflow-hidden mario-bg">
      <MarioBgDecorations />

      {/* Floating interactive elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        <FloatingCoin className="top-32 left-8" delay={0} />
        <FloatingCoin className="top-48 right-12" delay={0.5} />
        <FloatingCoin className="top-24 right-1/3" delay={1} />
        <Star className="top-32 left-8" delay={0} />
        <Star className="top-48 right-12" delay={0.5} />
        <Star className="top-24 right-1/3" delay={1} />
      </div>

      <div className="relative z-20 p-4 space-y-6">
        <header className="py-6 page-background-rainbow text-center">
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-xl opacity-50"></div>
            <div className="relative w-20 h-20 mx-auto">
              <svg width="80" height="80" viewBox="0 0 80 80">
                <rect x="8" y="4" width="64" height="72" rx="4" fill="#45B7D1" stroke="#1F2937" strokeWidth="4"/>
                <line x1="16" y1="20" x2="64" y2="20" stroke="#1F2937" strokeWidth="4"/>
                <line x1="16" y1="32" x2="56" y2="32" stroke="#1F2937" strokeWidth="4"/>
                <line x1="16" y1="44" x2="64" y2="44" stroke="#1F2937" strokeWidth="4"/>
                <line x1="16" y1="56" x2="48" y2="56" stroke="#1F2937" strokeWidth="4"/>
              </svg>
            </div>
            <div className="absolute -top-2 -right-2"><Star delay={0} /></div>
          </div>

          <h1 className="pixel-heading-rainbow text-sm mb-2">TRANSAKSI</h1>
          <p className="pixel-text text-base bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Riwayat topup game kamu
          </p>
        </header>

        {transactions.length === 0 ? (
          <div className="text-center py-12 page-background-rainbow">
            <div className="relative inline-block mb-6">
              <SpinningCoin />
              <div className="absolute -top-4 -left-4">
                <QuestionBlockLarge className="w-12 h-12 text-2xl" />
              </div>
              <div className="absolute -bottom-2 -right-4">
                <QuestionBlockLarge className="w-10 h-10 text-xl" />
              </div>
            </div>

            <h3 className="pixel-heading-rainbow text-xs mb-2">BELUM ADA TRANSAKSI</h3>
            <p className="pixel-text text-base bg-gradient-to-r from-gray-500 to-gray-600 bg-clip-text text-transparent">
              Topup game pertama kamu belum ada di sini
            </p>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-black inline-block">
              <p className="pixel-text text-sm text-gray-700">
                Coba login dan buat transaksi untuk melihat history
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {transactions.map((tx) => (
                <TransactionCard key={tx.id} transaction={tx} />
              ))}
            </div>

            <button onClick={loadMoreTransactions} className="pixel-btn pixel-btn-rainbow w-full mt-6">
              LOAD MORE
            </button>
          </>
        )}

        <div className="h-24"></div>
      </div>
    </div>
  );
}

export default Transactions;