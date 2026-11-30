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
        aromatiques.innerHTML += `
    <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-green-100 hover:shadow-lg transition duration-300 mx-10">
        <img src="${flower.image}" alt="${flower.name}"
             class="w-full h-60 object-cover">
        <div class="p-4">
            <h3 class="text-xl font-bold text-gray-800 mb-2">
                ${flower.name}
            </h3>
            <div class="flex items-center justify-between mb-4">
                <p class="text-gray-500 text-sm">
                    Quantity: ${flower.quantity}
                </p>
                <span class="text-lg font-bold text-green-700 font-['Robot']">
                    ${flower.price} DH
                </span>
            </div>
        </div>
    </div>`
    });
}
affAllCards();

function category(flowers) {
    const aromatiques = flowers.filter(flower => flower.category === "Aromatique")
    const interieur = flowers.filter(flower => flower.category === "Plante_d'intérieur")
    const arbre = flowers.filter(flower => flower.category === "Arbre_fruitier")
    const Succulente = flowers.filter(flower => flower.category === "Succulente")
    const ornementale = flowers.filter(flower => flower.category === "Plante_ornementale")

    return { aromatiques, interieur, arbre, Succulente, ornementale }
}