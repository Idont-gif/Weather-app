# Weather App

A responsive React weather app with client-side Home, About, and Contact routes. Choose a city to view its current temperature, humidity, and conditions, and display the temperature in Celsius, Fahrenheit, or Kelvin. The selected unit is saved in browser local storage.

## Weather API

The app fetches current conditions from the [OpenWeatherMap Current Weather API](https://openweathermap.org/current). It uses the API's default Kelvin response and converts the temperature for the selected display unit.

## Setup

1. Install Node.js and npm.
2. Create an OpenWeatherMap account and obtain an API key.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Copy `.env.example` to `.env` and set your key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
   ```

   On PowerShell, copy the example file with:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

Restart the development server after changing `.env`.

## Other commands

```sh
npm run lint
npm run build
npm run preview
```

## API key note

Vite exposes variables prefixed with `VITE_` in the client bundle. Do not treat this key as secret; restrict it through your API provider where possible. Use a server-side proxy if the key must remain private. If a previously hard-coded key was committed or shared, revoke it and generate a replacement.
