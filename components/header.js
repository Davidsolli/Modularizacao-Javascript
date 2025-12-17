export default function header() {
  const header = document.createElement("header");
  header.classList.add("main-header");

  const nav = document.createElement("nav");
  nav.classList.add("nav-bar");

  const menuItems = [
    { label: "ABOUT", class: "nav-item" },
    { label: "EXPLORE", class: "nav-item" },
    { label: "logo", class: "nav-logo" },
    { label: "JOURNAL", class: "nav-item" },
    { label: "SEARCH", class: "nav-search" },
  ];

  menuItems.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item.label !== "logo" ? item.label : "";
    span.className = item.class;
    nav.appendChild(span);
  });

  header.appendChild(nav);
  return header;
}
