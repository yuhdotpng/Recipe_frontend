import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const RecipesContext = createContext();

export function RecipesProvider({ children }) {
  const { user } = useAuth();
//User specific favorited recipes
  const [faveRecipesByUser, setFaveRecipesByUser] = useState(() => {
    const stored = localStorage.getItem('faveRecipesByUser');
    return stored ? JSON.parse(stored) : {};
  });

  // 3. Check if there is a user and get only the user's recipies
    useEffect(() => {
    localStorage.setItem(
      'faveRecipesByUser',
      JSON.stringify(faveRecipesByUser)
    );
  }, [faveRecipesByUser]);

  const getUserFaveRecipes = () => {
  if (!user) return [];
  return faveRecipesByUser[user.username] || [];
};

  const faveRecipe = (recipe) =>{
  if (!user) return;

  const username = user.username;

  setFaveRecipesByUser(prev => {
    const userRecipes = prev[username] || [];

    // Check for duplicates in this user's list.
    if (userRecipes.some(a => a.url === recipe.url)) {
      return prev;
    }

    // Preserve other users' entries and update this user's list.
    return {
      ...prev,
      [username]: [...userRecipes, recipe]
    };
  });
};
  

 const removeFave = (url) => {
  if (!user) return;

  const username = user.username;

  setFaveRecipesByUser(prev => ({
    ...prev,
    [username]: (prev[username] || []).filter(
      recipe => recipe.url !== url
    )
  }));
};


  const isRecipeFave = (id) => {
  return getUserFaveRecipes().some(r => r.id === id);
};


// User specific cooklist functions
const [savedRecipesByUser, setSavedRecipesByUser] = useState(() => {
    const stored = localStorage.getItem('savedRecipesByUser');
    return stored ? JSON.parse(stored) : {};
  });

  // 3. Check if there is a user and get only the user's recipies
    useEffect(() => {
    localStorage.setItem(
      'savedRecipesByUser',
      JSON.stringify(savedRecipesByUser)
    );
  }, [savedRecipesByUser]);

  const getUserSavedRecipes = () => {
  if (!user) return [];
  return savedRecipesByUser[user.username] || [];
};

  const saveRecipe = (recipe) =>{
  if (!user) return;

  const username = user.username;

  setSavedRecipesByUser(prev => {
    const userRecipes = prev[username] || [];

    // Check for duplicates in this user's list.
    if (userRecipes.some(a => a.url === recipe.url)) {
      return prev;
    }

    // Preserve other users' entries and update this user's list.
    return {
      ...prev,
      [username]: [...userRecipes, recipe]
    };
  });
};
  

 const removeSaved = (url) => {
  if (!user) return;

  const username = user.username;

  setSavedRecipesByUser(prev => ({
    ...prev,
    [username]: (prev[username] || []).filter(
      recipe => recipe.url !== url
    )
  }));
};


  const isRecipeSaved = (id) => {
  return getUserSavedRecipes().some(r => r.id === id);
};
  



  return (
    <RecipesContext.Provider 
      value={{ 
        // User specific favorited recipes
        getUserFaveRecipes, 
        faveRecipe, 
        removeFave, 
        isRecipeFave,
        // User specific cooklist recipes
        getUserSavedRecipes, 
        saveRecipe, 
        removeSaved, 
        isRecipeSaved
      }}
    >
      {children}
    </RecipesContext.Provider>
  );
};

export const useRecipes = () => {
  const context = useContext(RecipesContext);
  if (!context) {
    throw new Error('useRecipes must be used within RecipesProvider');
  }
  return context;
};