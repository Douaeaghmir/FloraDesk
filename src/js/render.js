import { fetchdata } from "./api.js";
import { sortPlants } from "./sort.js";
import { filterPlants } from "./filters.js";
import { paginationPlant } from "./pagination.js"
import "./api.js"
const Allplants = document.getElementById("Allplants");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortOrder = document.getElementById("sortOrder");

const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const pageInfo = document.getElementById("pageInfo");

let current = 1;
let NumOfPage = 9;
let flowers = [];

async function affAllCards() {
    const data = await fetchdata();

    flowers = data.plants;

    updatePlants();
}
function displayCards(plants) {
    Allplants.innerHTML = "";
    if (plants.length === 0) {
        Allplants.innerHTML = `
            <p class="col-span-full text-center text-gray-500 text-lg font-semibold py-10">
                Aucune plante trouvée 🌱
            </p>
        `;
        return;
    }
    plants.forEach(flower => {
        Allplants.innerHTML += dislayCards(flower);
    });
}
affAllCards();
let totalPages = 1;

function updatePlants() {
    let filteredFlowers = filterPlants(
        flowers,
        searchInput.value,
        categoryFilter.value
    );

    filteredFlowers = sortPlants(filteredFlowers, sortOrder.value);

    totalPages = Math.ceil(filteredFlowers.length / NumOfPage);

    if (current > totalPages) {
        current = totalPages || 1;
    }
    const paginatedFlowers = paginationPlant(
        filteredFlowers,
        current,
        NumOfPage
    );

    displayCards(paginatedFlowers);

    pageInfo.textContent = `Page ${current} / ${totalPages || 1}`;

    prevPage.disabled = current=== 1;
    nextPage.disabled = current >= totalPages || totalPages === 0;
}
prevPage.addEventListener("click", () => {
    if (current > 1) {
        current--;
        updatePlants();
    }
});

nextPage.addEventListener("click", () => {
    if (current < totalPages) {
        current++;
        updatePlants();
    }
});
searchInput.addEventListener("input", updatePlants);
categoryFilter.addEventListener("change", updatePlants);
sortOrder.addEventListener("change", updatePlants);
function dislayCards(flower) {
    return `
    <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-green-100 hover:shadow-lg transition duration-300 mx-10">
        <img src="${flower.image}" alt="${flower.name}"
             class="w-full h-60 object-cover">
        <div class="p-4">
            <div class="flex items-center justify-between">
            <h3 class="text-xl font-bold text-gray-800 mb-2">
                ${flower.name}
            </h3>
            ${flower.quantity < 6 ? `<p class="text-red-600 border border-red-100 rounded bg-red-100 py-1 px-2 mb-2 font-['poppins']">Critique stock</p>` : ''}
            </div>
            <div class="flex items-center justify-between mb-4">
                <p class="text-gray-500 text-sm">
                    Quantity: ${flower.quantity}
                </p>
                <span class="text-lg font-bold text-green-700 font-['Robot']">
                    ${flower.price} DH
                </span>
            </div>
        </div>
                <div class="p-4 flex items-center justify-between">
        <button  data-id="${flower.id}" class="btn-edit border border-green-100 bg-green-100 px-6 py-1 rounded text-green-600 hover:text-green-100 hover:bg-green-600">Edit</button>
        <button data-id="${flower.id}" class="btn-delete border border-pink-100 bg-pink-100 px-6 py-1 rounded text-pink-600 hover:text-pink-100 hover:bg-pink-600">Delete</button>
        </div>
    </div>`
}