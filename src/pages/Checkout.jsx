import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useGameStore } from '../store/gameStore';
import { useAuthStore } from '../store/authStore';
import Swal from 'sweetalert2';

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
    <MarioCloud className="top-8 left-4 animate-float" scale={0.6} />
    <MarioCloud className="top-16 right-8 animate-float-delayed" scale={0.8} />
    <MarioCloud className="top-32 left-1/3 animate-float-slow" scale={0.5} />
    <MarioPipe className="top-1/4 left-0" height={130} />
    <MarioPipe className="bottom-24 right-4" height={150} flip={true} />
    <BrickBlock className="top-24 right-16" />
    <BrickBlock className="top-48 left-20" />
    <BrickBlock className="bottom-36 right-20" />
    <QuestionBlock className="top-36 right-28" />
    <QuestionBlock className="top-56 left-12" />
    <MarioCoin className="top-32 right-1/3" size={28} />
    <MarioCoin className="top-64 left-1/4" size={24} />
    <MarioHill className="bottom-20 left-0" />
    <MarioHill className="bottom-20 right-0" />
    <MarioGround />
  </div>
);

// Colorful Coin icon
const CoinIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`inline-block ${className}`}>
    <defs>
      <linearGradient id={`coinGrad${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10" fill={`url(#coinGrad${size})`} stroke="#1F2937" strokeWidth="2"/>
    <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1F2937">$</text>
  </svg>
);

// Back arrow with color
const BackArrow = () => (
  <div className="relative">
    <svg width="32" height="32" viewBox="0 0 32 32">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#EC4899" stroke="#1F2937" strokeWidth="3"/>
      <polygon points="20,8 12,16 20,24" fill="#FFF"/>
    </svg>
    <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
  </div>
);

// Validation schema
const checkoutSchema = yup.object({
  gameAccount: yup.string().required('Akun game wajib dipilih atau diisi'),
  gameZone: yup.string().optional(),
  gameServer: yup.string().optional(),
  whatsapp: yup.string().matches(/^\d{10,13}$/, 'Nomor WhatsApp tidak valid (10-13 digit)').required('Nomor WhatsApp wajib diisi'),
  paymentMethod: yup.string().required('Metode pembayaran wajib dipilih'),
  voucherCode: yup.string().optional(),
});

function Checkout() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, gameAccounts, addTransaction } = useGameStore();
  const { user, isLoggedIn } = useAuthStore();

  const [voucherDiscount, setVoucherDiscount] = useState(0);
  const [voucherApplied, setVoucherApplied] = useState(false);
  const [isCheckingVoucher, setIsCheckingVoucher] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  const product = products.find(p => p.id === parseInt(productId));

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: yupResolver(checkoutSchema),
    defaultValues: {
      gameAccount: '',
      gameZone: '',
      gameServer: '',
      whatsapp: isLoggedIn ? user.phone || '' : '',
      paymentMethod: '',
      voucherCode: '',
    }
  });

  const watchedVoucher = watch('voucherCode');

  useEffect(() => {
    if (isLoggedIn && user.phone) {
      setValue('whatsapp', user.phone);
    }
  }, [isLoggedIn, user.phone, setValue]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="pixel-card p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 border-4 border-black rounded-lg flex items-center justify-center">
            <span className="font-pixel text-2xl">X</span>
          </div>
          <h2 className="pixel-heading-rainbow text-xs mb-2">PRODUK TIDAK DITEMUKAN</h2>
          <p className="pixel-text mb-4">Produk yang Anda cari tidak tersedia</p>
          <button
            onClick={() => navigate('/')}
            className="pixel-btn pixel-btn-green"
          >
            KEMBALI
          </button>
        </div>
      </div>
    );
  }

  const paymentMethods = [
    { id: 'gopay', name: 'GoPay', fee: 0, color: '#00AED9' },
    { id: 'ovo', name: 'OVO', fee: 0, color: '#EE3324' },
    { id: 'dana', name: 'DANA', fee: 0, color: '#0087FF' },
    { id: 'bca', name: 'BCA Virtual Account', fee: 2500, color: '#165794' },
    { id: 'mandiri', name: 'Mandiri Virtual Account', fee: 2500, color: '#D4AF37' },
    { id: 'bni', name: 'BNI Virtual Account', fee: 2500, color: '#0066CC' }
  ];

  const handleVoucherCheck = async () => {
    const voucherCode = watchedVoucher?.trim();
    if (!voucherCode) {
      Swal.fire({
        icon: 'warning',
        title: 'Kode Voucher Kosong',
        text: 'Silakan masukkan kode voucher terlebih dahulu',
      });
      return;
    }

    setIsCheckingVoucher(true);

    setTimeout(() => {
      const validVouchers = {
        'NEWUSER10': { discount: 10, type: 'percentage' },
        'SAVE5K': { discount: 5000, type: 'fixed' },
        'WEEKEND20': { discount: 20, type: 'percentage' }
      };

      if (validVouchers[voucherCode.toUpperCase()]) {
        const voucher = validVouchers[voucherCode.toUpperCase()];
        let discount = 0;

        if (voucher.type === 'percentage') {
          discount = Math.floor((parseInt(product.price) * voucher.discount) / 100);
        } else {
          discount = voucher.discount;
        }

        setVoucherDiscount(discount);
        setVoucherApplied(true);
        Swal.fire({
          icon: 'success',
          title: 'Voucher Valid!',
          text: `Anda mendapat diskon Rp ${discount.toLocaleString('id-ID')}`,
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        setVoucherDiscount(0);
        setVoucherApplied(false);
        Swal.fire({
          icon: 'error',
          title: 'Voucher Tidak Valid',
          text: 'Kode voucher yang Anda masukkan tidak valid',
        });
      }
      setIsCheckingVoucher(false);
    }, 1500);
  };

  const calculateTotal = () => {
    const basePrice = parseInt(product.price);
    const selectedMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);
    const fee = selectedMethod ? selectedMethod.fee : 0;
    return basePrice + fee - voucherDiscount;
  };

  const onSubmit = (data) => {
    const transaction = {
      id: `TRX${Date.now()}`,
      game: product.category,
      productName: product.name,
      amount: calculateTotal().toString(),
      originalAmount: product.price,
      fee: paymentMethods.find(m => m.id === data.paymentMethod)?.fee || 0,
      discount: voucherDiscount,
      voucherCode: voucherApplied ? data.voucherCode : null,
      status: 'pending',
      date: new Date().toISOString(),
      gameAccount: data.gameAccount,
      gameZone: data.gameZone || null,
      gameServer: data.gameServer || null,
      whatsapp: data.whatsapp,
      paymentMethod: data.paymentMethod,
      paymentMethodName: paymentMethods.find(m => m.id === data.paymentMethod)?.name
    };

    addTransaction(transaction);

    Swal.fire({
      icon: 'success',
      title: 'Pesanan Berhasil!',
      text: 'Silakan lakukan pembayaran sesuai petunjuk',
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      navigate(`/transactions/${transaction.id}`);
    });
  };

  return (
    <div className="min-h-screen pb-safe relative overflow-hidden mario-bg">
      {/* Mario Bros Background Decorations */}
      <MarioBgDecorations />

      {/* Header */}
      <header className="flex items-center space-x-4 p-4 page-background-rainbow">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:scale-110 transition-transform"
          aria-label="Kembali"
        >
          <BackArrow />
        </button>
        <div>
          <h1 className="pixel-heading-rainbow text-xs">CHECKOUT</h1>
          <p className="pixel-text text-sm bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Lengkapi data pembelian
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4 relative z-10">
        {/* Product Info */}
        <div className="pixel-card-rainbow p-4">
          <div className="pixel-card-inner p-4">
            <h3 className="pixel-heading-rainbow text-[10px] mb-3">PRODUK</h3>
            <div className="flex items-center space-x-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg"
                style={{ border: '3px solid #1F2937' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=64&h=64&fit=crop&crop=center';
                }}
              />
              <div className="flex-1">
                <h4 className="font-pixel text-[10px] text-black">{product.name}</h4>
                <p className="pixel-text text-sm text-gray-600">{product.category}</p>
                <div className="flex items-center mt-1">
                  <CoinIcon size={20} />
                  <span className="font-pixel text-sm ml-1 bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                    {parseInt(product.price).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Account */}
        <div className="pixel-card p-4">
          <h3 className="pixel-heading-rainbow text-[10px] mb-3">DATA AKUN GAME</h3>

          {gameAccounts.length > 0 && isLoggedIn && (
            <div className="mb-4">
              <label className="block pixel-text text-sm font-bold mb-2 text-black">PILIH AKUN TERSIMPAN</label>
              <select {...register('gameAccount')} className="pixel-input">
                <option value="">-- Pilih akun tersimpan --</option>
                {gameAccounts
                  .filter(acc => acc.game === product.category)
                  .map((account) => (
                    <option key={account.id} value={`${account.gameId} (${account.server})`}>
                      {account.game} - {account.gameId} ({account.server})
                    </option>
                  ))}
              </select>
            </div>
          )}

          <div className="space-y-4">
            <p className="pixel-text text-sm text-gray-600 mb-2">
              {gameAccounts.length > 0 && isLoggedIn ? 'Atau isi manual:' : 'Masukkan data akun game:'}
            </p>

            {product.category === 'Mobile Legends' && (
              <>
                <div>
                  <label className="block pixel-text text-sm font-bold mb-2 text-black">USER ID</label>
                  <input {...register('gameAccount')} className="pixel-input" placeholder="Masukkan User ID" />
                </div>
                <div>
                  <label className="block pixel-text text-sm font-bold mb-2 text-black">ZONE ID</label>
                  <input {...register('gameZone')} className="pixel-input" placeholder="Masukkan Zone ID" />
                </div>
              </>
            )}

            {product.category === 'Free Fire' && (
              <div>
                <label className="block pixel-text text-sm font-bold mb-2 text-black">PLAYER ID</label>
                <input {...register('gameAccount')} className="pixel-input" placeholder="Masukkan Player ID" />
              </div>
            )}

            {product.category === 'PUBG Mobile' && (
              <div>
                <label className="block pixel-text text-sm font-bold mb-2 text-black">PLAYER ID</label>
                <input {...register('gameAccount')} className="pixel-input" placeholder="Masukkan Player ID" />
              </div>
            )}

            {product.category === 'Genshin Impact' && (
              <>
                <div>
                  <label className="block pixel-text text-sm font-bold mb-2 text-black">UID</label>
                  <input {...register('gameAccount')} className="pixel-input" placeholder="Masukkan UID" />
                </div>
                <div>
                  <label className="block pixel-text text-sm font-bold mb-2 text-black">SERVER</label>
                  <select {...register('gameServer')} className="pixel-input">
                    <option value="">Pilih Server</option>
                    <option value="America">America</option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                    <option value="TW_HK_MO">TW, HK, MO</option>
                  </select>
                </div>
              </>
            )}

            {!['Mobile Legends', 'Free Fire', 'PUBG Mobile', 'Genshin Impact'].includes(product.category) && (
              <div>
                <label className="block pixel-text text-sm font-bold mb-2 text-black">ID GAME & SERVER</label>
                <input {...register('gameAccount')} className="pixel-input" placeholder="Contoh: 123456789 (2001)" />
              </div>
            )}

            {errors.gameAccount && (
              <p className="pixel-text text-sm text-red-500">{errors.gameAccount.message}</p>
            )}
          </div>
        </div>

        {/* Voucher */}
        <div className="pixel-card p-4">
          <h3 className="pixel-heading-rainbow text-[10px] mb-3">KODE VOUCHER</h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              {...register('voucherCode')}
              className="pixel-input flex-1"
              placeholder="Masukkan kode voucher"
            />
            <button
              type="button"
              onClick={voucherApplied ? () => {
                setVoucherApplied(false);
                setVoucherDiscount(0);
                setValue('voucherCode', '');
              } : handleVoucherCheck}
              disabled={isCheckingVoucher}
              className={`pixel-btn ${voucherApplied ? 'bg-red-500' : 'pixel-btn-gold'} text-[10px]`}
            >
              {isCheckingVoucher ? '...' : voucherApplied ? 'HAPUS' : 'CEK'}
            </button>
          </div>

          {voucherApplied && (
            <div className="mt-3 p-3 rounded-lg bg-green-100 border-4 border-black flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">V</span>
              </div>
              <span className="pixel-text text-sm text-green-700 font-bold">
                Diskon: Rp {voucherDiscount.toLocaleString('id-ID')}
              </span>
            </div>
          )}

          <div className="mt-2 pixel-text text-xs text-gray-500">
            Demo: NEWUSER10, SAVE5K, WEEKEND20
          </div>
        </div>

        {/* Payment Method */}
        <div className="pixel-card p-4">
          <h3 className="pixel-heading-rainbow text-[10px] mb-3">METODE PEMBAYARAN</h3>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <label
                key={method.id}
                className={`flex items-center p-3 border-4 border-black rounded-lg cursor-pointer transition-all ${
                  selectedPaymentMethod === method.id ? 'scale-[1.02]' : 'hover:scale-[1.01]'
                }`}
                style={{
                  backgroundColor: selectedPaymentMethod === method.id ? `${method.color}20` : '#fff'
                }}
              >
                <input
                  type="radio"
                  {...register('paymentMethod')}
                  value={method.id}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  className="mr-3"
                />
                <div className="w-4 h-4 rounded-full border-2 border-black" style={{ backgroundColor: method.color }}></div>
                <div className="flex-1 ml-3">
                  <span className="font-pixel text-[10px]">{method.name}</span>
                  {method.fee > 0 && (
                    <span className="pixel-text text-sm text-gray-500 ml-2">
                      (+Rp {method.fee.toLocaleString('id-ID')})
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
          {errors.paymentMethod && (
            <p className="pixel-text text-sm text-red-500 mt-2">{errors.paymentMethod.message}</p>
          )}
        </div>

        {/* WhatsApp */}
        <div className="pixel-card p-4">
          <h3 className="pixel-heading-rainbow text-[10px] mb-3">NOMOR WHATSAPP</h3>
          <input {...register('whatsapp')} className="pixel-input" placeholder="08XXXXXXXXXX" />
          {errors.whatsapp && (
            <p className="pixel-text text-sm text-red-500 mt-1">{errors.whatsapp.message}</p>
          )}
          <p className="pixel-text text-xs text-gray-500 mt-1">Notifikasi pembayaran akan dikirim ke nomor ini</p>
        </div>

        {/* Order Summary */}
        <div className="pixel-card-brick p-4">
          <h3 className="pixel-heading text-[10px] mb-3">RINGKASAN</h3>
          <div className="space-y-2 pixel-text">
            <div className="flex justify-between">
              <span>Harga:</span>
              <div className="flex items-center">
                <CoinIcon size={18} />
                <span>{parseInt(product.price).toLocaleString('id-ID')}</span>
              </div>
            </div>
            {selectedPaymentMethod && paymentMethods.find(m => m.id === selectedPaymentMethod)?.fee > 0 && (
              <div className="flex justify-between">
                <span>Biaya Admin:</span>
                <span>Rp {paymentMethods.find(m => m.id === selectedPaymentMethod).fee.toLocaleString('id-ID')}</span>
              </div>
            )}
            {voucherApplied && (
              <div className="flex justify-between text-green-600">
                <span>Diskon:</span>
                <span>-Rp {voucherDiscount.toLocaleString('id-ID')}</span>
              </div>
            )}
            <hr className="border-2 border-black" />
            <div className="flex justify-between font-bold">
              <span className="pixel-heading-rainbow text-[10px]">TOTAL:</span>
              <div className="flex items-center">
                <CoinIcon size={24} />
                <span className="pixel-heading-rainbow text-sm">
                  {calculateTotal().toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="pixel-btn pixel-btn-rainbow w-full text-[12px]">
          BAYAR SEKARANG
        </button>

        <div className="h-24"></div>
      </form>
    </div>
  );
}

export default Checkout;