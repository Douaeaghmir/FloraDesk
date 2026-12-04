export function validForm(nameInput, scientificNameInput, quantityInput, priceInput, imageInput) {
    const name = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
    const scName = /^[A-Za-z\s.-]{2,100}$/;
    const quantity = /^\d+$/;
    const price = /^\d+(\.\d{1,2})?$/;
    const img = /^https?:\/\/.+/;

    if (!name.test(nameInput)) {
        alert("Invalid plant name!");
        return false;
    }

    if (!scName.test(scientificNameInput)) {
        alert("Invalid scientific name!");
        return false;
    }

    if (!quantity.test(quantityInput)) {
        alert("Quantity must be a whole number!");
        return false;
    }

    if (!price.test(priceInput)) {
        alert("Price must be a valid number!");
        return false;
    }

    if (!img.test(imageInput)) {
        alert("Please enter a valid image URL!");
        return false;
    }

    return true;
}
