
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptControls } from './components/PromptControls';
import { ImageDisplay } from './components/ImageDisplay';
import { Loader } from './components/Loader';
import { redesignRoom } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

export interface ImageFile {
  file: File;
  previewUrl: string;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setOriginalImage({
      file,
      previewUrl: URL.createObjectURL(file),
    });
    setGeneratedImage(null);
    setError(null);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!originalImage || !prompt.trim()) {
      setError('Please upload an image and enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Image = await fileToBase64(originalImage.file);
      const mimeType = originalImage.file.type;
      
      const newImageSrc = await redesignRoom(base64Image, mimeType, prompt);
      setGeneratedImage(newImageSrc);

    } catch (err) {
      console.error(err);
      setError('Failed to generate image. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  const handleClear = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setPrompt('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Column */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 h-fit sticky top-8">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Redesign Controls</h2>
            <div className="space-y-6">
              <ImageUploader onImageUpload={handleImageUpload} imagePreviewUrl={originalImage?.previewUrl} />
              <PromptControls prompt={prompt} setPrompt={setPrompt} />
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGenerateClick}
                  disabled={isLoading || !originalImage || !prompt}
                  className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center"
                >
                  {isLoading ? 'Generating...' : '✨ Redesign Room'}
                </button>
                 <button
                  onClick={handleClear}
                  className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold py-3 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Display Column */}
          <div className="lg:col-span-8">
             {error && (
                <div className="mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">
                  <p className="font-bold">Error</p>
                  <p>{error}</p>
                </div>
              )}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 min-h-[60vh] flex items-center justify-center">
              {isLoading && <Loader />}
              {!isLoading && !originalImage && (
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <p className="text-2xl font-semibold">Welcome to AI Room Designer</p>
                  <p className="mt-2">Upload a room photo and let's start creating!</p>
                </div>
              )}
              {!isLoading && originalImage && (
                <ImageDisplay originalImage={originalImage.previewUrl} generatedImage={generatedImage} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
