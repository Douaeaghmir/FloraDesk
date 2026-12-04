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
    else if(sortValue === "high")
        return[...plants].sort((a,b) => b.quantity - a.quantity)
    else if(sortValue === "low")
        return[...plants].sort((a,b) => a.quantity - b.quantity)
    else if(sortValue === "expensive")
        return[...plants].sort((a,b) => b.price - a.price)
    else if(sortValue === "cheap")
        return[...plants].sort((a,b) => a.price - b.price)
    return plants;
}