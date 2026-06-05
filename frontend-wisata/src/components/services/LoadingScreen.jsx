import { useEffect, useRef, useState } from "react";
// import LoadingVideo from "../../../public/LoadingAnimasi.mp4";
const LoadingVideo = "/LoadingAnimasi.mp4";

export function useVideoPreload(src) {
  const [isReady, setIsReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!src) return;
    const video = document.createElement("video");
    video.src = src;
    video.muted = true;
    video.preload = "auto";
    video.oncanplaythrough = () => setIsReady(true);
    video.onerror = () => setIsReady(true); // fallback kalau video gagal load
    videoRef.current = video;
    return () => {
      video.oncanplaythrough = null;
      video.onerror = null;
    };
  }, [src]);

  return { isReady, videoRef };
}

// ✅ FIX 1: default videoSrc pakai LoadingVideo langsung, bukan null
const LoadingScreen = ({
  text = "Memuat data...",
  videoSrc = LoadingVideo,
}) => {
  const { isReady: videoReady } = useVideoPreload(videoSrc);
  const showVideo = videoSrc && videoReady;

  return (
    <>
      {/* ✅ FIX 2: keyframes didefinisikan langsung di sini */}
      <style>{`
        @keyframes spinArc {
          0%   { stroke-dashoffset: 220; transform: rotate(-90deg); }
          50%  { stroke-dashoffset: 60; }
          100% { stroke-dashoffset: 220; transform: rotate(270deg); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 0.3; transform: scale(0.7); }
          50%       { opacity: 1;   transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
      `}</style>

      <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden">
        {/* Accent bar atas */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{
            background: "linear-gradient(90deg, #007A8C 0%, #E88040 100%)",
          }}
        />

        {showVideo ? (
          <div className="w-40 h-28 rounded-2xl overflow-hidden relative">
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        ) : (
          <div
            className="relative w-[72px] h-[72px]"
            style={{ animation: "float 3s ease-in-out infinite" }}
          >
            <svg viewBox="0 0 72 72" className="w-full h-full absolute inset-0">
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="#007A8C22"
                strokeWidth="5"
              />
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="#007A8C"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="220"
                style={{
                  animation: "spinArc 1.8s cubic-bezier(0.4,0,0.2,1) infinite",
                  transformOrigin: "36px 36px",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center"
                style={{ background: "#007A8C12", borderColor: "#007A8C30" }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#E88040" }}
                />
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm font-medium" style={{ color: "#007A8C" }}>
            {text}
          </p>
          <p className="text-xs text-gray-400 mt-1">Harap tunggu sebentar</p>
        </div>

        <div className="flex gap-1.5 mt-4">
          {[0, 200, 400].map((delay, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: i === 2 ? "#E88040" : "#007A8C",
                opacity: i === 1 ? 0.5 : 1,
                animation: `pulseDot 1.4s ease-in-out ${delay}ms infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default LoadingScreen;
