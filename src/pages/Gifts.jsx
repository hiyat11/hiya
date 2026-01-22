import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Category.css';
import '../styles/Gifts.css';
import '../styles/Coupons.css';

function Gifts() {
  const navigate = useNavigate();
  const [openedGifts, setOpenedGifts] = useState({});
  const [passwordInputs, setPasswordInputs] = useState({});
  const [selectedGiftId, setSelectedGiftId] = useState(null);
  const [passwordError, setPasswordError] = useState('');
  const [showCouponsGift, setShowCouponsGift] = useState(null);
  const [showSpotifyGift, setShowSpotifyGift] = useState(null);
  const [redeemedCoupons, setRedeemedCoupons] = useState({});

  const couponsGift1 = [
    { id: 'C1', title: 'Coupon 1', description: 'A special treat awaits you!', emoji: '🎟️', valid: 'No expiry', fileBase: 'c1' },
    { id: 'C2', title: 'Coupon 2', description: 'Redeem for a memorable experience.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c2' },
    { id: 'C3', title: 'Coupon 3', description: 'Something wonderful just for you.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c3' },
    { id: 'C4', title: 'Coupon 4', description: 'A delightful surprise in store.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c4' },
    { id: 'C5', title: 'Coupon 5', description: 'Unlock a sweet moment together.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c5' },
  ];

  const couponsGift5 = [
    { id: 'C6', title: 'Coupon 6', description: 'A gift of joy and laughter.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c6' },
    { id: 'C7', title: 'Coupon 7', description: 'Make a wish and redeem!', emoji: '🎟️', valid: 'No expiry', fileBase: 'c7' },
    { id: 'C8', title: 'Coupon 8', description: 'A precious time crafted for you.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c8' },
    { id: 'C9', title: 'Coupon 9', description: 'Enjoy this special perk anytime.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c9' },
    { id: 'C10', title: 'Coupon 10', description: 'A token of love and care.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c10' },
  ];

  const couponsGift6 = [
    { id: 'C11', title: 'Coupon 11', description: 'Redeem for a heartfelt gesture.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c11' },
    { id: 'C12', title: 'Coupon 12', description: 'An adventure waiting to happen.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c12' },
    { id: 'C13', title: 'Coupon 13', description: 'Lucky number 13 brings joy!', emoji: '🎟️', valid: 'No expiry', fileBase: 'c13' },
    { id: 'C14', title: 'Coupon 14', description: 'A beautiful moment reserved for you.', emoji: '🎟️', valid: 'No expiry', fileBase: 'c14' },
    { id: 'C15', title: 'Coupon 15', description: 'The final treat, full of love!', emoji: '🎟️', valid: 'No expiry', fileBase: 'c15' },
  ];

  const spotifyBarcodesGift8 = [
    { id: 'S1', title: 'Song 1', fileBase: 's1' },
    { id: 'S2', title: 'Song 2', fileBase: 's2' },
    { id: 'S3', title: 'Song 3', fileBase: 's3' },
    { id: 'S4', title: 'Song 4', fileBase: 's4' },
    { id: 'S5', title: 'Song 5', fileBase: 's5' },
  ];

  const getCouponsForGift = (giftId) => {
    if (giftId === 1) return couponsGift1;
    if (giftId === 5) return couponsGift5;
    if (giftId === 6) return couponsGift6;
    return [];
  };

  const getSpotifyForGift = (giftId) => {
    if (giftId === 8) return spotifyBarcodesGift8;
    return [];
  };

  const gifts = [
    {
      id: 1,
      title: 'Gift 1',
      color: '#FF6B9D',
      password: '080824',
      hint: 'First time I said I love you DDMMYY',
      message: '💝 A gift wrapped with love and gratitude for you!'
    },
    {
      id: 2,
      title: 'Gift 2',
      color: '#FFA07A',
      password: '110807',
      hint: 'My Birthday date DDMMYY',
      message: '🤷‍♂️ This box is on vacation. Try again later!'
    },
    {
      id: 3,
      title: 'Gift 3',
      color: '#FFD700',
      password: '220124',
      hint: 'Our special date DDMMYY',
      message: '⏳ Currently buffering… 99% forever.'
    },
    {
      id: 4,
      title: 'Gift 4',
      color: '#87CEEB',
      password: '071024',
      hint: 'Official Anniversary date DDMMYY',
      message: '📦 This gift is empty for now!'
    },
    {
      id: 5,
      title: 'Gift 5',
      color: '#DDA0DD',
      password: 'pink turtleneck',
      hint: 'First date outfit color and type',
      message: '🌸 Plum purple love and endless appreciation!'
    },
    {
      id: 6,
      title: 'Gift 6',
      color: '#FF69B4',
      password: 'Ganesh udyaan',
      hint: 'Favorite place',
      message: '😊 Happiness wrapped in a beautiful package just for you!'
    },
    {
      id: 7,
      title: 'Gift 7',
      color: '#20B2AA',
      password: '080706',
      hint: 'My password',
      message: '🚧 Nothing inside yet—coming soon!'
    },
    {
      id: 8,
      title: 'Gift 8',
      color: '#FF8C00',
      password: 'Bubbly',
      hint: 'First chocolate you gave me',
      message: '🎊 Cherish every moment and memory we share together!'
    }
  ];

  const toggleGift = (id) => {
    if (openedGifts[id]) {
      setOpenedGifts(prev => ({
        ...prev,
        [id]: false
      }));
      setPasswordInputs(prev => ({
        ...prev,
        [id]: ''
      }));
    } else {
      setSelectedGiftId(id);
      setPasswordError('');
    }
  };

  const handlePasswordSubmit = (id) => {
    const gift = gifts.find(g => g.id === id);
    const inputPassword = passwordInputs[id] || '';

    if (inputPassword === gift.password) {
      setOpenedGifts(prev => ({
        ...prev,
        [id]: true
      }));
      setSelectedGiftId(null);
      setPasswordInputs(prev => ({
        ...prev,
        [id]: ''
      }));
      setPasswordError('');
      // Optionally auto-open coupons when Gift 1 unlocks
      // if (id === 1) setShowCoupons(true);
    } else {
      setPasswordError('❌ Incorrect password! Try again.');
    }
  };

  const closePasswordModal = () => {
    setSelectedGiftId(null);
    setPasswordError('');
  };

  const openCouponsModal = (e, giftId) => {
    e.stopPropagation();
    setShowCouponsGift(giftId);
  };

  const closeCouponsModal = () => {
    setShowCouponsGift(null);
  };

  const openSpotifyModal = (e, giftId) => {
    e.stopPropagation();
    setShowSpotifyGift(giftId);
  };

  const closeSpotifyModal = () => {
    setShowSpotifyGift(null);
  };

  const toggleRedeem = (couponId) => {
    setRedeemedCoupons(prev => ({
      ...prev,
      [couponId]: !prev[couponId]
    }));
  };

  const downloadCoupon = (coupon) => {
    const content = `Coupon: ${coupon.title}\n\n${coupon.description}\n\nValid: ${coupon.valid}\n\nRedeemed: ${redeemedCoupons[coupon.id] ? 'Yes' : 'No'}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${coupon.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="category-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      <h1>🎁 Gifts</h1>
      <p>Click on any gift box to open it!</p>
      
      <div className="gifts-container">
        {gifts.map((gift) => (
          <div 
            key={gift.id} 
            className="gift-wrapper"
            onClick={() => toggleGift(gift.id)}
          >
            <div className={`gift-box ${openedGifts[gift.id] ? 'opened' : ''}`}>
              {/* Box Body */}
              <div className="box-body" style={{ backgroundColor: gift.color }}>
                <div className="box-front"></div>
                <div className="box-right"></div>
                <div className="box-top"></div>
              </div>
              
              {/* Lid */}
              <div className={`box-lid ${openedGifts[gift.id] ? 'open' : ''}`} style={{ backgroundColor: gift.color }}>
                <div className="lid-top"></div>
                <div className="lid-front"></div>
              </div>
              
              {/* Ribbon */}
              <div className="ribbon">
                <div className="ribbon-vertical"></div>
                <div className="ribbon-horizontal"></div>
              </div>
              
              {/* Bow */}
              <div className="bow">
                <div className="bow-left"></div>
                <div className="bow-center"></div>
                <div className="bow-right"></div>
              </div>

              {/* Gift Message */}
              {openedGifts[gift.id] && (
                <div className="gift-message" onClick={(e) => e.stopPropagation()}>
                  <button className="close-message" onClick={() => toggleGift(gift.id)}>✕</button>
                  {(gift.id === 1 || gift.id === 5 || gift.id === 6) && (
                    <button className="coupons-btn" onClick={(e) => openCouponsModal(e, gift.id)}>
                      🎟️ View Coupons
                    </button>
                  )}
                  {gift.id === 8 && (
                    <button className="coupons-btn" onClick={(e) => openSpotifyModal(e, gift.id)}>
                      🎵 View Song Barcodes
                    </button>
                  )}
                  {gift.id !== 1 && gift.id !== 5 && gift.id !== 6 && gift.id !== 8 && (
                    <p>{gift.message}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Password Modal */}
      {selectedGiftId && (
        <div className="password-modal" onClick={closePasswordModal}>
          <div className="password-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closePasswordModal}>✕</button>
            <h2>🔐 Enter Password</h2>
            <p>Enter the password to unlock this gift!</p>
            
            <input
              type="password"
              placeholder="Enter password"
              value={passwordInputs[selectedGiftId] || ''}
              onChange={(e) => setPasswordInputs(prev => ({
                ...prev,
                [selectedGiftId]: e.target.value
              }))}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handlePasswordSubmit(selectedGiftId);
                }
              }}
              className="password-input"
              autoFocus
            />
            
            {passwordError && <p className="error-message">{passwordError}</p>}
            
            <button 
              className="submit-btn"
              onClick={() => handlePasswordSubmit(selectedGiftId)}
            >
              Unlock Gift 🎁
            </button>

            <p className="hint-text">💡 Hint: {gifts.find(g => g.id === selectedGiftId)?.hint}</p>
          </div>
        </div>
      )}

      {/* Coupons Modal */}
      {showCouponsGift && (
        <div className="coupons-modal" onClick={closeCouponsModal}>
          <div className="coupons-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeCouponsModal}>✕</button>
            <h2>🎟️ Gift {showCouponsGift} Coupons</h2>
            <p className="coupons-subtitle">Sweet little perks you can redeem anytime.</p>
            <div className="coupon-grid">
              {getCouponsForGift(showCouponsGift).map(coupon => (
                <div key={coupon.id} className={`coupon-card ${redeemedCoupons[coupon.id] ? 'redeemed' : ''}`}>
                  <div className="coupon-emoji" aria-label="coupon icon">{coupon.emoji}</div>
                  {/* Coupon image from public/coupons */}
                  <img
                    className="coupon-image"
                    src={`/coupons/${coupon.fileBase}.jpeg`}
                    alt={`${coupon.title} coupon`}
                    data-idx="0"
                    onError={(e) => {
                      const exts = ['jpeg','jpg','png','webp'];
                      const idx = Number(e.currentTarget.dataset.idx) || 0;
                      const nextIdx = idx + 1;
                      if (nextIdx < exts.length) {
                        e.currentTarget.src = `/coupons/${coupon.fileBase}.${exts[nextIdx]}`;
                        e.currentTarget.dataset.idx = String(nextIdx);
                      } else {
                        e.currentTarget.style.display = 'none';
                      }
                    }}
                  />
                  <div className="coupon-content">
                    <h3 className="coupon-title">{coupon.title}</h3>
                    <p className="coupon-description">{coupon.description}</p>
                    <p className="coupon-valid">Validity: {coupon.valid}</p>
                  </div>
                  <div className="coupon-actions">
                    <button className="coupon-btn" onClick={() => toggleRedeem(coupon.id)}>
                      {redeemedCoupons[coupon.id] ? 'Undo Redeem' : 'Mark Redeemed'}
                    </button>
                    <a className="coupon-btn" href={`/coupons/${coupon.fileBase}.jpeg`} download>Download Image</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Spotify Barcodes Modal (Gift 8) */}
      {showSpotifyGift && (
        <div className="coupons-modal" onClick={closeSpotifyModal}>
          <div className="coupons-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeSpotifyModal}>✕</button>
            <h2>🎵 Gift {showSpotifyGift} Song Barcodes</h2>
            <p className="coupons-subtitle">Scan these codes in Spotify to play the songs.</p>
            <div className="coupon-grid">
              {getSpotifyForGift(showSpotifyGift).map(barcode => (
                <div key={barcode.id} className="coupon-card">
                  <div className="coupon-emoji" aria-label="barcode icon">🎶</div>
                  <img
                    className="coupon-image"
                    src={`/spotify/${barcode.fileBase}.jpeg`}
                    alt={`${barcode.title} barcode`}
                    data-idx="0"
                    onError={(e) => {
                      const exts = ['jpeg','jpg','png','webp'];
                      const idx = Number(e.currentTarget.dataset.idx) || 0;
                      const nextIdx = idx + 1;
                      if (nextIdx < exts.length) {
                        e.currentTarget.src = `/spotify/${barcode.fileBase}.${exts[nextIdx]}`;
                        e.currentTarget.dataset.idx = String(nextIdx);
                      } else {
                        e.currentTarget.style.display = 'none';
                      }
                    }}
                  />
                  <div className="coupon-content">
                    <h3 className="coupon-title">{barcode.title}</h3>
                    <p className="coupon-description">Scan to play this song.</p>
                  </div>
                  <div className="coupon-actions">
                    <a className="coupon-btn" href={`/spotify/${barcode.fileBase}.jpeg`} download>Download Barcode</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gifts;
