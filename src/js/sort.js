export function sortPlants(plants, sortValue) {

    if (sortValue === "az") {
        return [...plants].sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    else if (sortValue === "za") {
        return [...plants].sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    return plants;
}