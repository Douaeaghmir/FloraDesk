import { fetchdata } from "./api.js";

const aromatiques = document.getElementById("Aromatique");
const interieur = document.getElementById("Plante_d'intérieur");
const arbre = document.getElementById("Arbre_fruitier");
const Succulente = document.getElementById("Succulente");
const ornementale = document.getElementById("Plante_ornementale");

async function affAllCards() {
    const data = await fetchdata();
    const flowers = data.plants;
    console.log(flowers)
    const categories = category(flowers);

    categories.aromatiques.forEach(flower => {
        aromatiques.innerHTML += dislayCards(flower);
    });
    categories.interieur.forEach(flower => {
        interieur.innerHTML += dislayCards(flower);
    })
    categories.arbre.forEach(flower => {
        arbre.innerHTML += dislayCards(flower);
    })
    categories.Succulente.forEach(flower => {
        Succulente.innerHTML += dislayCards(flower);
    })
    categories.ornementale.forEach(flower => {
        ornementale.innerHTML += dislayCards(flower);
    })
}
affAllCards();

function category(flowers) {
    const aromatiques = flowers.filter(flower => flower.category === "Aromatique")
    const interieur = flowers.filter(flower => flower.category === "Plante d'intérieur")
    const arbre = flowers.filter(flower => flower.category === "Arbre fruitier")
    const Succulente = flowers.filter(flower => flower.category === "Succulente")
    const ornementale = flowers.filter(flower => flower.category === "Plante ornementale")

    return { aromatiques, interieur, arbre, Succulente, ornementale }
}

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
        <button class="border border-pink-100 bg-pink-100 px-6 py-1 rounded text-pink-600 hover:text-pink-100 hover:bg-pink-600">Delete</button>
        </div>
    </div>`
}