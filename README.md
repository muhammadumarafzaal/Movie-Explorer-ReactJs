# 🎬 Movie Explorer - ReactJS

A modern, responsive movie exploration application built with React, featuring real-time movie search powered by the OMDb API.

![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3.1-purple?logo=vite)
![React Router](https://img.shields.io/badge/React%20Router-6+-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🔍 **Real-time Movie Search** - Search millions of movies using OMDb API
- 🎯 **Detailed Movie Information** - View comprehensive details including plot, cast, ratings, and awards
- 📄 **Pagination** - Browse through search results with easy pagination
- 📱 **Fully Responsive Design** - Optimized for mobile, tablet, and desktop devices
- 🎨 **Modern UI** - Beautiful dark theme with smooth animations and transitions
- ⭐ **IMDb Ratings** - Color-coded ratings for quick reference
- 🚀 **Fast Performance** - Built with Vite for lightning-fast development and production builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **API**: OMDb API
- **Styling**: CSS3 (Grid, Flexbox, Animations)
- **State Management**: React Hooks (useState, useEffect, useRef)

## 📋 React Hooks Used

- **useState()** - Managing search results, loading states, pagination, and error handling
- **useEffect()** - Fetching movie details and side effects
- **useRef()** - Direct DOM manipulation for search input focus management

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- OMDb API Key (get one at [www.omdbapi.com](http://www.omdbapi.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadumarafzaal/Movie-Explorer-ReactJs.git
   cd Movie-Explorer-ReactJs/my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up API Key**
   - The API key is already configured in `src/services/movieService.js`
   - To use your own key, update the `API_KEY` variable in the file

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:5173/`

## 📁 Project Structure

```
my-app/
├── src/
│   ├── pages/
│   │   ├── HomePage.jsx          # Main search page
│   │   └── MovieDetail.jsx       # Movie details page
│   ├── components/
│   │   └── MovieCard.jsx         # Reusable movie card component
│   ├── services/
│   │   └── movieService.js       # OMDb API integration
│   ├── styles/
│   │   ├── HomePage.css          # Home page styles
│   │   ├── MovieCard.css         # Movie card styles
│   │   └── MovieDetail.css       # Movie detail page styles
│   ├── App.jsx                   # Main app component with routing
│   ├── App.css                   # Global styles
│   └── main.jsx                  # Entry point
├── index.html                    # HTML template
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── package.json                 # Project dependencies
```

## 🎮 How to Use

### Search for Movies
1. Enter a movie, TV show, or episode title in the search box
2. Click the "Search" button or press Enter
3. Browse through the search results

### View Movie Details
1. Click on any movie card from the search results
2. View comprehensive information including:
   - Movie poster
   - Plot summary
   - Cast and crew
   - Ratings and awards
   - Box office information
   - Language and country details

### Navigation
- Use the "Back to Search" button to return to the home page
- Use pagination buttons to browse through results
- Each page displays 10 results

## 📦 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎨 Design Features

### Color Scheme
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #ec4899 (Pink)
- **Background**: #0f172a (Dark Blue)
- **Cards**: #1e293b (Slate)

### Responsive Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

### Animations
- Smooth page transitions
- Card hover effects
- Loading spinner
- Pagination transitions

## 🔌 API Integration

The application uses the **OMDb API** for movie data:

```javascript
// Search movies
GET http://www.omdbapi.com/?s={query}&page={page}&apikey={API_KEY}

// Get movie details
GET http://www.omdbapi.com/?i={imdbID}&plot=full&apikey={API_KEY}
```

## 🐛 Troubleshooting

### Movies not loading?
- Check your internet connection
- Verify the OMDb API key is valid
- Check browser console for errors

### Styling issues?
- Clear browser cache (Ctrl+Shift+Delete)
- Restart the development server

### Port already in use?
- Kill the process on port 5173 or specify a different port:
  ```bash
  npm run dev -- --port 3000
  ```

## 📄 Environment Setup

No `.env` file required - the API key is hardcoded in development. For production, consider moving the API key to an environment variable.

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

## 📝 Contributing

Contributions are welcome! Feel free to fork the repository and submit pull requests.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

- **Author**: Muhammad Umar Afzaal
- **Email**: umarafzaal182@gmail.com
- **GitHub**: [@muhammadumarafzaal](https://github.com/muhammadumarafzaal)

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OMDb API for providing movie data
- React and Vite communities
- All contributors and supporters

## 🔗 Useful Links

- [OMDb API Documentation](http://www.omdbapi.com/)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)

---

**Made with ❤️ by Muhammad Umar Afzaal**

Happy Exploring! 🍿🎬
