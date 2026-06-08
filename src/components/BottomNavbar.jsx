import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

// Colorful SVG Icons
const HomeIcon = ({ active, color }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" className="mb-1 transition-transform hover:scale-110">
    <defs>
      <linearGradient id={`homeGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={active ? '#4ADE80' : color} />
        <stop offset="100%" stopColor={active ? '#22C55E' : '#6B7280'} />
      </linearGradient>
    </defs>
    {/* Roof */}
    <polygon points="14,2 2,14 26,14" fill={`url(#homeGrad-${color})`} stroke="#1F2937" strokeWidth="2"/>
    {/* House body */}
    <rect x="4" y="14" width="20" height="12" fill={`url(#homeGrad-${color})`} stroke="#1F2937" strokeWidth="2"/>
    {/* Door */}
    <rect x="11" y="18" width="6" height="8" fill="#92400E" stroke="#1F2937" strokeWidth="1"/>
    {/* Window */}
    <rect x="6" y="16" width="4" height="4" fill="#7DD3FC" stroke="#1F2937" strokeWidth="1"/>
  </svg>
);

const ReceiptIcon = ({ active, color }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" className="mb-1 transition-transform hover:scale-110">
    <defs>
      <linearGradient id={`receiptGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={active ? '#60A5FA' : color} />
        <stop offset="100%" stopColor={active ? '#3B82F6' : '#6B7280'} />
      </linearGradient>
    </defs>
    <rect x="4" y="2" width="20" height="24" rx="2" fill={`url(#receiptGrad-${color})`} stroke="#1F2937" strokeWidth="2"/>
    {/* Dashed top */}
    <line x1="4" y1="6" x2="24" y2="6" stroke="#1F2937" strokeWidth="2" strokeDasharray="3,2"/>
    {/* Lines */}
    <rect x="8" y="10" width="12" height="2" fill="#1F2937"/>
    <rect x="8" y="14" width="10" height="2" fill="#1F2937"/>
    <rect x="8" y="18" width="12" height="2" fill="#1F2937"/>
    <rect x="8" y="22" width="8" height="2" fill="#1F2937"/>
  </svg>
);

const UserIcon = ({ active, color }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" className="mb-1 transition-transform hover:scale-110">
    <defs>
      <linearGradient id={`userGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={active ? '#F472B6' : color} />
        <stop offset="100%" stopColor={active ? '#EC4899' : '#6B7280'} />
      </linearGradient>
    </defs>
    {/* Head */}
    <circle cx="14" cy="8" r="6" fill={`url(#userGrad-${color})`} stroke="#1F2937" strokeWidth="2"/>
    {/* Body */}
    <ellipse cx="14" cy="22" rx="9" ry="5" fill={`url(#userGrad-${color})`} stroke="#1F2937" strokeWidth="2"/>
  </svg>
);

function BottomNavbar() {
  const location = useLocation();
  const { isLoggedIn } = useAuthStore();

  const menus = [
    { path: '/', label: 'HOME', icon: HomeIcon, color: '#F97316', requiresAuth: false },
    { path: '/transactions', label: 'TRANS', icon: ReceiptIcon, color: '#3B82F6', requiresAuth: true },
    { path: '/profile', label: 'PROFILE', icon: UserIcon, color: '#EC4899', requiresAuth: true },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'linear-gradient(180deg, #7C3AED 0%, #6D28D9 8px, #22C55E 8px, #16A34A 100%)',
        borderTop: '4px solid #1F2937',
        boxShadow: '0 -4px 20px rgba(124, 58, 237, 0.4)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)'
      }}
    >
      {/* Floating orbs decoration */}
      <div className="absolute -top-2 left-1/4 w-4 h-4 bg-pink-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0s' }}></div>
      <div className="absolute -top-3 left-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.3s' }}></div>
      <div className="absolute -top-2 right-1/4 w-4 h-4 bg-blue-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.6s' }}></div>

      <div className="flex justify-around py-3 max-w-lg mx-auto">
        {menus.map(({ path, label, icon: Icon, color, requiresAuth }) => {
          const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

          if (requiresAuth && !isLoggedIn) {
            return (
              <Link
                key={path}
                to="/login"
                className="flex flex-col items-center p-2 transition-transform hover:scale-110"
                aria-label={label}
              >
                <Icon active={false} color={color} />
                <span
                  className="text-[10px] font-pixel text-white mt-1"
                  style={{ textShadow: '2px 2px 0 #1F2937' }}
                >
                  {label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center p-2 transition-all duration-300 ${
                isActive ? 'scale-110' : 'hover:scale-105'
              }`}
              aria-label={label}
            >
              {/* Active indicator bubble */}
              {isActive && (
                <div
                  className="absolute -top-1 w-8 h-2 bg-white rounded-full animate-pulse"
                ></div>
              )}

              <Icon active={isActive} color={color} />
              <span
                className={`text-[10px] font-pixel mt-1 ${
                  isActive ? 'text-yellow-300' : 'text-white'
                }`}
                style={{
                  textShadow: isActive
                    ? '0 0 10px #FACC15, 2px 2px 0 #1F2937'
                    : '2px 2px 0 #1F2937'
                }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNavbar;