import photo from '../assets/photo.png';

const Hero = () => {
  return (
    <div className="relative text-center py-20 md:py-20 overflow-hidden bg-black min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
        <span className="particle"></span>
      </div>
      <div className="relative z-10 flex flex-col items-center px-4">
        <img
          src={photo}
          alt="Alosh Denny "
          className="w-32 h-32 md:w-80 md:h-full object-cover mb-6"
        />
        <p className="mb-2 font-bold text-[#ff5310;]">
          Hi, I'm <span className="wave">👋</span>
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          ALOSH DENNY
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto mb-8">
          I'm an Engineer who loves turning complex ideas into efficient software
          solutions. Currently working at{' '}
          <strong className="text-white font-semibold">Eduport</strong> as a
          Backend Developer.
        </p>

        <button className="bg-[#1A1A1A] text-white font-medium py-3 px-8 rounded-full transition-all hover:bg-[#222222] focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-50">
          Wanna know more about me?
        </button>
      </div>
      <style jsx>{`
        .wave {
          animation-name: wave-animation; /* Name of the animation */
          animation-duration: 2.5s; /* How long it takes */
          animation-iteration-count: infinite; /* Loop forever */
          transform-origin: 70% 70%; /* Pivot point of the animation */
          display: inline-block; /* Needed for transform */
        }

        @keyframes wave-animation {
          0% { transform: rotate(0.0deg); }
          10% { transform: rotate(14.0deg); }
          20% { transform: rotate(-8.0deg); }
          30% { transform: rotate(14.0deg); }
          40% { transform: rotate(-4.0deg); }
          50% { transform: rotate(10.0deg); }
          60% { transform: rotate(0.0deg); } /* Pause */
          100% { transform: rotate(0.0deg); }
        }

        .particle {
          position: absolute;
          background: #ff5310; /* Color of the particles */
          border-radius: 50%;
          opacity: 0;
          animation: floatAndFade 10s infinite ease-in-out;
        }
        .particle:nth-child(1) {
          width: 8px; height: 8px;
          top: 10%; left: 10%;
          animation-duration: 12s; animation-delay: 0s;
        }
        .particle:nth-child(2) {
          width: 12px; height: 12px;
          top: 20%; left: 80%;
          animation-duration: 15s; animation-delay: 2s;
        }
        .particle:nth-child(3) {
          width: 10px; height: 10px;
          top: 40%; left: 30%;
          animation-duration: 10s; animation-delay: 2s;
        }
        .particle:nth-child(4) {
          width: 15px; height: 15px;
          top: 70%; left: 60%;
          animation-duration: 18s; animation-delay: 2s;
        }
        .particle:nth-child(5) {
          width: 7px; height: 7px;
          top: 90%; left: 20%;
          animation-duration: 13s; animation-delay: 4s;
        }
        .particle:nth-child(6) {
          width: 11px; height: 11px;
          top: 5%; left: 50%;
          animation-duration: 16s; animation-delay: 1s;
        }
        .particle:nth-child(7) {
          width: 9px; height: 9px;
          top: 80%; left: 5%;
          animation-duration: 11s; animation-delay: 3s;
        }
        .particle:nth-child(8) {
          width: 14px; height: 14px;
          top: 30%; left: 90%;
          animation-duration: 14s; animation-delay: 3s;
        }
        .particle:nth-child(9) {
          width: 6px; height: 6px;
          top: 60%; left: 40%;
          animation-duration: 9s; animation-delay: 3s;
        }
        .particle:nth-child(10) {
          width: 13px; height: 13px;
          top: 15%; left: 70%;
          animation-duration: 17s; animation-delay: 2s;
        }
        .particle:nth-child(11) {
          width: 13px; height: 13px;
          top: 15%; left: 70%;
          animation-duration: 17s; animation-delay: 2s;
        }

        .particle:nth-child(12) {
          width: 3px; height: 3px;
          top: 15%; left: 70%;
          animation-duration: 17s; animation-delay: 2s;
        }

        @keyframes floatAndFade {
          0% {
            transform: translateY(0) translateX(0) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
            transform: translateY(-20px) translateX(10px) scale(0.8);
          }
          50% {
            opacity: 0.8;
            transform: translateY(-100px) translateX(-50px) scale(1);
          }
          90% {
            opacity: 0.3;
            transform: translateY(-200px) translateX(20px) scale(0.5);
          }
          100% {
            transform: translateY(-250px) translateX(0) scale(0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Hero;