const prixPlante = document.getElementById("prix");
const quantitePlante = document.getElementById("quantite");
const imagePlante = document.getElementById("image");
const categoriePlante = document.getElementById("categorie");
const expositionPlante = document.getElementById("exposition");
const erreurPrix = document.getElementById("erreur-prix");
const erreurQuantite = document.getElementById("erreur-quantite");
const erreurImage = document.getElementById("erreur-image");
const erreurCategorie = document.getElementById("erreur-categorie");
const erreurExposition = document.getElementById("erreur-exposition");

function validateName(name) {
    const nameRegex = /^[A-Za-zÀ-ÿ\s]+$/;

    return name.trim() !== "" && nameRegex.test(name);
}

const nomPlante = document.getElementById("nom");
const erreurNom = document.getElementById("erreur-nom");

nomPlante.addEventListener("input", () => {
    const valid = validateName(nomPlante.value);

    if (!valid) {
        erreurNom.textContent = "Nom invalide";
    } else {
        erreurNom.textContent = "";
    }
});

function validatePrice(price) {
    return price.trim() !== "" && Number(price) > 0;
}

function validateQuantity(quantity) {
    return quantity.trim() !== "" &&
           Number.isInteger(Number(quantity)) &&
           Number(quantity) >= 0;
}

function validateImage(image) {
    if (image.trim() === "") {
        return true;
    }

    try {
        const url = new URL(image);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

prixPlante.addEventListener("input", () => {
    if (!validatePrice(prixPlante.value)) {
        erreurPrix.textContent = "Le prix doit être supérieur à 0";
    } else {
        erreurPrix.textContent = "";
    }
});

quantitePlante.addEventListener("input", () => {
    if (!validateQuantity(quantitePlante.value)) {
        erreurQuantite.textContent = "La quantité doit être un entier positif";
    } else {
        erreurQuantite.textContent = "";
    }
});

imagePlante.addEventListener("input", () => {
    if (!validateImage(imagePlante.value)) {
        erreurImage.textContent = "URL de l'image invalide";
    } else {
        erreurImage.textContent = "";
    }
});

categoriePlante.addEventListener("change", () => {
    if (categoriePlante.value === "") {
        categoriePlante.style.borderColor = "red";
    } else {
        categoriePlante.style.borderColor = "";
    }
});

expositionPlante.addEventListener("change", () => {
    if (expositionPlante.value === "") {
        expositionPlante.style.borderColor = "red";
    } else {
        expositionPlante.style.borderColor = "";
    }
});
