// Single product details
const loadProductDetail = async (id) => {
  const url = `https://fakestoreapi.com/products/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayProductDetail(details);
};

const displayProductDetail = (product) => {
  const detailsModal = document.getElementById("detail-container");
  detailsModal.innerHTML = `
      <div>
      <h2 class="text-xl font-bold pb-5">Product Name : ${product.title}</h2>
      <p>Description: ${product.description}</p>
      <p>Price : <span class="font-bold">${product.price}</span></p>
      <p>Rating : <span class="font-bold">${product.rating.rate}</span></p>
      <button class="btn btn-primary px-10 my-5">Add to Cart</button>
      <button class="btn btn-outline px-10 my-5">Buy Now</button>
    </div>
  `;
  document.getElementById("my_modal_5").showModal();
};

//  Load All Products
const allProductsUrl = "https://fakestoreapi.com/products";

const loadProducts = () => {
  fetch(allProductsUrl)
    .then((res) => res.json())
    .then((json) => displayProducts(json));
};

const displayProducts = (products) => {
  const productsContainer = document.getElementById("container");
  productsContainer.innerHTML = "";

  for (let product of products) {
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

              <button class="btn btn-outline btn-primary" onclick="loadProductDetail(${product.id})">Details</button>
              <dialog id="my_modal_5" class="modal modal-bottom sm:modal-middle">
              <div class="modal-box">
                <div id="detail-container"></div>
              <div class="modal-action">
                <form method="dialog">
              <!-- if there is a button in form, it will close the modal -->
                  <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">X</button>
                </form>
              </div>
              </div>
              </dialog>
              <button class="btn btn-primary px-10">Add</button>
            </div>
          </div>
        </div>
  `;

    productsContainer.append(cardDiv);
  }
};

loadProducts();

//  Load category

const categoryUrl = "https://fakestoreapi.com/products/categories";

const loadCategories = () => {
  fetch(categoryUrl)
    .then((res) => res.json())
    .then((json) => displayCategories(json));
};

const displayCategories = (categories) => {
  const catContainer = document.getElementById("cat-container");
  catContainer.innerHTML = "";

  for (let cat of categories) {
    const categoryDiv = document.createElement("button");
    categoryDiv.innerHTML = `
                  <a class="btn btn-outline btn-primary rounded-full" onclick=("loadCategoryProducts(${cat})">${cat}</a>
    `;
    catContainer.append(categoryDiv);
  }
};

loadCategories();

// load products by category

const loadCategoryProducts = (category) => {
  const catProductUrl = `https://fakestoreapi.com/products/category/${category}`;
  fetch(catProductUrl)
    .then((res) => res.json())
    .then((json) => console.log(json));
};
