const url = "https://fakestoreapi.com/products";

const loadProducts = () => {
  fetch(url)
    .then((res) => res.json())
    .then((json) => displayTopProducts(json));
};

const displayTopProducts = (products) => {
  const topProducts = products.slice(0, 4);
  const productsContainer = document.getElementById("trending-container");
  productsContainer.innerHTML = "";

  for (let product of topProducts) {
    const cardDiv = document.createElement("div");
    cardDiv.innerHTML = `
  <div class="m-5 h-96 card bg-base-100 w-64 shadow-sm">
          <figure>
            <img
              class="w-64 h-48 object-fill"
              src=${product.image}
              alt="Bag"
            />
          </figure>
          <div class="card-body">
          <button class="btn rounded-lg bg-blue-100 w-40 h-6">${product.category}</button>
            <h2 class="card-title">
              <p class="truncate">${product.title}</p>
              <div class="flex"><i class="fa-solid fa-star pt-1 text-yellow-500"></i>${product.rating.rate}</div>
            </h2>
        <p class="font-bold text-xl">${product.price}$</p>
            <div class="card-actions justify-around">
              <button class="btn btn-outline btn-primary">Details</button>
              <button class="btn btn-primary px-10">Add</button>
            </div>
          </div>
        </div>
  `;

    productsContainer.append(cardDiv);
  }
};

loadProducts();
