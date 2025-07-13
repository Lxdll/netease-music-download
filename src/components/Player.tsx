/**
 * @author: luxudongg@gmail.com
 * description
 */

import { useGlobalStore } from '@/store';
import Avatar from './Avatar';
import { useEffect, useRef, useState } from 'react';

interface PlayerProps {}

export default function Player(props: PlayerProps) {
  const { currentPlayingMusic } = useGlobalStore();
  console.log(
    '%c [ currentPlayingMusic ]',
    'font-size:13px; background:pink; color:#bf2c9f;',
    currentPlayingMusic
  );

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { url, al, dt: duration, id: songId } = currentPlayingMusic || {};
  const avatarSrc = al?.picUrl || '';

  const handleProgressChange = (e) => {
    const audio = audioRef.current;
    const value = parseFloat(e.target.value);
    audio!.currentTime = value;
    setCurrentTime(value);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentPlayingMusic) return;

    audio.src = url || '';
    audio.load();
    audio.play().catch((error) => {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    });

    // Reset current time when a new song is played
    setCurrentTime(0);
    setIsPlaying(true);

    return () => {
      audio.pause();
      audio.src = '';
      setIsPlaying(false);
    };
  }, [currentPlayingMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    audio.addEventListener('timeupdate', updateTime);
    // audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
    };
  }, []);

  return (
    <div
      className="flex items-center border-t-[0.5px] border-[#e5e6e8] bg-[#fafafa] p-4"
      onClick={() => {
        togglePlay();
      }}
    >
      <Avatar src={avatarSrc} showPlayIcon />

      <audio ref={audioRef} key={songId}>
        <source src={url} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className="w-1/3">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleProgressChange}
          className="ml-1 h-1 w-full appearance-none rounded-lg bg-gray-600 [&::-moz-range-thumb]:appearance-none [&::-webkit-slider-thumb]:appearance-none"
        />
      </div>
    </div>
  );
}
