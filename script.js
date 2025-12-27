const addBookmarkBtn = document.getElementById("add-bookmark");
const bookmarkUrl = document.getElementById("bookmarkUrl");
const bookmarkName = document.getElementById("bookmarkName");
const bookmarkList = document.getElementById("bookmark-list");

document.addEventListener("DOMContentLoaded", loadBookmark);

addBookmarkBtn.addEventListener("click", () => {
  const name = bookmarkName.value.trim();
  const url = bookmarkUrl.value.trim();

  if (!name || !url) {
    alert("Please Enter Valid Bookmark name & Bookmark Url");
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    alert("Please enter url with http:// or https://");
    return;
  }

  bookmarkName.value = "";
  bookmarkUrl.value = "";
  addBookmark(name, url);
  saveBookMark(name, url);
});

function addBookmark(name, url) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    bookmarkList.removeChild(li);
    removeLocalStorage(name, url);
  });
  li.appendChild(link);
  li.appendChild(removeBtn);
  bookmarkList.appendChild(li);
}

const getBookmark = () => {
  const bookmark = localStorage.getItem("book")
    ? JSON.parse(localStorage.getItem("book"))
    : [];

  return bookmark;
};

function saveBookMark(name, url) {
  const bookmark = getBookmark();
  bookmark.push({ name, url });
  localStorage.setItem("book", JSON.stringify(bookmark));
}

function loadBookmark() {
  const bookmark = getBookmark();
  bookmark.forEach((book) => addBookmark(book.name, book.url));
}
function removeLocalStorage(name, url) {
  let bookmark = getBookmark();
  bookmark = bookmark.filter((book) => book.name !== name || book.url !== url);
  localStorage.setItem("book", JSON.stringify(bookmark));
}
