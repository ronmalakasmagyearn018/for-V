document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    document.body.classList.add("fade-in");
  }, 500);
});

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const downloadBtn = document.getElementById("downloadBtn");
    const closeBtn = document.querySelector(".close-btn");

    // Select all images that should open modal
    const images = document.querySelectorAll(".moment-img, .cute-img");

    images.forEach(img => {
        img.addEventListener("click", () => {
            modal.classList.add("active");      // Show modal
            modalImage.src = img.src;           // Show clicked image
            downloadBtn.href = img.src;         // Set download link
            document.body.style.overflow = "hidden"; // Prevent scroll
        });
    });

    function closeModal() {
        modal.classList.remove("active");      // Hide modal
        document.body.style.overflow = "auto";
    }

    closeBtn.addEventListener("click", closeModal);

    // Clicking outside image closes modal
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
