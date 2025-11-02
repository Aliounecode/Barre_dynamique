const searchInput = document.getElementById("search");
const listItems = document.querySelectorAll("#list li");

searchInput.addEventListener("input", function () {
  const searchValue = this.value.toLowerCase();

  listItems.forEach((item) => {
    const text = item.textContent.toLowerCase();
    if (text.includes(searchValue)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});
