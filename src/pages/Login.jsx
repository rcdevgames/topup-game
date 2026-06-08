import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { loginSchema } from '../utils/validation';
import Swal from 'sweetalert2';

// ============================================
// MARIO BROS BACKGROUND DECORATIONS
// ============================================

// Mario Pipe decoration
const MarioPipe = ({ className, height = 120, flip = false }) => (
  <div className={`mario-pipe ${className}`} style={{ height, width: height * 0.5, transform: flip ? 'scaleX(-1)' : 'none' }}>
    <div className="absolute w-full h-full" style={{
      background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 25%, #4ADE80 50%, #22C55E 75%, #16A34A 100%)',
      border: '4px solid #1F2937',
      borderRadius: '8px'
    }}>
      <div className="absolute left-1 top-1 bottom-1 w-2 bg-green-300 opacity-50"></div>
    </div>
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[120%] h-6" style={{
      background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 100%)',
      border: '4px solid #1F2937',
      borderRadius: '6px'
    }}></div>
  </div>
);

// Brick Block decoration
const BrickBlock = ({ className }) => <div className={`mario-brick ${className}`}></div>;

// Question Block decoration
const QuestionBlock = ({ className }) => <div className={`mario-question ${className}`}></div>;

// MarioCoin decoration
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
      <path d="M0 100 Q50 20 100 60 Q150 100 200 100 Z" fill="#22C55E" stroke="#1F2937" strokeWidth="4"/>
      <path d="M20 100 Q50 50 80 70 Q110 90 100 100 Z" fill="#16A34A"/>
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
    <MarioCloud className="top-8 left-4 animate-float" scale={0.7} />
    <MarioCloud className="top-16 right-8 animate-float-delayed" scale={0.9} />
    <MarioCloud className="top-32 left-1/3 animate-float-slow" scale={0.5} />

    <MarioPipe className="top-1/3 left-0" height={150} />
    <MarioPipe className="bottom-28 right-4" height={180} flip={true} />
    <MarioPipe className="bottom-32 left-8" height={100} />

    <BrickBlock className="top-24 right-16" />
    <BrickBlock className="top-48 left-20" />
    <BrickBlock className="bottom-40 right-20" />
    <BrickBlock className="bottom-48 left-1/3" />

    <QuestionBlock className="top-36 right-28" />
    <QuestionBlock className="top-56 left-12" />

    <MarioCoin className="top-32 right-1/3" size={28} />
    <MarioCoin className="top-64 left-1/4" size={24} />
    <MarioCoin className="bottom-44 right-1/4" size={32} />

    <MarioHill className="bottom-20 left-0" />
    <MarioHill className="bottom-20 right-0" />

    <MarioGround />
  </div>
);

