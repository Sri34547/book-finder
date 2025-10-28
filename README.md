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
  :root {
  --bg: #f7fafc;
  --card: #ffffff;
  --accent: #2563eb;
  --muted: #6b7280;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: var(--bg);
  margin: 0;
  color: #111827;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  text-align: center;
  padding: 1.5rem;
  background: var(--accent);
  color: white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

h1 {
  margin: 0;
  font-size: 1.8rem;
}

.search-box {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  flex-wrap: wrap;
}

.search-box input {
  width: 250px;
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.search-box button {
  background: var(--accent);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  padding: 1rem;
}

.book {
  background: var(--card);
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.book img {
  width: 120px;
  height: 180px;
  object-fit: cover;
  border-radius: 6px;
  margin-bottom: 10px;
}

.book h3 {
  font-size: 1rem;
  margin: 0.4rem 0;
}

.book p {
  font-size: 0.9rem;
  color: var(--muted);
  margin: 0.2rem 0;
}

.book a {
  text-decoration: none;
  color: var(--accent);
  margin-top: 0.3rem;
}

footer {
  text-align: center;
  padding: 0.8rem;
  background: #e5e7eb;
  margin-top: auto;
}
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

async function fetchBooks() {
  const query = searchInput.value.trim();
  if (!query) {
    resultsDiv.innerHTML = "<p>Please enter a search term.</p>";
    return;
  }

  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      resultsDiv.innerHTML = "<p>No books found. Try another search!</p>";
      return;
    }

    resultsDiv.innerHTML = data.items
      .map((item) => {
        const info = item.volumeInfo;
        const title = info.title || "No title available";
        const authors = info.authors ? info.authors.join(", ") : "Unknown Author";
        const thumbnail = info.imageLinks?.thumbnail || "https://via.placeholder.com/120x180?text=No+Cover";
        const previewLink = info.previewLink || "#";

        return `
          <div class="book">
            <img src="${thumbnail}" alt="${title}" />
            <h3>${title}</h3>
            <p>${authors}</p>
            <a href="${previewLink}" target="_blank">Preview</a>
          </div>
        `;
      })
      .join("");
  } catch (error) {
    console.error(error);
    resultsDiv.innerHTML = "<p>Error fetching books. Please try again.</p>";
  }
}

searchBtn.addEventListener("click", fetchBooks);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") fetchBooks();
});


  <footer>
    <p>Powered by Google Books API</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
