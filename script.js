document.addEventListener('DOMContentLoaded', function () {
    const searchQuery = document.getElementById('searchQuery');
    const searchBtn = document.getElementById('searchBtn');
    const movieResults = document.getElementById('movieResults');
  
    // Listen for search button click
    searchBtn.addEventListener('click', function () {
      const query = searchQuery.value.trim();
      if (query !== '') {
        fetchMovies(query);
      } else {
        alert('Please enter a movie title to search.');
      }
    });
  
    // Fetch movies from the OMDb API
    async function fetchMovies(query) {
      const apiKey = 'deb8bef4'; // Replace with your OMDb API key
      const url = `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`;
      
      try {
        const response = await fetch(url);
        const data = await response.json();
    
        if (data.Response === 'True') {
          displayMovies(data.Search);
        } else {
          alert('No movies found.');
          movieResults.innerHTML = '';
        }
      } catch (error) {
        alert('An error occurred while fetching the movie data.');
      }
    }
  
    // Display movie cards
    function displayMovies(movies) {
      movieResults.innerHTML = ''; // Clear previous results
      
      movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        const movieImage = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image';
        movieCard.innerHTML = `
          <img src="${movieImage}" alt="${movie.Title}" />
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
        `;
  
        // Add event listener to each movie card to redirect to YouTube
        movieCard.addEventListener('click', function () {
          openVideoPlayer(movie.Title);
        });
        
        movieResults.appendChild(movieCard);
      });
    }
  
    // Redirect to YouTube search for the movie
    function openVideoPlayer(movieTitle) {
      // Construct YouTube search URL based on movie title
      const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(movieTitle + " trailer")}`;
      
      // Open the YouTube search results in a new tab
      window.open(youtubeUrl, '_blank');
    }
  });
  