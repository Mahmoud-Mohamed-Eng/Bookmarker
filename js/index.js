var docName = document.getElementById("site-name");
var siteURL = document.getElementById("site-url");
var submitBtn = document.querySelector(".sub-button");
var tableContent = document.getElementById("tableContent");

var bookmarks = [];

if (localStorage.getItem("bookmarksList")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
  displayAllBookmarks();
}

function displayAllBookmarks() {
  tableContent.innerHTML = "";
  for (var i = 0; i < bookmarks.length; i++) {
    var bookmark = bookmarks[i];
    var userURL = bookmark.siteURL;
    var newRow = `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmark.siteName}</td>
        <td>
          <button class="btn btn-visit btn-success" data-index="${i}">
            <i class="fa-solid fa-eye pe-2"></i>Visit
          </button>
        </td>
        <td>
          <button class="btn btn-delete btn-danger pe-2" data-index="${i}">
            <i class="fa-solid fa-trash-can"></i> Delete
          </button>
        </td>
      </tr>
    `;
    tableContent.innerHTML += newRow;
  }

  document.querySelectorAll(".btn-delete").forEach((btn) => {
    btn.addEventListener("click", deleteBookmark);
  });

  document.querySelectorAll(".btn-visit").forEach((btn) => {
    btn.addEventListener("click", visitWebsite);
  });
}

function deleteBookmark(e) {
  var index = e.currentTarget.dataset.index;
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
  displayAllBookmarks();
}

function visitWebsite(e) {
  var index = e.currentTarget.dataset.index;
  var userURL = bookmarks[index].siteURL;
}

submitBtn.addEventListener("click", function () {
  if (docName.value.trim() !== "" && siteURL.value.trim() !== "") {
    var bookmark = {
      siteName: capitalize(docName.value),
      siteURL: siteURL.value.trim(),
    };

    bookmarks.push(bookmark);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayAllBookmarks();
    clearInput();
  }
});

function clearInput() {
  docName.value = "";
  siteURL.value = "";
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}