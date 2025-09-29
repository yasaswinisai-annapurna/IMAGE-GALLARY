const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

function openLightbox(index) {
  lightbox.style.display = "flex";
  currentIndex = index;
  updateLightbox();
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function updateLightbox() {
  const images = document.querySelectorAll(".gallery img");
  if (images.length > 0) {
    lightboxImg.src = images[currentIndex].src;
  }
}

function nextImage() {
  const images = document.querySelectorAll(".gallery img");
  currentIndex = (currentIndex + 1) % images.length;
  updateLightbox();
}

function prevImage() {
  const images = document.querySelectorAll(".gallery img");
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightbox();
}

// Add images from user upload
function addImages() {
  const files = document.getElementById("imgUpload").files;
  if (files.length === 0) {
    alert("Please select an image!");
    return;
  }

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const div = document.createElement("div");
      div.classList.add("img-card");
      div.innerHTML = `
        <img src="${e.target.result}" alt="Uploaded Image">
        <span class="delete-btn" onclick="deleteImage(this)">❌</span>
      `;

      div.querySelector("img").addEventListener("click", () => {
        const index = Array.from(document.querySelectorAll(".gallery img")).indexOf(div.querySelector("img"));
        openLightbox(index);
      });

      gallery.appendChild(div);
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("imgUpload").value = "";
}

// Delete image
function deleteImage(el) {
  el.parentElement.remove();
}
