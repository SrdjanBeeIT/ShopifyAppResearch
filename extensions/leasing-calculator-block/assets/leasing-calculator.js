document.addEventListener("DOMContentLoaded", function () {
  const price = parseFloat(document.querySelector('[data-product-price]').dataset.productPrice);

  const sliders = [
    {
      input: document.getElementById("leasing-deposit"),
      bubble: document.getElementById("deposit-bubble"),
      format: (val) => `${val}€`
    },
    {
      input: document.getElementById("leasing-remaining"),
      bubble: document.getElementById("remaining-bubble"),
      format: (val) => `${val}€`
    },
    {
      input: document.getElementById("leasing-months"),
      bubble: document.getElementById("months-bubble"),
      format: (val) => `${val} meseci`
    }
  ];

  const rateEl = document.getElementById("leasing-rate");
  const interestRate = 0.0803;

  function setBubblePosition(slider, bubble) {
    const val = (slider.value - slider.min) / (slider.max - slider.min);
    const percent = val * 100;
    bubble.style.left = `${percent}%`;
  }

  function updateUI() {
    let deposit = parseFloat(sliders[0].input.value);
    let remaining = parseFloat(sliders[1].input.value);
    let months = parseInt(sliders[2].input.value);

    // update bubbles
    sliders.forEach(s => {
      s.bubble.innerText = s.format(s.input.value);
      setBubblePosition(s.input, s.bubble);
    });

    const base = price - deposit - remaining;
    if (base <= 0 || months <= 0 || deposit + remaining > price) {
      rateEl.textContent = "Rate: Nevalidne vrednosti";
      return;
    }

    const rate = base / months + (base * interestRate) / 12;
    rateEl.textContent = "Rate: " + rate.toFixed(2) + " EUR / mesec";
  }

  sliders.forEach(s => {
    s.input.addEventListener("input", updateUI);
  });

  updateUI(); // initial
});
