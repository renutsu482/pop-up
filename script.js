const submit = document.querySelector("#submit")
const popup = document.querySelector("#popup")
const done = document.querySelector("#done");

submit.addEventListener("click", openPopup);
done.addEventListener("click", closePopup)

function openPopup(){
  popup.classList.add("open-popup")
}

function closePopup(){
  popup.classList.remove("open-popup")
}

