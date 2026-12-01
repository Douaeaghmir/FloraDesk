const click = document.getElementById("add");
const form = document.getElementById("plantForm")
const cancel = document.getElementById("cancel");
click.addEventListener('click' , ()=>{

    form.classList.remove("hidden");
})
cancel.addEventListener('click' , ()=>{
    form.classList.add("hidden");
})