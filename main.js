const nal = document.querySelector("nav .nal");
const btn = document.querySelector("nav .mm");

function add(e) {
  e.preventDefault();
  display();
}
function display() {
  if (nal.innerHTML.trim()) {
    nal.innerHTML = "";
  } else {
    nal.innerHTML = `
       <ul class = "d-block">
      <li>
        <a href="#home">Home</a>
      </li>
      <li>
        <a href="#about">About</a>
      </li>
      <li>
        <a href="#skill">Skills</a>
      </li>
      <li>
        <a href="#project">Projects</a>
      </li>
      <li>
        <a href="#contact">Contact</a>
      </li>
    </ul>
      `;
  }
}

btn.addEventListener("click", add);

particlesJS("particles-js", {
  particles: {
    number: { value: 90 },
    size: { value: 3 },
    move: { speed: 3 },
    line_linked: { enable: true },
  },
});
