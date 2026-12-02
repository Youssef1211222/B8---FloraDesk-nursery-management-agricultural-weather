const listePlantes = document.getElementById("liste-plantes")

const recherchePlante = document.getElementById("recherche-plante");

const filtreCategorie = document.getElementById("filtre-categorie")

const triPlantes = document.getElementById("tri-plantes");

const totalReferences = document.getElementById("total-references");

const totalQuantity = document.getElementById("total-quantity");

const totalValue = document.getElementById("total-value");


function displayPlants(plants) {
    listePlantes.innerHTML = "";
    plants.forEach(plant => {
        const card = document.createElement("article");

        let stockStatus = null;

        if (plant.quantity <= 5) {
            stockStatus = "Critical stock"
        }else {
            stockStatus = "In stock"
        }

        card.innerHTML = `
        <img src="${plant.image}" alt="${plant.name}">
        <h3>${plant.name}</h3>
        <p>${plant.scientificName}</p>
        <p>${plant.price} DH</p>
        <p>Stock : ${plant.quantity}</p>
        <span class="stock-status ${plant.quantity <= 5 ? "critical" : "available"}">${stockStatus}</span>
        <button class="modifier-plante">Modifier</button>
    `;

    const modifierBtn = card.querySelector(".modifier-plante");

    modifierBtn.addEventListener("click", () => {
        modifierBtn.addEventListener("click", () => {
            plantToEdit = plant;
            nomPlante.value = plant.name;
            document.getElementById("nomScientifique").value = plant.scientificName;
            categoriePlante.value = plant.category;
            expositionPlante.value = plant.exposition;
            quantitePlante.value = plant.quantity;
            prixPlante.value = plant.price;
            imagePlante.value = plant.image;
            plantModal.showModal();
        });
    });

    listePlantes.appendChild(card);

        
    });
}

function updateDashboard(plants) {
    const references = plants.length;

    const quantity = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    const value = plants.reduce((total, plant) => {
        return total + (plant.price * plant.quantity);
    }, 0);

    totalReferences.textContent = references;
    totalQuantity.textContent = quantity;
    totalValue.textContent = value + " DH";
}

function filterPlants() {
    const searchValue = recherchePlante.value.toLowerCase().trim();
    const selectedCategory = filtreCategorie.value;
    const sortValue = triPlantes.value;

    const filteredPlants = plants.filter(plant => {
        const matchesSearch =
            plant.name.toLowerCase().includes(searchValue) ||
            plant.scientificName.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" || plant.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sortedPlants = [...filteredPlants];

    if (sortValue === "name-asc") {
        sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "name-desc") {
        sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortValue === "price-asc") {
        sortedPlants.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-desc") {
        sortedPlants.sort((a, b) => b.price - a.price);
    } else if (sortValue === "quantity") {
        sortedPlants.sort((a, b) => a.quantity - b.quantity);
    }

    displayPlants(sortedPlants);
}

recherchePlante.addEventListener("input", filterPlants);

filtreCategorie.addEventListener("change", filterPlants);

triPlantes.addEventListener("change", filterPlants);




