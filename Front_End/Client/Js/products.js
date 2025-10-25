// product filtering by price

const filter = document.getElementById("priceFilter");

const container = document.getElementById("productContainer");

filter.addEventListener("change", () => {
  const products = Array.from(container.getElementsByClassName("product-card"));

  const value = filter.value;

  products.sort((a, b) => {
    const priceA = parseInt(a.dataset.price);

    const priceB = parseInt(b.dataset.price);

    if (value === "low") return priceA - priceB;

    if (value === "high") return priceB - priceA;

    return 0;
  });

  products.forEach((p) => container.appendChild(p));
});

console.log(filter.value);

console.log(container.getElementsByClassName("product-card"));

const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", () => {
  const products = Array.from(container.getElementsByClassName("product-card"));
  const searchTerm = searchBox.value.toLowerCase();

  products.forEach((product) => {
    const title = product
      .querySelector(".card-title")
      .textContent.toLowerCase();
    if (title.includes(searchTerm)) {
      product.style.display = "";
    } else {
      product.style.display = "none";
    }
  });
});
