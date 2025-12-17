export default function outdoor() {
  const section = document.createElement("section");
  section.classList.add("outdoor");

  const title = document.createElement("h1");
  title.textContent = "The Great Outdoors";

  const subtitle = document.createElement("p");
  subtitle.textContent = "Wander often. Wonder always.";

  const playButton = document.createElement("button");
  playButton.classList.add("play-btn");
  playButton.textContent = "▶";

  section.appendChild(title);
  section.appendChild(subtitle);
  section.appendChild(playButton);

  return section;
}
