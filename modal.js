// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const closeBtn = document.querySelector(".close-btn");
  const downloadBtn = document.getElementById("downloadBtn");
  
  // Select all images that should open modal
  const images = document.querySelectorAll(".cute-img");
  
  images.forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImage.src = img.src;
      // Update download link to the current image
      downloadBtn.href = img.src;
    });
  });
  
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
  
  // Optional: clicking outside image closes modal
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
