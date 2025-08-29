document.addEventListener("DOMContentLoaded", () => {
  const deleteForms = document.querySelectorAll(".delete-form");

  deleteForms.forEach(form => {
    form.addEventListener("submit", function (e) {
      let confirmDelete = confirm("Are you sure you want to delete this chat?");
      if (!confirmDelete) {
        e.preventDefault(); // stop form submission
      }
    });
  });
});
