
import React from 'react';

interface ImageDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
}

const ImageCard: React.FC<{ src: string | null; title: string }> = ({ src, title }) => (
  <div className="w-full">
    <h3 className="text-center text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">{title}</h3>
    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
      {src ? (
        <img src={src} alt={title} className="w-full h-full object-contain" />
      ) : (
        <div className="text-gray-500">Image will appear here</div>
      )}
    </div>
  </div>
);

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, generatedImage }) => {
  return (
    <div className="w-full flex flex-col md:flex-row gap-6">
      <ImageCard src={originalImage} title="Original" />
      <ImageCard src={generatedImage} title="Redesigned" />
    </div>
  );
};
