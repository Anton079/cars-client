let editId = null;

const btnAdd = document.querySelector("#btn-add");
const btnSuccess = document.querySelector("#btn-success");
const btnCancel = document.querySelector("#btn-cancel");
const form = document.querySelector("#masina-form");
const tbody = document.querySelector("#cars-list");
const modal = document.querySelector("#modal-form");

const filtruSection = document.querySelector(".filters-section");
const btnReset = document.querySelector("#btn-reset");

const filterNumarInpt = document.querySelector("#filter-numar");
const filterMarcaInpt = document.querySelector("#filter-marca");
const filterModelInpt = document.querySelector("#filter-model");
const filterCombustibilInpt = document.querySelector("#filter-combustibil");
const filterStatusInpt = document.querySelector("#filter-status");
const filterAnMinInpt = document.querySelector("#filter-an-min");


loadData();

btnAdd.addEventListener("click", () => {
    editId = null;
    resetForm();
    openModal("add");
});

btnCancel.addEventListener("click", () => {
    closeModal();
});

modal.addEventListener("click", (e) => {
    if(e.target === modal){
        closeModal();
    }
});

btnSuccess.addEventListener("click", async (e) => {
    e.preventDefault();

    

    const data = getCarData();

    console.log(data);
    console.log()

    let resp=await createCar(data);

    loadData();
    closeModal();
});

tbody.addEventListener("click", (e) => {
    const obj = e.target;

    if(obj.classList.contains("delete-btn")){
        const id = Number(obj.getAttribute("data-id"));
        if(!id) return;

        deleteCar(id);
        attachData(masini);
    }

    if(obj.classList.contains("edit-btn")){
        const id = Number(obj.getAttribute("data-id"));
        if(!id) return;

        const car = getCarById(id);
        if(!car) return;

        editId = id;
        fillForm(car);
        openModal("edit");
    }
});

