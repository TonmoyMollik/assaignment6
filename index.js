document.getElementById("year").textContent = new Date().getFullYear();
const mensClothing = () => {
  const url = "https://fakestoreapi.com/products/category/men's%20clothing";
  const getData = fetch(url)
    .then((res) => res.json())
    .then((data) => clothing(data));
};

mensClothing();
const clothing = (cloths) => {
  const container = document.getElementById("cloth");
  container.innerHTML = "";

  cloths.forEach((cloth) => {
    console.log(cloth);
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="card bg-base-100 shadow-md">
        <figure class="h-100 overflow-hidden px-10 py-6 bg-[#E5E7EB]">
          <img class="w-[65%] sm:w-[50%] md:w-[85%] h-auto " src="${cloth.image} "/>
        </figure>
        <div class="p-5 text-gray-800 space-y-3">
          <div class="flex justify-between">
            <a href="#" class="bg-[#4F39F620] text-[#4F39F6] px-3 py-2 rounded-3xl">
              <h2 class="text-xs font-medium">
                ${cloth.category}
              </h2>
            </a>
            <p class="space-x-2"><i class="fa-solid fa-star text-orange-600"></i><span>${cloth.rating.rate}(${cloth.rating.count})</span></p>
          </div>
          <h2 class="text-base font-semibold line-clamp-1"> ${cloth.description}</h2>
          <p class="text-lg font-bold ">$ ${cloth.price}</p>
          <div class="flex gap-3 justify-between">
            <button onclick="openModal('${cloth.id}')" class="btn w-1/2 rounded-md text-gray-600">
              <i class="fa-regular fa-eye"></i>
              Details
            </button>
            <button class="btn rounded-md w-1/2 bg-[#4F39F6] text-gray-300">
              <i class="fa-solid fa-cart-shopping"></i>Add</button>
          </div>
        </div>
      </div>
    `;
    container.append(div);
  });
};

const openModal = (id) => {
  const url = `https://fakestoreapi.com/products/${id}`;
  const getData = fetch(url)
    .then((res) => res.json())
    .then((data) => modal(data));
};

function modal(cloth) {
  // Create dialog
  const modal = document.createElement("dialog");
  modal.className = "modal modal-bottom sm:modal-middle";

  modal.innerHTML = `
    <div class="p-5 bg-white w-120 text-gray-800 space-y-3">
      <form method="dialog">
          <button class="btn">Close</button>
        </form>
          <div class="flex justify-between">
            <a href="#" class="bg-[#4F39F620] text-[#4F39F6] px-3 py-2 rounded-3xl">
              <h2 class="text-xs font-medium">
                ${cloth.category}
              </h2>
            </a>
            <p class="space-x-2"><i class="fa-solid fa-star text-orange-600"></i><span>${cloth.rating.rate}(${cloth.rating.count})</span></p>
          </div>
          <h2 class="text-base font-semibold line-clamp-1"> ${cloth.description}</h2>
          <p class="text-lg font-bold ">$ ${cloth.price}</p>
          <div class="flex gap-3 justify-between">
            <button class="btn w-1/2 rounded-md text-gray-600">
              Buy Now
            </button>
            <button class="btn rounded-md w-1/2 bg-[#4F39F6] text-gray-300">
              <i class="fa-solid fa-cart-shopping"></i>Add</button>
          </div>
        </div>

  `;

  document.body.appendChild(modal);

  modal.showModal();

  // Remove modal from DOM when closed
  modal.addEventListener("close", () => {
    modal.remove();
  });
}
