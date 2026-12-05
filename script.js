const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#project-dialog-title");
const dialogCategory = document.querySelector("#project-dialog-category");
const dialogDescription = document.querySelector("#project-dialog-description");

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    dialogTitle.textContent = card.querySelector(".project-meta h3").textContent;
    dialogCategory.textContent = card.dataset.category;
    dialogDescription.textContent = card.dataset.description;
    projectDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  projectDialog.close();
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});
