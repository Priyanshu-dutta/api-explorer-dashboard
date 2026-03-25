# 🚀 API Explorer Dashboard

A stunning, responsive API Playground showcasing modern web development techniques. This project demonstrates how to effectively consume and display data from multiple free public APIs using both **Vanilla JavaScript/HTML/CSS** and a modern **React (Vite) + Tailwind CSS v4** stack.

![API Explorer Dashboard Preview](https://via.placeholder.com/800x400.png?text=API+Explorer+Dashboard+Preview) <!-- Replace with an actual screenshot URL if available -->

## ✨ Features

- **Dual Implementation**: Explore the foundation in Vanilla JS and the production-level evolution in React.
- **Glassmorphism UI**: A premium, modern dashboard aesthetic featuring layered blur effects, semi-transparent panels, and soft shadows.
- **Dark & Light Mode**: Seamless theme switching with persistent state saved via `localStorage`.
- **2x2 Grid Layout**: View all four API interactions simultaneously on a responsive dashboard matrix.
- **Fluid Animations**: High-quality entrance, exit, and interaction animations powered by Framer Motion.
- **Robust Error Handling**: Graceful loading states (skeletons/shimmers) and error catchers.

## 📦 Integrated APIs

The dashboard interfaces simultaneously with the following endpoints:

1. **[Dog CEO API](https://dog.ceo/dog-api/)**: Fetches random dog images and dynamically extracts the breed from the URL payload. Includes a one-click "Copy Image URL" function.
2. **[Official Joke API](https://github.com/15Dkatz/official_joke_api)**: Pulls random programming and general jokes, rendering the setup and hiding the punchline behind a click reveal. Includes a "Favorite" function.
3. **[Random User API](https://randomuser.me/)**: Generates complete dummy profiles containing high-quality images, locations, ages, and contact information. Features a 3D flip-card interaction.
4. **[REST Countries API](https://restcountries.com/)**: Features a debounced search input to query real-time statistical data for any global nation, including flags, population parameters, and fun facts (currencies, languages).

## 🛠️ Tech Stack

### React Version (Recommended)
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v4 (Using native `@tailwindcss/vite` and `@theme` variables)
- **Animations**: Framer Motion
- **Data Fetching**: Axios
- **Icons & Effects**: React Icons, `react-hot-toast`, `tsparticles`

### Vanilla Version
- HTML5 / CSS3 (CSS Variables for theming)
- Vanilla JavaScript (Async/Await, Fetch API, DOM Manipulation)
- FontAwesome Icons

## 🚀 Getting Started

### Running the React Application
1. Navigate into the React directory:
   ```bash
   cd react-playground
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

### Running the Vanilla Prototype
1. Simply open the `index.html` file located in the project root directory in any modern web browser.
   ```bash
   open index.html
   ```

## 🤝 Contribution
Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
