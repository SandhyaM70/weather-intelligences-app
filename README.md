# Weather Intelligence App

## Stack AI Foundation – AI Native App Building Level 2

### Live Application
https://weather-intelligences-app.pages.dev/

## 1. Project Overview

Weather Intelligence is a responsive weather dashboard built using Google AI Studio App Build. It allows users to search for cities and view current weather conditions, a 7-day weather forecast, temperature trends, and weather-based planning recommendations.

## 2. Technologies Used

- Google AI Studio App Build
- React
- TypeScript
- Vite
- Open-Meteo API
- GitHub
- Cloudflare Pages

## 3. API Integration

This application uses public Open-Meteo APIs without requiring API keys.

### Geocoding API
https://geocoding-api.open-meteo.com/v1/search

Purpose: Converts city names into geographical coordinates (latitude and longitude).

### Forecast API
https://api.open-meteo.com/v1/forecast

Purpose: Retrieves current weather conditions and 7-day forecast data.

## 4. Application Features

- Search weather by city name.
- Display current temperature and weather conditions.
- Show humidity and wind speed.
- Display a 7-day weather forecast.
- Visualize temperature trends using charts.
- Provide weather-based planning recommendations.
- Handle invalid city searches.
- Display loading indicators and API error messages.
- Responsive design for desktop and mobile devices.

## 5. Project Workflow

1. Built the Weather Intelligence App using Google AI Studio App Build.
2. Tested the application using live Open-Meteo weather data.
3. Connected Google AI Studio directly to GitHub.
4. Pushed the generated source code to the GitHub repository.
5. Connected the GitHub repository to Cloudflare Pages.
6. Configured the production build settings.
7. Deployed the application to Cloudflare Pages.
8. Validated the live application using different city searches.

## 6. Deployment Configuration

| Configuration | Value |
|---|---|
| Deployment Platform | Cloudflare Pages |
| Source Control | GitHub |
| Framework | Vite (if applicable) |
| Build Command | `npm run build` |
| Output Directory | `dist` (if applicable) |
| Production Branch | `main` |

## 7. Testing

The following test cases are used for application validation:

| Test Case | Expected Result |
|---|---|
| Search Chennai | Display Chennai weather |
| Search London | Display London weather |
| Search invalid city | Display city not found message |
| View forecast | Display 7-day forecast |
| Refresh browser | Application loads successfully |

## 8. Local Development

To run the application locally, ensure Node.js and npm are installed.

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd weather-intelligence-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## 9. Live Deployment

The application is deployed and accessible through Cloudflare Pages:

https://weather-intelligences-app.pages.dev/

## 10. Responsible AI and Data Usage

- Uses only public weather data from Open-Meteo.
- Does not require private API keys.
- Does not use personal, employee, or customer data.
- Weather recommendations are based on retrieved weather conditions.
- AI-generated application logic and outputs should be validated by human review.

## 11. Conclusion

The Weather Intelligence App demonstrates AI-assisted application development, direct GitHub integration, source-code management, Cloudflare Pages deployment, and live application validation using public weather APIs.
