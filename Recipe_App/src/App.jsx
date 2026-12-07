import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import NotFoundPage from './pages/NotFound';
import CookList from './pages/CookList';
import Favorites from './pages/Favorites';
import { searchRecipes } from './services/recipeService';
import './App.css';
import { RecipesProvider } from './contexts/RecipeContext';
import { AuthProvider } from './contexts/AuthContext';
import RecipePage from './pages/Recipes';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';


function App() {
  // Create search state
  const [searchResults, setSearchResults] = useState(null); 
  // Handler function to query search
  const handleSearch = async (query) => { 
    const results = await searchRecipes(query); 
    setSearchResults(results); 
  }; 
  return (
    <AuthProvider>
      <RecipesProvider>
        <Router>
          <div className="app">
            <Header/>
            <Routes>
              <Route path ="*" element = {<NotFoundPage />} />
              <Route path="/" element={<Home/>} />
              <Route path="/recipes" element={
                <ProtectedRoute>
                <RecipePage onSearch= {handleSearch} searchResults={searchResults}/>
                </ProtectedRoute>} />
              <Route path="/favorites" element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>} />
              <Route path="/cooklist" element={
                <ProtectedRoute>
                  <CookList />
                </ProtectedRoute>} />
              <Route path="/login" element = {<Login />} />
            </Routes>
          </div>
        </Router>
      </RecipesProvider>
    </AuthProvider>
  );
};

export default App;