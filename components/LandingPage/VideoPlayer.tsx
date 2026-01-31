import React, { useState } from 'react';
import ReactPlayer from 'react-player';

interface VideoPlayerProps {
  url: string;
  title?: string;
  thumbnail?: string;
  autoplay?: boolean;
  muted?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  url,
  title = 'Vídeo',
  thumbnail,
  autoplay = false,
  muted = true,
}) => {
  const [playing, setPlaying] = useState(autoplay);
  const [showPlayer, setShowPlayer] = useState(autoplay);

  const handlePlayClick = () => {
    setShowPlayer(true);
    setPlaying(true);
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-none overflow-hidden">
      {!showPlayer && thumbnail ? (
        // Thumbnail with play button
        <div className="relative w-full h-full group cursor-pointer" onClick={handlePlayClick}>
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
            <div className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg
                className="w-12 h-12 text-slate-800 ml-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h3 className="text-white text-xl font-bold">{title}</h3>
          </div>
        </div>
      ) : (
        // Video player
        <ReactPlayer
          url={url}
          playing={playing}
          muted={muted}
          controls
          width="100%"
          height="100%"
          {...({} as any)}
        />
      )}
    </div>
  );
};

interface VideoGalleryProps {
  videos: Array<{
    url: string;
    title: string;
    thumbnail?: string;
  }>;
}

export const VideoGallery: React.FC<VideoGalleryProps> = ({ videos }) => {
  const [selectedVideo, setSelectedVideo] = useState(0);

  if (videos.length === 0) return null;

  return (
    <div className="w-full space-y-6">
      {/* Main Video */}
      <VideoPlayer
        url={videos[selectedVideo].url}
        title={videos[selectedVideo].title}
        thumbnail={videos[selectedVideo].thumbnail}
      />

      {/* Video Thumbnails */}
      {videos.length > 1 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-8">
          {videos.map((video, index) => (
            <div
              key={index}
              onClick={() => setSelectedVideo(index)}
              className={`relative aspect-video cursor-pointer rounded-lg overflow-hidden group ${
                selectedVideo === index ? 'ring-4 ring-emerald-500' : ''
              }`}
            >
              {video.thumbnail ? (
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              ) : (
                <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-slate-800 ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                <p className="text-white text-xs font-semibold truncate">{video.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
