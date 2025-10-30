
import React from 'react';
import { ImageStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: ImageStyle;
  setSelectedStyle: (style: ImageStyle) => void;
  isDisabled: boolean;
}

const styles = Object.values(ImageStyle);

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, setSelectedStyle, isDisabled }) => {
  return (
    <div className="flex justify-center items-center gap-2 sm:gap-4 my-8 p-2 bg-base-200/50 rounded-full border border-base-300 shadow-sm">
      {styles.map((style) => (
        <button
          key={style}
          onClick={() => setSelectedStyle(style)}
          disabled={isDisabled}
          className={`px-4 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-100 focus:ring-brand-secondary ${
            selectedStyle === style
              ? 'bg-brand-secondary text-white shadow-lg'
              : 'bg-transparent text-gray-300 hover:bg-base-200'
          } ${isDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          {style}
        </button>
      ))}
    </div>
  );
};

export default StyleSelector;
