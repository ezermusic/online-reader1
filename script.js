const bookContent = [
  "Page 1: Welcome to the Online Book Reader. This is a demo book to showcase functionality.",
  "Page 2: You can navigate between pages, search for content, and adjust settings.",
  "Page 3: Enjoy reading in light mode or dark mode.",
  "Page 4: Bookmarks allow you to save your progress and pick up where you left off."
];

let currentPage = 0;

// Load content
const bookDisplay = document.getElementById("book-content");
const searchBox = document.getElementById("search-box");

function renderPage(page) {
  bookDisplay.textContent = bookContent[page];
}

function saveBookmark() {
  localStorage.setItem("bookmark", currentPage);
  alert("Bookmark saved!");
}

function loadBookmark() {
  const savedPage = localStorage.getItem("bookmark");
  if (savedPage) {
    currentPage = parseInt(savedPage, 10);
    renderPage(currentPage);
  }
}

document.getElementById("prev-page").addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage(currentPage);
  }
});

document.getElementById("next-page").addEventListener("click", () => {
  if (currentPage < bookContent.length - 1) {
    currentPage++;
    renderPage(currentPage);
  }
});

document.getElementById("toggle-dark-mode").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("bookmark").addEventListener("click", saveBookmark);

searchBox.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const match = bookContent.find((page) =>
    page.toLowerCase().includes(query)
  );

  if (match) {
    const pageIndex = bookContent.indexOf(match);
    currentPage = pageIndex;
    renderPage(pageIndex);
  }
});

// Initialize reader
renderPage(currentPage);
loadBookmark();
