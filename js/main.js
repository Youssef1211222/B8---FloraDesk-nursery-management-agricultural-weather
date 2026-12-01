let plants = [];

getPlants().then(data => {
    plants = data
    console.log(plants)
    displayPlants(plants);
});


