import { useState, useEffect } from 'react';
import { useRecipes } from '../contexts/RecipeContext';
import './RecipeCard.css';

function RecipeCard({ recipe }) {

  const {faveRecipe, removeFave, isRecipeFave} = useRecipes();
  const fave = isRecipeFave(recipe.id);

  const toggleFavorite= () => {
    if (fave) {
      removeFave(recipe.name);
    } else {
      faveRecipe(recipe);
    }
  };

  const {saveRecipe, removeSaved, isRecipeSaved} = useRecipes();
  const inCookList = isRecipeSaved(recipe.id);

  const handleCookListClick= () => {
    if (inCookList) {
      removeSaved(recipe.name);
    } else {
      saveRecipe(recipe);
    }
  };

  return (
    <div className="recipe-card">
      <div className="recipe-poster">
        <img 
          src={recipe.image}
          alt={recipe.title}
        />
      </div>
      <div className="recipe-info">
        <h3 className="recipe-title">
            {recipe.title}
        </h3>
        <button className={`favorite-button ${fave ? 'favorited' : ''}`}
          onClick={toggleFavorite}>
            {fave ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          </button>
        <button className={`cooklist-button ${inCookList ? 'cooklisted' : ''}`}
          onClick={handleCookListClick}>
            {inCookList ? 'Remove from Cook Later' : 'Add To Cook Later'}
          </button>
      </div>
    </div>
  );
};

export default RecipeCard;