// Floating Coin component
const FloatingCoin = ({ size = 40, className, delay = 0 }) => (
  <div className={`absolute pointer-events-none ${className}`} style={{ animation: `float ${2 + delay}s ease-in-out ${delay}s infinite` }}>
    <svg width={size} height={size} viewBox="0 0 40 40">
      <defs>
        <linearGradient id="coinGradLogin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="17" fill="url(#coinGradLogin)" stroke="#1F2937" strokeWidth="3"/>
      <text x="20" y="26" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1F2937">$</text>
    </svg>
  </div>
);

// Star decoration
const Star = ({ className, delay = 0 }) => (
  <div className={`absolute pointer-events-none ${className}`} style={{ animation: `sparkle ${1.5}s ease-in-out ${delay}s infinite` }}>
    <svg width="28" height="28" viewBox="0 0 28 28">
      <polygon points="14,2 16,10 24,10 18,15 20,24 14,19 8,24 10,15 4,10 12,10" fill="#FFE66D" stroke="#1F2937" strokeWidth="2"/>
    </svg>
  </div>
);

// Animated Logo
const AnimatedLogo = () => (
  <div className="relative inline-block">
    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-yellow-500 to-green-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
    <div className="relative w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 border-4 border-black rounded-xl shadow-pixel-lg flex items-center justify-center">
      <span className="font-pixel text-3xl text-white" style={{ textShadow: '3px 3px 0 #7F1D1D' }}>W</span>
      <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 border-3 border-black rounded-lg flex items-center justify-center animate-bounce shadow-pixel-sm">
        <span className="font-pixel text-sm text-black">?</span>
      </div>
    </div>
    <Star className="-top-2 -left-4" delay={0} />
    <Star className="top-0 -right-6" delay={0.5} />
  </div>
);

function Login() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (data) => {
    if (data.phone === '08123456789' && data.password === 'password') {
      const userData = {
        name: 'Demo User',
        phone: data.phone,
        password: data.password
      };

      login(userData);
      Swal.fire({
        icon: 'success',
        title: 'Login Berhasil!',
        text: 'Selamat datang!',
        timer: 2000,
        showConfirmButton: false,
        background: 'linear-gradient(135deg, #22C55E, #16A34A)',
        color: '#fff',
      }).then(() => {
        navigate('/');
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Gagal!',
        text: 'Nomor HP atau password salah',
        background: 'linear-gradient(135deg, #EF4444, #DC2626)',
        color: '#fff',
      });
    }
  };

  const handleDemoLogin = () => {
    const userData = {
      name: 'Demo User',
      phone: '08123456789',
      password: 'password'
    };

    login(userData);
    Swal.fire({
      icon: 'success',
      title: 'Demo Login Berhasil!',
      text: 'Selamat datang!',
      timer: 2000,
      showConfirmButton: false,
      background: 'linear-gradient(135deg, #22C55E, #16A34A)',
      color: '#fff',
    }).then(() => {
      navigate('/');
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden mario-bg">
      {/* Mario Bros Background Decorations */}
      <MarioBgDecorations />

      {/* Floating interactive elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        <FloatingCoin size={48} className="top-20 left-10" delay={0} />
        <FloatingCoin size={36} className="top-40 right-16" delay={0.5} />
        <FloatingCoin size={44} className="bottom-40 left-20" delay={1} />
        <FloatingCoin size={32} className="bottom-20 right-10" delay={1.5} />
        <Star className="top-32 left-1/3" delay={0.2} />
        <Star className="top-48 right-1/4" delay={0.7} />
        <Star className="bottom-32 left-1/4" delay={1.2} />
      </div>

      <div className="w-full max-w-md relative z-20">
        {/* Rainbow Border Card */}
        <div className="relative p-1 rounded-2xl" style={{
          background: 'linear-gradient(90deg, #FF6B6B, #FFE66D, #4ECDC4, #45B7D1, #EC4899, #FF6B6B)',
          backgroundSize: '200% 100%',
          animation: 'rainbowSlide 3s linear infinite'
        }}>
          <div className="pixel-card-question p-6 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 text-8xl font-pixel text-black">?</div>
              <div className="absolute bottom-4 left-4 text-6xl font-pixel text-black rotate-45">?</div>
            </div>

            <div className="relative z-10 text-center mb-6">
              <AnimatedLogo />

              <h1 className="pixel-heading-rainbow text-sm mt-4 mb-2">LOGIN</h1>
              <p className="pixel-text text-base bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Masuk ke akun game kamu
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block pixel-text text-sm font-bold mb-2 text-black">NOMOR HP</label>
                <input {...register('phone')} className="pixel-input" placeholder="08XXXXXXXXXX" />
                {errors.phone && (
                  <p className="pixel-text text-sm text-red-500 mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block pixel-text text-sm font-bold mb-2 text-black">PASSWORD</label>
                <input type="password" {...register('password')} className="pixel-input" placeholder="Masukkan password" />
                {errors.password && (
                  <p className="pixel-text text-sm text-red-500 mt-1">{errors.password.message}</p>
                )}
              </div>

              <button type="submit" className="pixel-btn pixel-btn-rainbow w-full">LOGIN</button>
            </form>

            <div className="mt-6 pt-4 border-t-4 border-black">
              <div className="text-center mb-4 p-3 rounded-lg bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-black">
                <p className="pixel-text text-sm text-gray-700">Demo account:</p>
                <p className="font-pixel text-[8px] text-black mt-1">HP: 08123456789 | PASS: password</p>
              </div>

              <button onClick={handleDemoLogin} className="pixel-btn pixel-btn-green w-full">DEMO LOGIN</button>
            </div>

            <div className="mt-4 text-center">
              <button onClick={() => navigate('/')} className="pixel-text text-base bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent hover:underline font-bold">
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;