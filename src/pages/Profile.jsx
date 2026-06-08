import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuthStore } from '../store/authStore';
import { useGameStore } from '../store/gameStore';
import { profileSchema } from '../utils/validation';
import GameAccountForm from '../components/GameAccountForm';
import Swal from 'sweetalert2';

// Colorful User icon
const UserIcon = () => (
  <div className="relative inline-block">
    <svg width="80" height="80" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="userGradProfile" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>
      {/* Background glow */}
      <circle cx="40" cy="40" r="38" fill="url(#userGradProfile)" opacity="0.3"/>
      {/* Main circle */}
      <circle cx="40" cy="40" r="35" fill="url(#userGradProfile)" stroke="#1F2937" strokeWidth="4"/>
      {/* Face */}
      <circle cx="40" cy="32" r="12" fill="#FEF3C7" stroke="#1F2937" strokeWidth="2"/>
      {/* Body */}
      <ellipse cx="40" cy="58" rx="18" ry="12" fill="#FEF3C7" stroke="#1F2937" strokeWidth="2"/>
      {/* Smile */}
      <path d="M36 34 Q40 38 44 34" stroke="#1F2937" strokeWidth="2" fill="none"/>
    </svg>
    {/* Sparkle */}
    <div className="absolute -top-2 -right-2">
      <svg width="24" height="24" viewBox="0 0 24 24">
        <polygon points="12,2 14,9 21,9 15,13 17,21 12,16 7,21 9,13 3,9 10,9" fill="#FFE66D" stroke="#1F2937" strokeWidth="1.5"/>
      </svg>
    </div>
  </div>
);

// Colorful Gamepad icon
const GamepadIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56">
    <defs>
      <linearGradient id="gamepadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#16A34A" />
      </linearGradient>
    </defs>
    <rect x="4" y="14" width="48" height="28" rx="6" fill="url(#gamepadGrad)" stroke="#1F2937" strokeWidth="3"/>
    <circle cx="16" cy="28" r="6" fill="#1F2937"/>
    <rect x="36" y="22" width="10" height="10" rx="2" fill="#DC2626" stroke="#1F2937" strokeWidth="2"/>
    <rect x="42" y="18" width="5" height="5" rx="1" fill="#FACC15" stroke="#1F2937" strokeWidth="1"/>
  </svg>
);

// Floating Coin
const FloatingCoin = ({ size = 24, className, delay = 0 }) => (
  <div className={`absolute pointer-events-none ${className}`} style={{ animation: `float ${2}s ease-in-out ${delay}s infinite` }}>
    <svg width={size} height={size} viewBox="0 0 24 24">
      <defs>
        <linearGradient id="coinGradPF" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#coinGradPF)" stroke="#1F2937" strokeWidth="2"/>
      <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1F2937">$</text>
    </svg>
  </div>
);

