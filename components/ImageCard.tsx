
import React from 'react';
import { Dish, ImageResult } from '../types';
import EditIcon from './icons/EditIcon';

interface ImageCardProps {
  dish: Dish;
  result: ImageResult | undefined;
  onEdit: (dish: Dish) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ dish, result, onEdit }) => {
  const SkeletonLoader = () => (
    <div className="w-full h-64 bg-base-300 rounded-t-lg animate-pulse"></div>
  );

  return (
    <div className="bg-base-200 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-base-300/50">
      <div className="relative">
        {result?.loading ? (
          <SkeletonLoader />
        ) : result?.imageUrl ? (
          <img src={result.imageUrl} alt={dish.name} className="w-full h-64 object-cover" />
        ) : (
          <div className="w-full h-64 bg-base-300 rounded-t-lg flex items-center justify-center text-gray-400">
            {result?.error ? `Error: ${result.error}` : 'Awaiting generation...'}
          </div>
        )}
        <button
          onClick={() => onEdit(dish)}
          disabled={!result || result.loading}
          className="absolute top-3 right-3 bg-base-100/70 backdrop-blur-sm p-2 rounded-full text-white hover:bg-brand-accent/80 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={`Edit photo for ${dish.name}`}
        >
          <EditIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-brand-primary truncate">{dish.name}</h3>
        <p className="text-sm text-gray-300 mt-1 h-10 overflow-hidden text-ellipsis">{dish.description}</p>
      </div>
    </div>
  );
};

export default ImageCard;
