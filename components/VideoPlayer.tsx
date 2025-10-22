import React, { useState, useRef, useEffect } from 'react';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { EnterFullscreenIcon } from './icons/EnterFullscreenIcon';
import { ExitFullscreenIcon } from './icons/ExitFullscreenIcon';
import { VolumeHighIcon } from './icons/VolumeHighIcon';
import { VolumeMuteIcon } from './icons/VolumeMuteIcon';
import { PictureInPictureIcon } from './icons/PictureInPictureIcon';


interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
}

const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds === Infinity) {
        return '...';
    }
    const minutes = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
    const seconds = Math.floor(timeInSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, thumbnailUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<number | null>(null);
  
  const isLive = duration === Infinity;

  const showControls = () => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    setIsControlsVisible(true);
  };
  
  const hideControls = () => {
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) {
        setIsControlsVisible(false);
      }
    }, 3000);
  };

  useEffect(() => {
    if(isPlaying) {
        hideControls();
    } else {
        showControls();
    }
    return () => {
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }
    }
  }, [isPlaying]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if(videoRef.current) {
        videoRef.current.volume = newVolume;
        videoRef.current.muted = newVolume === 0;
    }
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
      if(videoRef.current) {
        const newMutedState = !isMuted;
        videoRef.current.muted = newMutedState;
        setIsMuted(newMutedState);
        if(!newMutedState && volume === 0) {
            videoRef.current.volume = 0.5;
            setVolume(0.5);
        }
      }
  };
  
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (videoRef.current) {
          const seekTime = (parseFloat(e.target.value) / 100) * duration;
          videoRef.current.currentTime = seekTime;
          setCurrentTime(seekTime);
          setProgress(parseFloat(e.target.value));
      }
  };

  const toggleFullScreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const togglePIP = () => {
    if (!videoRef.current) return;
    if (document.pictureInPictureElement) {
        document.exitPictureInPicture();
    } else {
        videoRef.current.requestPictureInPicture().catch(console.error);
    }
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (!isLive) {
        setCurrentTime(video.currentTime);
        setProgress((video.currentTime / video.duration) * 100);
      }
    };
    const handleLoadedMetadata = () => setDuration(video.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleFullscreenChange = () => setIsFullScreen(!!document.fullscreenElement);
    
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handlePause);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handlePause);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isLive]);


  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-lg overflow-hidden group"
      onMouseMove={showControls}
      onMouseLeave={hideControls}
    >
      <video
        ref={videoRef}
        poster={thumbnailUrl}
        className="w-full h-full"
        onClick={togglePlayPause}
        playsInline
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Big Play Button Overlay */}
      {!isPlaying && thumbnailUrl && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 cursor-pointer transition-opacity duration-300"
          onClick={togglePlayPause}
        >
          <div className="bg-bolavision-gold bg-opacity-90 rounded-full p-4 transition-transform duration-300 group-hover:scale-110 shadow-lg">
            <PlayIcon className="w-12 h-12 text-black" />
          </div>
        </div>
      )}

      {/* Custom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-4 transition-opacity duration-300 z-10 ${isControlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {/* Seek Bar */}
          {!isLive && (
            <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-bolavision-gold"
            />
          )}

        {/* Bottom row of controls */}
        <div className="flex items-center justify-between text-white mt-2">
            {/* Left side: Play, Volume, Time */}
            <div className="flex items-center gap-2 md:gap-4">
                <button onClick={togglePlayPause} className="hover:text-bolavision-gold transition-colors">{isPlaying ? <PauseIcon className="w-7 h-7"/> : <PlayIcon className="w-7 h-7"/>}</button>
                <div className="flex items-center gap-2 group/volume">
                    <button onClick={toggleMute} className="hover:text-bolavision-gold transition-colors">{isMuted || volume === 0 ? <VolumeMuteIcon className="w-6 h-6"/> : <VolumeHighIcon className="w-6 h-6"/>}</button>
                    <input 
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-0 group-hover/volume:w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-bolavision-gold transition-all duration-300"
                    />
                </div>
                {!isLive && <span className="text-xs md:text-sm font-mono">{formatTime(currentTime)} / {formatTime(duration)}</span>}
                {isLive && <span className="text-red-500 font-bold text-sm uppercase">Live</span>}
            </div>

            {/* Right side: PiP, Fullscreen */}
            <div className="flex items-center gap-2 md:gap-4">
                {document.pictureInPictureEnabled && <button onClick={togglePIP} className="hover:text-bolavision-gold transition-colors"><PictureInPictureIcon className="w-6 h-6"/></button>}
                <button onClick={toggleFullScreen} className="hover:text-bolavision-gold transition-colors">{isFullScreen ? <ExitFullscreenIcon className="w-6 h-6"/> : <EnterFullscreenIcon className="w-6 h-6"/>}</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
