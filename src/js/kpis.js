import { fetchdata } from "./api.js";

const plant = document.getElementById("all");
const total = document.getElementById("total");
const money = document.getElementById("moneytotal");
async function calcul() {
    const all = await fetchdata();
    const result = all.plants;
    let sum = 0;
    let moneyAll = 0;
    plant.textContent = result.length;

    for (let i = 0; i < result.length; i++) {
        sum += result[i].quantity;
        moneyAll += result[i].price * result[i].quantity;
    }
    total.textContent = sum;
    money.textContent = moneyAll;
}
calcul();
