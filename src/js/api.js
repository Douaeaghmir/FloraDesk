export async function fetchdata() {
    try {
        console.log("Chargement des données...");
        const response = await fetch("./data/flowers.json")

        if (!response.ok) {
            throw new Error("Erreur lors du chargement !");
        }
        const flowers = await response.json();
        console.log("Données chargées avec succès !");

        return flowers;
    }
    catch(error){
        console.log("erreur : " , error.message);
        return [];
    }
}
