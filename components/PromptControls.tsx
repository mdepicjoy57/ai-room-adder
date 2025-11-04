import React from 'react';

interface PromptControlsProps {
  prompt: string;
  // FIX: The type of setPrompt was too restrictive, causing a TypeScript error on line 21.
  // Updated to `React.Dispatch<React.SetStateAction<string>>` to allow functional state updates.
  setPrompt: React.Dispatch<React.SetStateAction<string>>;
}

const suggestions = [
  'Add a modern sofa',
  'Add a cozy bed',
  'Add an office chair',
  'Change walls to light blue',
  'Make it minimalist style',
  'Add house plants',
];

export const PromptControls: React.FC<PromptControlsProps> = ({ prompt, setPrompt }) => {

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(prev => prev ? `${prev}, ${suggestion.toLowerCase()}` : suggestion);
  };
    
  return (
    <div>
      <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        2. Describe Your Desired Changes
      </label>
      <div className="mt-1">
        <textarea
          id="prompt"
          name="prompt"
          rows={4}
          className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
          placeholder="e.g., add a large, comfortable blue sofa and a wooden coffee table"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => handleSuggestionClick(suggestion)}
            className="px-3 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};