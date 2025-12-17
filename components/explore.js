export default function explore() {
  const section = document.createElement("section");
  section.classList.add("explore");

  const title = document.createElement("h2");
  title.textContent = "Explore the World";

  const description = document.createElement("p");
  description.textContent =
    "We seek to provide the most authentic content from athletes, adventurers, explorers and travellers around the world.";

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("cards-container");

  const destinations = [
    {
      city: "Nærøyfjorden",
      country: "Norway",
      image: "imgs/norway.png",
    },
    {
      city: "Antelope Canyon",
      country: "United States",
      image: "imgs/antelope.png",
    },
    {
      city: "Grossglockner",
      country: "Austria",
      image: "imgs/austria.png",
    },
  ];

  function createCard(city, country, image) {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = image;
    img.alt = `${city}, ${country}`;

    const cityElem = document.createElement("h3");
    cityElem.textContent = city;

    const countryElem = document.createElement("p");
    countryElem.textContent = country.toUpperCase();

    card.appendChild(img);
    card.appendChild(cityElem);
    card.appendChild(countryElem);

    return card;
  }

  destinations.forEach((dest) => {
    cardsContainer.appendChild(createCard(dest.city, dest.country, dest.image));
  });

  section.appendChild(title);
  section.appendChild(description);
  section.appendChild(cardsContainer);

  return section;
}
