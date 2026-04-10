🌦️ Weather Forecast App

A dynamic and responsive weather application built with React that allows users to search for any city and view real-time weather conditions along with a 4-day forecast.

⸻

🚀 Features
- Search weather by city name
- Real-time weather data (temperature, humidity, wind, etc.)
- Toggle between Celsius and Fahrenheit
- 4-day forecast overview
- Error handling for invalid inputs or failed API calls
- Loading state while fetching data
- Responsive and modern UI design

⸻

🛠️ Technologies Used
- React (functional components + hooks)
- JavaScript (ES6)
- CSS (custom styling)
- OpenWeatherMap API

⸻

📦 Installation & Setup
1. Clone the repository:

git clone https://github.com/nateasseraf/weather_forecasting_app.git
cd weather_forecasting_app

2. Install dependencies:
    
npm install

3. Add your OpenWeatherMap API key

For simplicity in this project, the API key is currently hardcoded in the App.js file.

In a production environment, the API key should be stored securely using environment variables (a .env file) and not exposed in the source code.

4. Run the app:

npm start

The app will run at:
http://localhost:3000

⸻

📁 Project Structure

src/
components/
SearchBar.js
WeatherCard.js
ForecastList.js
ForecastItem.js
App.js
App.css
index.js
index.css

⸻

✅ Live Demo Link
- Access here: https://69d847237ceac443a517c813--eloquent-bienenstitch-1f3498.netlify.app

⸻

⚙️ How It Works
- The app fetches current weather data using the OpenWeatherMap API
- A second API call retrieves forecast data
- Forecast data is filtered to display one entry per day
- React state is used to manage:
- weather data
- forecast data
- loading state
- error handling
- unit selection

⸻

⚠️ Challenges Faced
- Environment variable issues: There were challenges getting the .env file to properly load in React, which led to API key errors (401). To ensure the app functioned correctly for submission, the API key was temporarily hardcoded.
- Handling forecast data: The OpenWeather API returns data in 3-hour intervals, so filtering it to display a clean daily forecast required additional logic
- UI layout issues: The forecast initially displayed in a vertical list instead of a grid. This was resolved by properly applying CSS Grid
- Weather icon consistency: The default API icons were not visually clear, so custom emoji-based icons were implemented based on weather conditions
- State management: Managing multiple states (weather, forecast, loading, error, unit toggle) required careful organization to avoid bugs and inconsistent UI behavior

⸻

💡 Future Improvements
- Add location-based weather (GPS)
- Add hourly forecast view
- Improve animations and transitions
- Save recent searches
