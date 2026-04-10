import { Image, Video, Music } from 'lucide-react';

interface MediaPlaceholderProps {
  type: 'image' | 'video' | 'audio';
  caption?: string;
  aspectRatio?: 'square' | 'video' | 'wide';
}

export function MediaPlaceholder({
  type,
  caption,
  aspectRatio = 'video',
}: MediaPlaceholderProps) {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    wide: 'aspect-[21/9]',
  };

  const icons = {
    image: Image,
    video: Video,
    audio: Music,
  };

  const labels = {
    image: 'Image Placeholder',
    video: 'Video Embed Placeholder',
    audio: 'Audio Player Placeholder',
  };

  const Icon = icons[type];

  return (
    <div className="w-full">
      <div
        className={`${aspectClasses[aspectRatio]} bg-gray-100 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-300 transition-colors hover:border-[#2b81e3] hover:bg-gray-50`}
      >
        <Icon size={48} className="text-gray-400 mb-3" />
        <p className="text-sm font-medium text-gray-500">{labels[type]}</p>
      </div>
      {caption && (
        <p className="mt-3 text-sm text-gray-600 italic text-center">{caption}</p>
      )}
    </div>
  );
}
