const listePlantes = document.getElementById("liste-plantes")

const recherchePlante = document.getElementById("recherche-plante");

const filtreCategorie = document.getElementById("filtre-categorie")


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
    `;

    listePlantes.appendChild(card);

        
    });
}

function filterPlants() {
    const searchValue = recherchePlante.value.toLowerCase().trim();
    const selectedCategory = filtreCategorie.value;

    const filteredPlants = plants.filter(plant => {
        const matchesSearch =
            plant.name.toLowerCase().includes(searchValue) ||
            plant.scientificName.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" || plant.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayPlants(filteredPlants);
}

recherchePlante.addEventListener("input", filterPlants);

filtreCategorie.addEventListener("change", filterPlants);