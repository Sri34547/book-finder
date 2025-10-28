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
