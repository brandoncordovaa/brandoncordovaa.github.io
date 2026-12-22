const dialog = document.querySelector(".image-dialog");
const dialogImage = document.querySelector(".image-dialog__image");
const dialogTitle = document.querySelector("#dialog-title");
const closeButton = document.querySelector(".image-dialog__close");
const projectButtons = document.querySelectorAll(".project__image-button");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    const projectTitle = button.closest(".project").querySelector("h3").textContent;

    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = projectTitle;
    dialog.showModal();
  });
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("close", () => {
  dialogImage.src = "";
});

document.querySelector("#year").textContent = new Date().getFullYear();
