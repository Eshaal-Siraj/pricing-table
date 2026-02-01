const toggle = document.querySelector(".toggle");
const prices = document.querySelectorAll(".price");
let yearly = false;

toggle.addEventListener("click", () => {
  yearly = !yearly;
  toggle.classList.toggle("active");

  prices.forEach(price => {
    const amount = price.querySelector(".amount");
    const newPrice = yearly
      ? price.dataset.year
      : price.dataset.month;

    amount.textContent = newPrice;
  });
});
