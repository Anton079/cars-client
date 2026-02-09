function attachData(masini){
    const tbody = document.querySelector("#cars-list");
    tbody.innerHTML = "";

    if(!masini || masini.length === 0){
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="no-data">Nu există mașini de afișat</td>
            </tr>
        `;
        return;
    }

    masini.forEach(masina => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td><strong>${masina.registrationNumber}</strong></td>
            <td>${masina.brand}</td>
            <td>${masina.model}</td>
            <td>${masina.year}</td>
            <td>${masina.color || '-'}</td>
            <td>${formatKm(masina.km)} km</td>
            <td>${masina.fuel}</td>
            <td>
                <span class="status-badge status-${getStatusClass(masina.status)}">
                    ${masina.status}
                </span>
            </td>
            <td class="actions">
                <button class="btn btn-warning btn-sm edit-btn" data-id="${masina.id}">✏️ Editează</button>
                <button class="btn btn-danger btn-sm delete-btn" data-id="${masina.id}">🗑️ Șterge</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function getStatusClass(status){
    if(!status) return "activ";
    let s = status.toString().trim().toLowerCase();
    if(s === "activ") return "activ";
    if(s === "inactiv") return "inactiv";
    if(s === "service") return "service";
    return "activ";
}

function formatKm(km){
    if(km === null || km === undefined || km === "") return 0;
    let n = Number(km);
    if(isNaN(n)) return 0;

    return n.toLocaleString("ro-RO");
}

function getCarData(){
    const registrationNumber = document.querySelector("#numar");
    const brand = document.querySelector("#marca");
    const model = document.querySelector("#model");
    const year = document.querySelector("#an");
    const color = document.querySelector("#culoare");
    const km = document.querySelector("#km");
    const fuel = document.querySelector("#combustibil");
    const status = document.querySelector("#status");

    const obj = {
        registrationNumber: registrationNumber.value.trim().toUpperCase(),
        brand: brand.value.trim(),
        model: model.value.trim(),
        year: Number(year.value),
        color: color.value.trim(),
        km: Number(km.value),
        fuel: fuel.value,
        status: status.value,
    };

    if(!obj.registrationNumber || !obj.brand || !obj.model || !obj.year || !obj.fuel || !obj.status) return null;
    return obj;
}

function resetForm(){
    document.querySelector("#masina-form").reset();
}

function openModal(mode){
    const modal = document.querySelector("#modal-form");
    const title = document.querySelector("#modal-title");

    if(mode === "edit"){
        title.textContent = "Editează Mașina";
    }else{
        title.textContent = "Adaugă Mașină Nouă";
    }

    modal.classList.add("active");
}

function closeModal(){
    const modal = document.querySelector("#modal-form");
    modal.classList.remove("active");
}

function getPositionById(itemId){
    return masini.findIndex(item => item.id === itemId);
}

function getCarById(itemId){
    let poz = getPositionById(itemId);
    if(poz === -1) return null;

    return masini[poz];
}

function fillForm(car){
    document.querySelector("#numar").value = car.registrationNumber || "";
    document.querySelector("#marca").value = car.brand || "";
    document.querySelector("#model").value = car.model || "";
    document.querySelector("#an").value = car.year || "";
    document.querySelector("#culoare").value = car.color || "";
    document.querySelector("#km").value = car.km || 0;
    document.querySelector("#combustibil").value = car.fuel || "";
    document.querySelector("#status").value = car.status || "";
}

function addCar(data){
    const newCar = {
        id: Date.now(),
        numar: data.numar,
        marca: data.marca,
        model: data.model,
        an: data.an,
        culoare: data.culoare,
        km: data.km,
        combustibil: data.combustibil,
        status: data.status,
        dataAchizitie: data.dataAchizitie,
        pret: data.pret,
        observatii: data.observatii
    };

    masini.push(newCar);
}

function updateCar(id, data){
    let poz = getPositionById(id);
    if(poz === -1) return;

    masini[poz].numar = data.numar;
    masini[poz].marca = data.marca;
    masini[poz].model = data.model;
    masini[poz].an = data.an;
    masini[poz].culoare = data.culoare;
    masini[poz].km = data.km;
    masini[poz].combustibil = data.combustibil;
    masini[poz].status = data.status;
    masini[poz].dataAchizitie = data.dataAchizitie;
    masini[poz].pret = data.pret;
    masini[poz].observatii = data.observatii;
}

function deleteCar(id){
    let poz = getPositionById(id);
    if(poz === -1) return;

    masini.splice(poz, 1);
}

function filterByNumar(arr,number){

    let filterData=[];
    for(i = 0; i<arr.length; i++){
        if(arr[i].numar.includes(number)){

            filterData.push(arr[i]);
        }
    }
    return filterData;
}

function filterByMarca(arr, marca){
    let filterData = [];
    for(i = 0; i<arr.length;i++){
        if(arr[i].marca.includes(marca)){
            filterData.push(arr[i]);
        }
    }
    return filterData;
}

function filterByModel(arr, model){

    let filterData = [];
    for(i = 0;i<arr.length;i++){
        if(arr[i].model.includes(model)){
            filterData.push(arr[i]);
        }
    }
    return filterData;
}

function filterByCombustibil(arr, combustibil){
    let filterData= [];
    for(i = 0; i<arr.length;i++){
        if(arr[i].combustibil.includes(combustibil)){
            filterData.push(arr[i]);
        }
    }
    return filterData;
}

function filterByStatus(arr, status){
    let filterData =[];
    for(i=0; i<arr.length;i++){
        if(arr[i].status.includes(status)){
            filterData.push(arr[i]);
        }
    }
    return filterData;
}

function filterByMinAn(arr, an){
    let filterData= [];
    for(i =0; i<arr.length;i++){
        if(arr[i].an >= an){
            filterData.push(arr[i]);
        }
    }
    return filterData;
}

async function loadData(){
    let cars=await  getAllCars();

     attachData(cars);


}