
import React, { useState } from 'react';
import { Dish, ImageResult } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface EditModalProps {
  dish: Dish | null;
  result: ImageResult | undefined;
  isOpen: boolean;
  onClose: () => void;
  onEditSubmit: (prompt: string) => Promise<void>;
  isEditing: boolean;
}

const EditModal: React.FC<EditModalProps> = ({ dish, result, isOpen, onClose, onEditSubmit, isEditing }) => {
  const [prompt, setPrompt] = useState('');

  if (!isOpen || !dish || !result) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onEditSubmit(prompt);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-base-200 rounded-2xl shadow-2xl w-full max-w-lg m-4 overflow-hidden border border-base-300 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-start">
             <h2 className="text-2xl font-bold text-brand-primary">Edit Photo: <span className="text-content font-semibold">{dish.name}</span></h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">&times;</button>
          </div>
        </div>
        <div className="relative">
          <img src={result.imageUrl} alt={`Editing ${dish.name}`} className="w-full h-auto max-h-[60vh] object-contain" />
          {isEditing && (
             <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-t-transparent border-brand-secondary rounded-full animate-spin"></div>
             </div>
          )}
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-300 mb-2">Describe your edit:</label>
            <div className="flex gap-2">
              <input
                id="edit-prompt"
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'add steam rising from the dish'"
                className="flex-grow p-3 bg-base-100 border border-base-300 rounded-lg text-content focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                disabled={isEditing}
              />
              <button
                type="submit"
                disabled={isEditing || !prompt.trim()}
                className="flex-shrink-0 flex items-center justify-center gap-2 bg-brand-accent hover:bg-orange-700 disabled:bg-base-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
              >
                <SparklesIcon className="w-5 h-5" />
                <span>Apply</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
