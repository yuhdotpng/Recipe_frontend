import RecipeGrid from '../components/RecipeGrid';
import { useRecipes } from '../contexts/RecipeContext';

function CookList() {
  const {getUserSavedRecipes} = useRecipes();
  const cookList = getUserSavedRecipes();

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>My Cook List</h2>
        <p>Recipes you plan to cook</p>
      </div>
      {cookList.length > 0 ? (
        <RecipeGrid recipes={cookList} />
      ) : (
        <div className="empty-state">
          <p>No recipes you're planning to make. Start adding some from the recipe page!</p>
        </div>
      )}
    </main>
  );
};

export default CookList;