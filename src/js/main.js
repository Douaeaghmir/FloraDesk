import { fetchdata } from "./api.js";

const click = document.getElementById("add");
const form = document.getElementById("plantForm")
const cancel = document.getElementById("cancel");
click.addEventListener('click', () => {

    form.classList.remove("hidden");
})
cancel.addEventListener('click', () => {
    form.classList.add("hidden");
})

document.addEventListener("click", async function (event) {
    if (event.target.classList.contains("btn-edit")) {
        const id = event.target.dataset.id;
        const data = await fetchdata();
        const plant = data.plants.find(p => p.id === id)
        console.log(plant);
    }
})