export default function footer() {
  const footer = document.createElement("footer");
  footer.classList.add("main-footer");

  const copyright = document.createElement("p");
  copyright.textContent = "© 2025 The Great Outdoors. All rights reserved.";
  const nav = document.createElement("nav");
  nav.classList.add("footer-nav");

  const links = ["About", "Explore", "Journal", "Gallery", "Contact"];

  links.forEach((link) => {
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = link;
    nav.appendChild(a);
  });

  footer.appendChild(nav);
  footer.appendChild(copyright);

  return footer;
}