// ============================================
// MARIO BROS BACKGROUND DECORATIONS
// ============================================
const MarioPipe = ({ className, height = 120, flip = false }) => (
  <div className={`mario-pipe ${className}`} style={{ height, width: height * 0.5, transform: flip ? 'scaleX(-1)' : 'none' }}>
    <div className="absolute w-full h-full" style={{ background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 25%, #4ADE80 50%, #22C55E 75%, #16A34A 100%)', border: '4px solid #1F2937', borderRadius: '8px' }}>
      <div className="absolute left-1 top-1 bottom-1 w-2 bg-green-300 opacity-50"></div>
    </div>
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[120%] h-6" style={{ background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 100%)', border: '4px solid #1F2937', borderRadius: '6px' }}></div>
  </div>
);
const BrickBlock = ({ className }) => <div className={`mario-brick ${className}`}></div>;
const QuestionBlock = ({ className }) => <div className={`mario-question ${className}`}></div>;
const MarioCoin = ({ className, size = 32 }) => <div className={`mario-coin ${className}`} style={{ width: size, height: size }}></div>;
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
    <div className="w-full h-full" style={{ background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 30px, #92400E 30px, #78350F 100%)', borderTop: '6px solid #1F2937' }}>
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
    <MarioCloud className="top-8 left-8 animate-float" scale={0.7} />
    <MarioCloud className="top-20 right-12 animate-float-delayed" scale={0.9} />
    <MarioCloud className="top-36 left-1/3 animate-float-slow" scale={0.5} />
    <MarioPipe className="top-1/3 left-0" height={140} />
    <MarioPipe className="bottom-28 right-4" height={160} flip={true} />
    <MarioPipe className="bottom-32 left-12" height={100} />
    <BrickBlock className="top-28 right-20" />
    <BrickBlock className="top-52 left-24" />
    <BrickBlock className="bottom-40 right-24" />
    <QuestionBlock className="top-40 right-32" />
    <QuestionBlock className="top-64 left-16" />
    <MarioCoin className="top-36 right-1/3" size={28} />
    <MarioCoin className="top-72 left-1/4" size={24} />
    <MarioHill className="bottom-20 left-0" />
    <MarioHill className="bottom-20 right-0" />
    <MarioGround />
  </div>
);

function Profile() {
  const { user, updateUser, logout } = useAuthStore();
  const { gameAccounts, addGameAccount, updateGameAccount, deleteGameAccount } = useGameStore();
  const [editingAccount, setEditingAccount] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user.name || '',
      phone: user.phone || '',
      password: ''
    },
  });

  const onSubmit = (data) => {
    const updateData = { ...data };
    if (!updateData.password) {
      delete updateData.password;
    }

    updateUser(updateData);
    Swal.fire({
      icon: 'success',
      title: 'Profil Diperbarui!',
      text: 'Data profil berhasil disimpan',
      timer: 2000,
      showConfirmButton: false,
      background: 'linear-gradient(135deg, #22C55E, #16A34A)',
      color: '#fff',
    });
  };

  const handleAddAccount = (data) => {
    addGameAccount(data);
    setShowAddForm(false);
    Swal.fire({
      icon: 'success',
      title: 'Akun Game Ditambahkan!',
      timer: 2000,
      showConfirmButton: false,
      background: 'linear-gradient(135deg, #22C55E, #16A34A)',
      color: '#fff',
    });
  };

  const handleEditAccount = (data) => {
    updateGameAccount(editingAccount.id, { ...data, id: editingAccount.id });
    setEditingAccount(null);
    Swal.fire({
      icon: 'success',
      title: 'Akun Game Diperbarui!',
      timer: 2000,
      showConfirmButton: false,
      background: 'linear-gradient(135deg, #22C55E, #16A34A)',
      color: '#fff',
    });
  };

  const handleDeleteAccount = (id) => {
    Swal.fire({
      title: 'Hapus Akun Game?',
      text: 'Akun game akan dihapus permanen',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteGameAccount(id);
        Swal.fire({
          icon: 'success',
          title: 'Akun Game Dihapus!',
          timer: 2000,
          showConfirmButton: false,
          background: 'linear-gradient(135deg, #22C55E, #16A34A)',
          color: '#fff',
        });
      }
    });
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Keluar dari Akun?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Ya, Keluar',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        logout();
        Swal.fire({
          icon: 'success',
          title: 'Berhasil Keluar!',
          timer: 1500,
          showConfirmButton: false,
          background: 'linear-gradient(135deg, #22C55E, #16A34A)',
          color: '#fff',
        });
      }
    });
  };

  // Colorful account card colors
  const accountColors = [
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

      {/* Floating interactive elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        <FloatingCoin size={32} className="top-40 left-8" delay={0} />
        <FloatingCoin size={28} className="top-60 right-12" delay={1} />
      </div>

      <div className="relative z-20 p-4 space-y-6">
        {/* Header */}
        <header className="py-6 page-background-rainbow text-center">
          <div className="relative inline-block mb-4">
            <UserIcon />
            <FloatingCoin size={20} className="-top-2 -left-4" delay={0.5} />
          </div>
          <h1 className="pixel-heading-rainbow text-sm mb-2">PROFILE</h1>
          <p className="pixel-text text-base bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Kelola akun dan game kamu
          </p>
        </header>

        {/* User Info Form */}
        <section>
          <form onSubmit={handleSubmit(onSubmit)} className="pixel-card p-4 space-y-4">
            <h2 className="pixel-heading-rainbow text-[10px] mb-4">INFORMASI PRIBADI</h2>

            <div>
              <label className="block pixel-text text-sm font-bold mb-2 text-black">NAMA LENGKAP</label>
              <input {...register('name')} className="pixel-input" placeholder="Masukkan nama lengkap" />
              {errors.name && (
                <p className="pixel-text text-sm text-red-500 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block pixel-text text-sm font-bold mb-2 text-black">NOMOR HP</label>
              <input {...register('phone')} className="pixel-input" placeholder="08XXXXXXXXXX" />
              {errors.phone && (
                <p className="pixel-text text-sm text-red-500 mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label className="block pixel-text text-sm font-bold mb-2 text-black">GANTI PASSWORD</label>
              <input type="password" {...register('password')} className="pixel-input" placeholder="Kosongkan jika tidak diubah" />
              {errors.password && (
                <p className="pixel-text text-sm text-red-500 mt-1">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="pixel-btn pixel-btn-rainbow w-full">
              SIMPAN
            </button>
          </form>
        </section>

        {/* Game Accounts CRUD */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="pixel-heading-rainbow text-[10px]">
              AKUN GAME ({gameAccounts.length})
            </h2>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className={`pixel-btn ${showAddForm ? 'pixel-btn-green' : 'pixel-btn-gold'} text-[10px]`}
            >
              {showAddForm ? 'BATAL' : '+ TAMBAH'}
            </button>
          </div>

          {/* Add Form */}
          {showAddForm && (
            <div className="mb-4">
              <GameAccountForm onSubmit={handleAddAccount} />
            </div>
          )}

          {/* Edit Form */}
          {editingAccount && (
            <div className="mb-4">
              <GameAccountForm onSubmit={handleEditAccount} initialData={editingAccount} isEdit={true} />
              <button onClick={() => setEditingAccount(null)} className="pixel-btn pixel-btn-green mt-2 w-full text-[10px]">
                BATAL EDIT
              </button>
            </div>
          )}

          {/* Game Accounts List */}
          {gameAccounts.length === 0 ? (
            <div className="pixel-card p-8 text-center relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 text-6xl font-pixel text-black">?</div>
              </div>

              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  <GamepadIcon />
                </div>
                <p className="pixel-text text-lg bg-gradient-to-r from-gray-500 to-gray-600 bg-clip-text text-transparent">
                  Belum ada akun game tersimpan
                </p>
                <p className="pixel-text text-sm text-gray-500 mt-2">
                  Tambahkan akun game untuk checkout lebih cepat!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {gameAccounts.map((account, index) => {
                const colorIndex = index % accountColors.length;
                const color = accountColors[colorIndex];

                return (
                  <div key={account.id} className="relative group">
                    {/* Color glow on hover */}
                    <div
                      className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-50 blur transition-opacity duration-300"
                      style={{ background: `linear-gradient(135deg, ${color.from}, ${color.to})` }}
                    ></div>

                    <div className="relative pixel-card p-4">
                      {/* Color bar */}
                      <div
                        className="absolute top-0 left-0 right-0 h-1 rounded-t-lg"
                        style={{ background: `linear-gradient(90deg, ${color.from}, ${color.to})` }}
                      ></div>

                      <div className="flex justify-between items-start mt-1">
                        <div className="flex-1">
                          <h3 className="font-pixel text-[10px]" style={{ color: color.to }}>{account.game}</h3>
                          <p className="pixel-text text-sm text-gray-600">ID: {account.gameId}</p>
                          <p className="pixel-text text-sm text-gray-600">Server: {account.server}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => setEditingAccount(account)}
                            className="pixel-btn text-[8px] px-3 py-2"
                          >
                            EDIT
                          </button>
                          <button
                            onClick={() => handleDeleteAccount(account.id)}
                            className="pixel-btn bg-red-500 text-[8px] px-3 py-2"
                          >
                            HAPUS
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Logout Button */}
        <section>
          <button onClick={handleLogout} className="pixel-btn bg-red-500 w-full text-[10px]">
            KELUAR
          </button>
        </section>

        <div className="h-24"></div>
      </div>
    </div>
  );
}

export default Profile;