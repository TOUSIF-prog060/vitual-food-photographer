
import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

interface MenuInputProps {
  menuText: string;
  setMenuText: (text: string) => void;
  onGenerate: () => void;
  isProcessing: boolean;
}

const MenuInput: React.FC<MenuInputProps> = ({ menuText, setMenuText, onGenerate, isProcessing }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-base-200/50 rounded-2xl shadow-lg border border-base-300">
      <h2 className="text-2xl font-bold text-center mb-4 text-brand-primary">Enter Your Menu</h2>
      <p className="text-center text-gray-300 mb-6">
        Paste your menu below. Our AI will identify each dish and generate a stunning photo.
      </p>
      <textarea
        className="w-full h-48 p-4 bg-base-100 border border-base-300 rounded-lg text-content focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200 resize-none"
        placeholder="e.g., Spaghetti Carbonara - Creamy pasta with pancetta, egg yolk, and parmesan cheese..."
        value={menuText}
        onChange={(e) => setMenuText(e.target.value)}
        disabled={isProcessing}
      />
      <button
        onClick={onGenerate}
        disabled={isProcessing || !menuText.trim()}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-brand-accent hover:bg-orange-700 disabled:bg-base-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
            <span>Generating...</span>
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5" />
            <span>Generate Photos</span>
          </>
        )}
      </button>
    </div>
  );
};

export default MenuInput;
