document.addEventListener("DOMContentLoaded", function () {
  const price = parseFloat(document.querySelector('[data-product-price]').dataset.productPrice);

  // Čitamo kamatu iz data atributa (iz admin panela)
  const leasingData = document.getElementById("leasing-data");
  const interestRateProc = parseFloat(leasingData.dataset.interest);
  const interestRate = interestRateProc/100;

  // Svi slajderi + njihovi bubble-ovi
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

  function setBubblePosition(slider, bubble) {
    const val = (slider.value - slider.min) / (slider.max - slider.min);
    const percent = val * 100;
    bubble.style.left = `${percent}%`;
  }

  function updateUI() {
    const deposit = parseFloat(sliders[0].input.value);
    const remaining = parseFloat(sliders[1].input.value);
    const months = parseInt(sliders[2].input.value);

    // Ažuriraj tekst i poziciju za sve bubble-ove
    sliders.forEach(s => {
      s.bubble.innerText = s.format(s.input.value);
      setBubblePosition(s.input, s.bubble);
    });

    const base = price - deposit - remaining;

    // Validacija: uloga + remaining ne smeju preći cenu, rata mora biti pozitivna
    if (base <= 0 || months <= 0 || deposit + remaining > price) {
      rateEl.textContent = "Rate: Nevalidne vrednosti";
      return;
    }

    const rate = base / months + (base * interestRate) / 12;

    rateEl.textContent = "Rate: " + rate.toFixed(2) + " EUR / mesec";
    
  }

  // Event listener za sve slidere
  sliders.forEach(s => {
    s.input.addEventListener("input", updateUI);
  });

  updateUI(); // inicijalni prikaz
});
