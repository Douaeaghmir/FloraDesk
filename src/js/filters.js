export function filterPlants(plants, searchValue, categoryValue) {

    let filteredFlowers = plants;

    filteredFlowers = filteredFlowers.filter(flower =>
        flower.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    if (categoryValue !== "all") {
        filteredFlowers = filteredFlowers.filter(flower =>
            flower.category === categoryValue
        );
    }
    return filteredFlowers;
}