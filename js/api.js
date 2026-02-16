async function getAllCars() {

    let data = await fetch("http://localhost:5214/api/v1/cars");

    let cars = await data.json();

    return cars;
}

async function createCar(car) {
    const response = await fetch("http://localhost:5214/api/v1/cars", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "text/plain"
        },
        body: JSON.stringify(car)
    });


    return response.json();
}

async function editCar(car) {
    const response = await fetch("http://localhost:5214/api/v1/cars/10", {
        method: "PUT",
        header: {
            "Content-Type": "application/json",
            "Accept": "text/plain"
        },
        body: JSON.stringify(car)
    });
}