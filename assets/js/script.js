document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-success");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const itemName = button.closest(".card-body").querySelector(".card-title").textContent;
      alert(`${itemName} added to cart!`);
    });
  });
});
