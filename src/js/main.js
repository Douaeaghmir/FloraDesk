import { fetchdata, saveFlowers } from "./api.js";
import { validForm } from "./validation.js";
// import "./modifierPlant.js"
if (document.getElementById("Allplants")) {
    import("./render.js");
}
const click = document.getElementById("add");
const form = document.getElementById("plantForm")
const cancel = document.getElementById("cancel");
const editOverlay = document.getElementById("editOverlay");
const cancelEdit = document.getElementById("cancelEdit");

if (click && form && cancel) {
    click.addEventListener('click', () => {
        form.classList.remove("hidden");
    })
    cancel.addEventListener('click', () => {
        form.classList.add("hidden");
    })
}
if (cancelEdit && editOverlay) {
    cancelEdit.addEventListener("click", function () {
        editOverlay.classList.add("hidden");
    });

}

document.addEventListener("click", async function (event) {
    if (event.target.classList.contains("btn-edit")) {
        const id = event.target.dataset.id;
        const data = await fetchdata();
        console.log("Button ID:", id);
        console.log("Plants:", data.plants);
        const plant = data.plants.find(p => p.id === id)
        document.getElementById("editForm").dataset.id = id;
        document.getElementById("editName").value = plant.name;
        document.getElementById("editScientificName").value = plant.scientificName;
        document.getElementById("editCategory").value = plant.category;
        document.getElementById("editExposition").value = plant.exposition;
        document.getElementById("editWatering").value = plant.watering;
        document.getElementById("editQuantity").value = plant.quantity;
        document.getElementById("editPrice").value = plant.price;
        document.getElementById("editImage").value = plant.image;

        document.getElementById("editOverlay").classList.remove("hidden");
    }
})

const nameInput = document.getElementById("name");
const scientificNameInput = document.getElementById("scientificName");
const categoryInput = document.getElementById("category");
const expositionInput = document.getElementById("exposition")
const wateringInput = document.getElementById("watering");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");

if(form)
{
form.addEventListener("submit", async function (event) {
    // event.preventDefault();
    const valid = validForm(nameInput.value, scientificNameInput.value, quantityInput.value, priceInput.value, imageInput.value)
    if (!valid)
        return;
    const data = await fetchdata();

    const flowers = data.plants;

    const newPlant = {
        id: `plt-${flowers.length + 1}`,
        name: nameInput.value,
        scientificName: scientificNameInput.value,
        category: categoryInput.value,
        exposition: expositionInput.value,
        watering: wateringInput.value,
        quantity: Number(quantityInput.value),
        price: Number(priceInput.value),
        image: imageInput.value
    }
    flowers.push(newPlant);
    saveFlowers(flowers);

})
}
// window.addEventListener("load", function () {
//     console.log(document.getElementById("editForm"));
// });
const editname = document.getElementById("editName");
const editSCname = document.getElementById("editScientificName")
const editCategory = document.getElementById("editCategory");
const editQuantity = document.getElementById("editQuantity");
const editprice = document.getElementById("editPrice")
const editimg = document.getElementById("editImage")
const editForm = document.getElementById("editForm");
if(editForm)
{
editForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const valid = validForm(editname.value, editSCname.value, editQuantity.value, editprice.value, editimg.value)
    if (!valid)
        return;
    const data = await fetchdata();
    const flowers = data.plants;

    const id = editForm.dataset.id;
    const plant = flowers.find(p => p.id === id);

    plant.name = editname.value;
    plant.scientificName = editSCname.value;
    plant.category = editCategory.value;
    plant.exposition = document.getElementById("editExposition").value;
    plant.watering = document.getElementById("editWatering").value;
    plant.quantity = Number(editQuantity.value);
    plant.price = Number(editprice.value);
    plant.image = editimg.value;

    saveFlowers(flowers);
//     console.log("Updated plant:", plant);
// console.log("LocalStorage:", JSON.parse(localStorage.getItem("flowers")));
    editForm.reset();
    document.getElementById("editOverlay").classList.add("hidden");

    window.location.reload();
});
}
document.addEventListener("click", async function (event) {
    if (event.target.classList.contains("btn-delete")) {
        const confirmation = confirm("Are you sure you want to delete this plant?");
        if (confirmation) {
            const id = event.target.dataset.id;

            const data = await fetchdata();
            const flowers = data.plants;

            const newFlowers = flowers.filter(plant => plant.id !== id);

            saveFlowers(newFlowers);

            window.location.reload();
        }
    }
})