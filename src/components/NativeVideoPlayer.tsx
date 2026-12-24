import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX, Info } from 'lucide-react';
import type { VideoMediaAsset } from '../types/site';

interface NativeVideoPlayerProps {
  asset: VideoMediaAsset;
  title: string;
  compact?: boolean;
  ownershipNote?: string;
}

export function NativeVideoPlayer({
  asset,
  title,
  compact = false,
  ownershipNote,
}: NativeVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const isPortrait = asset.orientation === 'portrait';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleVolume = () => setIsMuted(video.muted || video.volume === 0);
    const handleError = () => setHasError(true);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handlePause);
    video.addEventListener('volumechange', handleVolume);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handlePause);
      video.removeEventListener('volumechange', handleVolume);
      video.removeEventListener('error', handleError);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
  };

  const enterFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="space-y-3">
      <div className="rounded-xl overflow-hidden border border-[#E2E5E1] bg-[#101412]">
        <div
          className={`flex items-center justify-center bg-[#0C100E] ${
            isPortrait ? (compact ? 'py-4 px-4' : 'py-6 px-4') : ''
          }`}
        >
          {hasError ? (
            <div className="w-full py-16 px-6 text-center text-[#FAFAF7]/80 space-y-2">
              <p className="text-[14px] font-semibold">Video file could not be loaded in this browser.</p>
              <a
                href={asset.src}
                className="inline-block text-[13px] text-[#EDF3EF] underline underline-offset-4 hover:text-white"
              >
                Open MP4 directly
              </a>
            </div>
          ) : (
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster={asset.poster}
              width={asset.width}
              height={asset.height}
              aria-label={asset.alt}
              className={
                isPortrait
                  ? `w-full ${compact ? 'max-w-[260px]' : 'max-w-[340px]'} h-auto aspect-[9/16] bg-black rounded-md shadow-lg`
                  : 'w-full h-auto aspect-video bg-black block'
              }
            >
              <source src={asset.src} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          )}
        </div>

        {/* Synchronized companion toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#1A201D] border-t border-white/10 text-[#FAFAF7]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#154B35] hover:bg-[#1C6045] text-[12px] font-semibold cursor-pointer transition-colors"
              aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
              aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <span className="text-[11px] font-mono-tech text-white/70 truncate">
              {asset.durationLabel} · {isPortrait ? 'Portrait' : 'Landscape'} ({asset.width}×{asset.height})
            </span>
          </div>

          <button
            type="button"
            onClick={enterFullscreen}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[12px] font-medium cursor-pointer transition-colors"
            aria-label={`Open ${title} in fullscreen`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      {ownershipNote && (
        <div className="flex items-start gap-2 text-[12px] text-[#4A544E] bg-[#EDF3EF] border border-[#D4E2D9] rounded-md px-3 py-2 leading-relaxed">
          <Info className="w-4 h-4 text-[#154B35] shrink-0 mt-0.5" />
          <span>{ownershipNote}</span>
        </div>
      )}
    </div>
  );
}
