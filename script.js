import header from "./components/header.js";
import outdoor from "./components/outdoor.js";
import explore from "./components/explore.js";
import journal from "./components/journal.js";
import footer from "./components/footer.js";

function page() {
  const container = document.createElement("div");
  container.classList.add("page-container");

  container.appendChild(header());
  container.appendChild(outdoor());
  container.appendChild(explore());
  container.appendChild(journal());
  container.appendChild(footer());

  return container;
}

document.querySelector("body").appendChild(page());
