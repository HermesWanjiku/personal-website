// Highlight Java skill tags on hover
const javaTags = document.querySelectorAll(".java-tags span");

javaTags.forEach(tag => {
  tag.addEventListener("mouseenter", () => {
    tag.style.backgroundColor = "#38bdf8";
    tag.style.color = "#020617";
    tag.style.transform = "scale(1.1)";
  });

  tag.addEventListener("mouseleave", () => {
    tag.style.backgroundColor = "#020617";
    tag.style.color = "#e5e7eb";
    tag.style.transform = "scale(1)";
  });
});