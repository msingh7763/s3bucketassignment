const playBtn = document.getElementById("playBtn");
const video = document.getElementById("myVideo");

function toggleVideo() {
  console.log("toggleVideo function called");
  if (video.paused) {
    console.log("Video is paused. Playing video.");
    video.play();
    playBtn.style.display = "none";
  } else {
    console.log("Video is playing. Pausing video.");
    video.pause();
    playBtn.style.display = "flex";
  }
}

video.addEventListener("click", () => {
  console.log("Video clicked");
  toggleVideo();
});

playBtn.addEventListener("click", () => {
  console.log("Play button clicked");
  toggleVideo();
});

video.addEventListener("pause", () => {
  console.log("Video paused");
  playBtn.style.display = "flex";
});

video.addEventListener("play", () => {
  console.log("Video playing");
  playBtn.style.display = "none";
});

/* ================= TESTIMONIAL ================= */

const track = document.querySelector(".testimonial-track");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updateSlider() {
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach((dot) => dot.classList.remove("active"));

  dots[index].classList.add("active");
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
  });
});


setInterval(() => {
  index++;

  if (index >= dots.length) {
    index = 0;
  }

  updateSlider();
}, 5000);

/* ================= CONTACT FORM ================= */

const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const closeModal = document.querySelector(".close-modal");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Name is required");
    return;
  }

  if (email === "") {
    alert("Email is required");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {
    alert("Enter valid email");
    return;
  }

  if (message === "") {
    alert("Message is required");
    return;
  }

  modal.classList.add("show");
  document.body.classList.add("no-scroll");

  form.reset();
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
  document.body.classList.remove("no-scroll");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }
});