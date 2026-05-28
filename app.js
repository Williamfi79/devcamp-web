const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".course-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const shouldShow = selected === "todos" || card.dataset.type === selected;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
