export async function fetchdata() {
    try {
        const saveFlowers = localStorage.getItem("flowers")

        if(saveFlowers !== null)
        {
            return {
                plants : JSON.parse(saveFlowers)
            }
        }
        // console.log("Chargement des données...");
        const response = await fetch("./data/flowers.json")

        if (!response.ok) {
            throw new Error("Erreur lors du chargement !");
        }
        const data = await response.json();
        // console.log(data.plants)
        console.log(data.plants)
        localStorage.setItem("flowers" , JSON.stringify(data.plants))
        // console.log("Données chargées avec succès !");

        return data;
    }
    catch(error){
        console.log("erreur : " , error.message);
        return {plants: []};
    }
}
export function saveFlowers(flowers) {
    localStorage.setItem("flowers", JSON.stringify(flowers));
}