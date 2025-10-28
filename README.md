<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Book Finder</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <h1>📚 Book Finder</h1>
    <p>Search for books using the Google Books API</p>
  </header>

  <main>
    <div class="search-box">
      <input type="text" id="searchInput" placeholder="Enter book title or author..." />
      <button id="searchBtn">Search</button>
    </div>

    <div id="results" class="results"></div>
  </main>

  <footer>
    <p>Powered by Google Books API</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
