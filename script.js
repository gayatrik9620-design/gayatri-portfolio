// Small helper script for the portfolio: menu, animations, stickers, ID card and contact form.

// >>> Change this if your email changes (the contact form opens your email app to this address)
const MY_EMAIL = "gayatrik9620@gmail.com";

// 1. Mobile menu
const burger = document.querySelector(".burger");
const menu = document.querySelector(".nav ul");
const menuIcon = burger.innerHTML;
const closeIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.innerHTML = open ? closeIcon : menuIcon;
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// 2. Fade-in when sections scroll into view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// 3. Draggable stickers (tap a sticker to spin it)
document.querySelectorAll(".stk").forEach((el) => {
  let x = 0, y = 0, start = null, moved = 0;
  const inner = el.firstElementChild;
  el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); start = { x: e.clientX - x, y: e.clientY - y }; moved = 0; });
  el.addEventListener("pointermove", (e) => {
    if (!start) return;
    const nx = e.clientX - start.x, ny = e.clientY - start.y;
    moved += Math.abs(nx - x) + Math.abs(ny - y); x = nx; y = ny;
    el.style.transform = `translate(${x}px,${y}px)`;
  });
  el.addEventListener("pointerup", () => {
    start = null;
    if (moved < 6) { inner.classList.add("spin"); setTimeout(() => inner.classList.remove("spin"), 700); }
  });
});

// 4. ID card swing
const card = document.querySelector(".idwrap");
if (card) card.addEventListener("click", () => {
  card.classList.remove("swing"); void card.offsetWidth; card.classList.add("swing");
});

// 5. Contact form: opens the visitor's email app with the message ready (no server needed)
const form = document.querySelector("#contact form");
if (form) form.addEventListener("submit", (e) => {
  e.preventDefault();
  const [name, email, message] = form.querySelectorAll("input, textarea");
  const body = encodeURIComponent(`${message.value}\n\n— ${name.value} (${email.value})`);
  window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${body}`;
});
