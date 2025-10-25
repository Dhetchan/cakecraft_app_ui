const homeOption = document.getElementById("homeOption");
const pickupOption = document.getElementById("pickupOption");

function selectDelivery(option) {
  homeOption.classList.remove("active");
  pickupOption.classList.remove("active");

  if (option === "home") {
    homeOption.classList.add("active");
    document.getElementById("homeDelivery").checked = true;
  } else {
    pickupOption.classList.add("active");
    document.getElementById("pickup").checked = true;
  }
}

homeOption.addEventListener("click", () => selectDelivery("home"));
pickupOption.addEventListener("click", () => selectDelivery("pickup"));

//payment methods

const paymentCards = document.querySelectorAll(".payment-card");

paymentCards.forEach(card => {
  card.addEventListener("click", () => {
    paymentCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    card.querySelector("input").checked = true;
  });
});
