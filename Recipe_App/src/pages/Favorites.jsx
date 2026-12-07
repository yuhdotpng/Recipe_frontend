import RecipeGrid from '../components/RecipeGrid';
import { useRecipes } from '../contexts/RecipeContext';

function Favorites() {
  const {getUserFaveRecipes} = useRecipes();
  const faves = getUserFaveRecipes();

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>My Favorites</h2>
        <p>Your saved recipes</p>
      </div>
      {faves.length > 0 ? (
        <RecipeGrid recipes={faves} />
      ) : (
        <div className="empty-state">
          <p>No favorite recipes yet. Check some out and see what looks good!</p>
        </div>
      )}
    </main>
  );
};

export default Favorites;