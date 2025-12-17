export default function journal() {
  const section = document.createElement("section");
  section.classList.add("journal");

  const title = document.createElement("h2");
  title.textContent = "The Journal";

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("journal-cards");

  const news = [
    {
      date: "May 30, 2017",
      title: "An Unforgettable Adventure",
      description:
        "If you only have one day to visit Yosemite National Park and you want to make the most out of it.",
      image: "imgs/yosemite.png",
    },
    {
      date: "May 29, 2017",
      title: "Symphony in Steel",
      description:
        "Crossing the Golden Gate Bridge from San Francisco, you arrive in Marin even before landing on solid ground.",
      image: "imgs/golden-gate.png",
    },
  ];

  function createNewsCard(date, title, description, image) {
    const card = document.createElement("div");
    card.classList.add("news-card");

    const img = document.createElement("img");
    img.src = image;
    img.alt = title;

    const dateElem = document.createElement("span");
    dateElem.classList.add("news-date");
    dateElem.textContent = date;

    const titleElem = document.createElement("h3");
    titleElem.textContent = title;

    const descElem = document.createElement("p");
    descElem.textContent = description;

    card.appendChild(img);
    card.appendChild(dateElem);
    card.appendChild(titleElem);
    card.appendChild(descElem);

    return card;
  }

  news.forEach((item) => {
    cardsContainer.appendChild(
      createNewsCard(item.date, item.title, item.description, item.image)
    );
  });

  section.appendChild(title);
  section.appendChild(cardsContainer);

  return section;
}
