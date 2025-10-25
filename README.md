# Beer Recommendation App

A web application that helps you choose the perfect beer from a menu based on your preferences.

## Features

- **Personalized Preferences**: Answer questions about your beer preferences
  - Beer style preference (Lager, IPA, Stout, etc.)
  - Priority (rare beers, best value, highest rated, or balanced)
  - ABV (alcohol content) preference

- **Dynamic Beer Menu Input**: Add beers with details like:
  - Name, style, ABV percentage
  - Price
  - Rating (0-100)
  - Rarity level

- **Smart Recommendations**: Get personalized beer recommendations based on:
  - Your style preferences
  - Value optimization (ABV per dollar for budget-conscious drinkers)
  - Rarity for beer enthusiasts seeking exclusive brews
  - Ratings for quality-focused drinkers
  - Balanced scoring for casual drinkers

## How to Use

1. **Open the app**: Simply open `index.html` in a web browser

2. **Set your preferences**:
   - Choose your preferred beer style
   - Select what matters most to you (rare beers, value, ratings, or balanced)
   - Pick your ABV preference

3. **Enter the beer menu**:
   - Add beers one by one using the form
   - Fill in beer name, style, ABV, and price (required)
   - Optionally add rating and rarity information
   - You can remove beers by clicking the × button

4. **Get your recommendation**:
   - Click "Get Recommendation"
   - See your perfect beer match with detailed reasoning
   - View alternative options ranked by preference

5. **Start over**: Click "Start Over" to try different preferences or a new menu

## Recommendation Algorithm

The app scores each beer on a 100-point scale:

- **Style matching** (30 points): Bonus if the beer matches your preferred style
- **ABV preference** (15 points): Matches your alcohol content preference
- **Priority-based scoring** (55 points):
  - **Rare**: Prioritizes exclusive and hard-to-find beers
  - **Value**: Maximizes ABV per dollar (best bang for your buck)
  - **Rated**: Chooses highest-rated beers
  - **Balanced**: Considers both quality and reasonable pricing

## Technical Details

- Pure HTML, CSS, and JavaScript (no dependencies)
- Responsive design that works on mobile and desktop
- Client-side only (no server required)
- Data persists only during the session

## Files

- `index.html` - Main application structure
- `styles.css` - Styling and layout
- `app.js` - Application logic and recommendation algorithm

## License

Open source - feel free to use and modify as needed.
