const card = document.getElementById("cards")
 function aff()
{
const movie = fetch("./data/flowers.json")
    .then(response => response.json())
    .then(data =>

        data.plants.slice(0 , 3).forEach(plant => {
            card.innerHTML += `
    <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-green-100 hover:shadow-lg transition duration-300">

        <img src="${plant.image}" alt="${plant.name}"
             class="w-full h-60 object-cover">

        <div class="p-4">

            <h3 class="text-xl font-bold text-gray-800 mb-2">
                ${plant.name}
            </h3>
            <div class="flex items-center justify-between mb-4">

                <p class="text-gray-500 text-sm">
                    Quantity: ${plant.quantity}
                </p>
                <span class="text-lg font-bold text-green-700 font-['Robot']">
                    ${plant.price} DH
                </span>
            </div>
        </div>
        <div class="p-4 flex items-center justify-between">
        <button data-id="${plant.id}" class="btn-edit border border-green-100 bg-green-100 px-6 py-1 rounded text-green-600 hover:text-green-100 hover:bg-green-600">Edit</buttom>
        <button  data-id="${plant.id}" class="btn-delete border border-pink-100 bg-pink-100 px-6 py-1 rounded text-pink-600 hover:text-pink-100 hover:bg-pink-600">Delete</button>
        </div>
    </div>`     
        })
    )
}
aff();