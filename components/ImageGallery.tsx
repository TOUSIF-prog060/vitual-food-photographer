
import React from 'react';
import { Dish, ImageResult } from '../types';
import ImageCard from './ImageCard';
import PhotoIcon from './icons/PhotoIcon';

interface ImageGalleryProps {
  dishes: Dish[];
  results: Record<string, ImageResult>;
  onEdit: (dish: Dish) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ dishes, results, onEdit }) => {
  if (dishes.length === 0) {
    return (
      <div className="text-center py-20 px-6">
        <PhotoIcon className="mx-auto h-16 w-16 text-base-300" />
        <h3 className="mt-4 text-2xl font-semibold text-content">Your Food Photos Will Appear Here</h3>
        <p className="mt-2 text-md text-gray-400">
          Start by entering your menu and selecting a style.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
      {dishes.map((dish) => (
        <ImageCard 
          key={dish.name}
          dish={dish}
          result={results[dish.name]}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default ImageGallery;
