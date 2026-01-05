document.addEventListener("DOMContentLoaded", () => {
  let currentPage = 0;

  const pages = document.querySelector(".pages");
  const totalPages = document.querySelectorAll(".page").length;

  const prevArrow = document.getElementById("prevArrow");
  const nextArrow = document.getElementById("nextArrow");

  function updateView() {
    // move pages
    pages.style.transform = `translateX(-${currentPage * 100}vw)`;

    // PAGE 1 → only right arrow
    if (currentPage === 0) {
      prevArrow.style.display = "none";
      nextArrow.style.display = "flex";
    }
    // LAST PAGE → only left arrow
    else if (currentPage === totalPages - 1) {
      prevArrow.style.display = "flex";
      nextArrow.style.display = "none";
    }
    // MIDDLE PAGES → both arrows
    else {
      prevArrow.style.display = "flex";
      nextArrow.style.display = "flex";
    }
  }

  nextArrow.addEventListener("click", () => {
    if (currentPage < totalPages - 1) {
      currentPage++;
      updateView();
    }
  });

  prevArrow.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--;
      updateView();
    }
  });

  // initial state
  updateView();
});
