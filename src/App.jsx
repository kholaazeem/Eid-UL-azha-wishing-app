import React, { useState } from 'react';
import Swal from 'sweetalert2';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  // SweetAlert2 Function for a cute interaction
  const handleClaimEidi = () => {
    Swal.fire({
      title: 'Virtual Eidi Unlocked! 🎁',
      text: 'May your Eid be as sweet as this moment. Enjoy your day with loved ones!',
      imageUrl: 'https://cdn-icons-png.flaticon.com/512/5191/5191063.png', // Cute gift icon
      imageWidth: 100,
      imageHeight: 100,
      imageAlt: 'Gift Icon',
      background: '#09090b', // Deep black
      color: '#fde047', // Golden text
      confirmButtonText: 'Thank You! ✨',
      confirmButtonColor: '#d97706', // Amber/Gold button
      customClass: {
        popup: 'rounded-3xl border border-yellow-500/20 shadow-[0_0_40px_rgba(217,119,6,0.3)]',
        title: 'font-serif text-2xl',
      }
    });
  };

  return (
    <div 
      className="relative min-h-screen bg-zinc-950 flex items-center justify-center p-4 overflow-hidden"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      
      {/* Background Animated Elements (Golden Stars & Moons) */}
      <div className="absolute top-10 left-10 text-yellow-500/50 animate-pulse text-3xl md:text-5xl">✨</div>
      <div className="absolute top-20 right-16 text-yellow-300/40 animate-pulse text-5xl md:text-7xl drop-shadow-[0_0_20px_rgba(253,224,71,0.3)]">🌙</div>
      <div className="absolute bottom-16 left-1/4 text-yellow-600/30 animate-bounce text-2xl md:text-4xl">✨</div>
      <div className="absolute top-1/3 right-1/4 text-yellow-400/20 animate-pulse text-2xl">✨</div>

      {/* Golden Glowing Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-yellow-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] animate-pulse"></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-lg">
        
        {!isOpen ? (
          // 1. INITIAL STATE (Tap to Open)
          <div 
            onClick={() => setIsOpen(true)}
            className="cursor-pointer flex flex-col items-center justify-center transform transition-all duration-500 hover:scale-105 active:scale-95 group"
          >
            {/* Animated Sheep */}
            <div className="text-8xl md:text-9xl mb-4 animate-bounce drop-shadow-[0_10px_20px_rgba(253,224,71,0.2)]">
              🐏
            </div>
            
            {/* Clickable Text */}
            <h1 
              className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-600 drop-shadow-xl text-center mt-2 tracking-wide"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Eid Mubarak
            </h1>
            
            <p className="text-yellow-100/70 mt-6 px-8 py-2.5 bg-yellow-500/10 rounded-full animate-pulse text-sm font-medium border border-yellow-500/20 tracking-wider uppercase shadow-[0_0_15px_rgba(217,119,6,0.2)]">
              Tap to Open ✨
            </p>
          </div>
        ) : (
          // 2. OPENED STATE (The Wish)
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-yellow-500/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_0_60px_rgba(217,119,6,0.15)] text-center transform transition-all duration-700 scale-100 opacity-100">
             
             {/* Icons */}
             <div className="flex justify-center gap-5 text-4xl md:text-5xl mb-6">
                <span className="drop-shadow-lg opacity-90">🕋</span>
                <span className="drop-shadow-lg animate-spin-slow opacity-80">✨</span>
                <span className="drop-shadow-lg opacity-90">🐐</span>
             </div>
             
             {/* Greeting Heading */}
             <h2 
               className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500 mb-6 drop-shadow-md"
               style={{ fontFamily: "'Playfair Display', serif" }}
             >
                Eid-ul-Adha Mubarak
             </h2>
             
             {/* Main Message */}
             <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8 font-light drop-shadow-sm px-2">
                Wishing you and your family a very happy and blessed Eid. May Allah accept your sacrifices and fill your life with immense joy, peace, and prosperity. Ameen! 🤲❤️
             </p>
             
             {/* Action Buttons */}
             <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
               {/* Sweet Alert Trigger */}
               <button 
                  onClick={handleClaimEidi}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-zinc-950 rounded-full transition-all duration-300 font-semibold shadow-[0_0_20px_rgba(217,119,6,0.4)] cursor-pointer hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
               >
                  <span>Claim Virtual Eidi</span>
                  <span>🎁</span>
               </button>

               {/* Back Button */}
               <button 
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-3 bg-zinc-800/50 hover:bg-zinc-800 text-yellow-400 rounded-full transition-all duration-300 font-medium border border-yellow-500/30 shadow-lg cursor-pointer hover:scale-105 active:scale-95"
               >
                  Go Back
               </button>
             </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;