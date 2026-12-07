# Recipe_frontend
A fun frontend for finding and saving recipes!!
##Tech Stack
Most of this is react with react, react router dom, and vitest dependencies installed
CSS is used for styling
React uses HTML for component creation so if you want to consider that HTML usage then there's a fair bit of that as well
## Pre setup
1. Go to the <a href=https://spoonacular.com/food-api>Spoonacular API </a> and click "Get a free API key". This will prompt you to make an account and will give you an API key
2. Use these commands to copy the repo
```bash
git clone https://github.com/yuhdotpng/Recipe_Frontend.git
cd Recipe_frontend
code .
```
## Setup Instructions
1. Use this in the terminal to get into the app portion of the directory:
```bash
cd Recipe_App
```
3. Install dependencies: `npm install`
4.  Create a `.env` file in the root directory and input the following code:
```bash
VITE_SPOONACULAR_API_KEY= YOUR_API_KEY_HERE
SPOONACULAR_BASE_URL= https://api.spoonacular.com/recipes/complexSearch
```
5. Use `cd recipe_app` in your terminal
6. Start the App `npm run dev`
7. App should be running at: `http://localhost:5173/`
8. Either ctrl+click the link in the terminal to get it showing in VS Code or copy it into your web browser and have fun!
##Testing Instructions and coverage
I'm really bad at tests so I only have 2 verifying Home and Recipe pages render, to find the tests they should be in pages/__tests__
1. Starting from the root directory use `cd recipe_app` to get into the directory containing the app
2. Use the `npm test` command to run tests, both should pass!!
## Deployment Process
I've deployed through Vercel you can find the live app <a href= https://recipe-frontend-tan-eta.vercel.app>here </a>. To ensure a safe deployment I'm utilizing a .env that's included in the gitignore so it's not in the GitHub repo. This contains my API key, instructions on how to get your own key and set up your own .env are in the Pre Setup and Setup Instructions
## Showcase of features
https://github.com/user-attachments/assets/6f63f528-f28a-4c06-83d8-c35c6828ed3c
## Issues and Improvements
1. Trying to figure out how to get the names of each recipe to link to the page but it's in a different API address and I'm not sure how to pass that onto each recipe.
2. Add more comprehensive tests
3. Can only save one recipe to Favorites or Cook List
