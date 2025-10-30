
import React, { useState, useCallback } from 'react';
import { Dish, ImageStyle, ImageResult } from './types';
import * as geminiService from './services/geminiService';
import MenuInput from './components/MenuInput';
import StyleSelector from './components/StyleSelector';
import ImageGallery from './components/ImageGallery';
import EditModal from './components/EditModal';
import PhotoIcon from './components/icons/PhotoIcon';

const App: React.FC = () => {
  const [menuText, setMenuText] = useState<string>('');
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>(ImageStyle.Modern);
  const [imageResults, setImageResults] = useState<Record<string, ImageResult>>({});
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [globalError, setGlobalError] = useState<string>('');

  const handleGenerate = useCallback(async () => {
    setIsProcessing(true);
    setGlobalError('');
    setDishes([]);
    setImageResults({});

    try {
      const parsedDishes = await geminiService.parseMenu(menuText);
      setDishes(parsedDishes);
      
      const initialResults: Record<string, ImageResult> = {};
      parsedDishes.forEach(dish => {
          initialResults[dish.name] = { imageUrl: '', mimeType: '', loading: true, error: '' };
      });
      setImageResults(initialResults);

      await Promise.all(parsedDishes.map(async (dish) => {
        try {
          const result = await geminiService.generateFoodImage(dish, selectedStyle);
          setImageResults(prev => ({
            ...prev,
            [dish.name]: { ...result, loading: false }
          }));
        } catch (error) {
          console.error(`Failed to generate image for ${dish.name}:`, error);
          setImageResults(prev => ({
            ...prev,
            [dish.name]: { imageUrl: '', mimeType: '', loading: false, error: 'Generation failed' }
          }));
        }
      }));

    } catch (error) {
      console.error(error);
      setGlobalError(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsProcessing(false);
    }
  }, [menuText, selectedStyle]);
  
  const handleOpenEditModal = (dish: Dish) => {
    setEditingDish(dish);
  };
  
  const handleCloseEditModal = () => {
    setEditingDish(null);
  };

  const handleEditSubmit = async (prompt: string) => {
    if (!editingDish || !imageResults[editingDish.name]) return;

    setIsEditing(true);
    const originalImage = imageResults[editingDish.name];

    try {
      const editedImage = await geminiService.editFoodImage(originalImage.imageUrl, prompt);
      setImageResults(prev => ({
        ...prev,
        [editingDish.name]: { ...editedImage, loading: false }
      }));
      handleCloseEditModal();
    } catch (error) {
        console.error("Failed to edit image:", error);
        // Optionally show an error in the modal
    } finally {
        setIsEditing(false);
    }
  };


  return (
    <div className="min-h-screen bg-base-100 text-content">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-2">
                <PhotoIcon className="w-10 h-10 text-brand-secondary"/>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    Virtual Food <span className="text-brand-primary">Photographer</span>
                </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                Transform your menu text into a gallery of exquisite, AI-generated food photography in seconds.
            </p>
        </header>

        <section>
          <MenuInput
            menuText={menuText}
            setMenuText={setMenuText}
            onGenerate={handleGenerate}
            isProcessing={isProcessing}
          />
        </section>
        
        {globalError && (
          <div className="text-center my-4 p-3 bg-red-500/20 text-red-300 rounded-lg">
            <strong>Error:</strong> {globalError}
          </div>
        )}

        <section>
          <StyleSelector
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            isDisabled={isProcessing}
          />
        </section>

        <section className="mt-12">
          <ImageGallery 
            dishes={dishes}
            results={imageResults}
            onEdit={handleOpenEditModal}
          />
        </section>

        <EditModal 
            isOpen={!!editingDish}
            dish={editingDish}
            result={editingDish ? imageResults[editingDish.name] : undefined}
            onClose={handleCloseEditModal}
            onEditSubmit={handleEditSubmit}
            isEditing={isEditing}
        />
      </main>
      <footer className="text-center p-4 text-xs text-gray-500">
        Powered by Gemini AI. For demonstration purposes only.
      </footer>
    </div>
  );
};

export default App;
