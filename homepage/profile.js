document.addEventListener("DOMContentLoaded", function () {
    const editBtn = document.querySelector(".edit-btn");
  
    editBtn.addEventListener("click", () => {
      const newName = prompt("Enter new display name:");
      if (newName) {
        document.querySelector(".username").textContent = newName;
      }
    });
  });
  