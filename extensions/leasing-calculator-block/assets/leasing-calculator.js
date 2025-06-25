document.addEventListener("DOMContentLoaded", function () {
  const price = parseFloat(document.querySelector('[data-product-price]').dataset.productPrice);
  const depositInput = document.getElementById("leasing-deposit");
  const remainingInput = document.getElementById("leasing-remaining");
  const monthsInput = document.getElementById("leasing-months");
  const resultElement = document.getElementById("leasing-rate");
  const interestRate = 0.0803;

  function calculateRate() {
    const deposit = parseFloat(depositInput.value);
    const remaining = parseFloat(remainingInput.value);
    const months = parseInt(monthsInput.value);

    const base = price - deposit - remaining;
    if (base <= 0 || months <= 0 || deposit + remaining > price) {
      resultElement.textContent = "Rate: Nevalidne vrednosti";
      return;
    }

    const rate = base / months + (base * interestRate) / 12;
    resultElement.textContent = "Rate: " + rate.toFixed(2) + " EUR / mesec";
  }

  depositInput.addEventListener("input", calculateRate);
  remainingInput.addEventListener("input", calculateRate);
  monthsInput.addEventListener("input", calculateRate);

  calculateRate(); // inicijalni prikaz
});
