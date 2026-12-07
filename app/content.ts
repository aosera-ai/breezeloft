export const navigation = [
  { label: "Houses", href: "/#houses" },
  { label: "Experiences", href: "/experiences" },
  { label: "Services", href: "/services" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const photos = {
  hero: { src: "/images/bay.webp", alt: "Sunlit coastal villa with an infinity pool overlooking the bay" },
  house: { src: "/images/house.webp", alt: "Sand-colored villa with arched openings and coastal gardens" },
  room: { src: "/images/room.webp", alt: "A linen daybed in a villa living room open to the sea" },
  coast: { src: "/images/coast.webp", alt: "A path along a sunlit headland overlooking blue water" },
};

export const villas = [
  {
    slug: "casa-agave", name: "Casa Agave", setting: "The hillside house", image: photos.house,
    guests: 14, bedrooms: 6, bathrooms: 7, pool: "15 m",
    intro: "Set above the bay, with shade at midday and a long view of the water.",
    description: "Six bedrooms are spread across three low pavilions. A shaded dining table and a private pool make it easy to spend an entire afternoon at home.",
    amenities: ["Private pool", "Ocean-view terrace", "Full kitchen", "Air-conditioned bedrooms"],
  },
  {
    slug: "casa-arcilla", name: "Casa Arcilla", setting: "The garden house", image: photos.room,
    guests: 10, bedrooms: 5, bathrooms: 5, pool: "12 m",
    intro: "A sheltered retreat with warm, hand-finished walls and room to read in the shade.",
    description: "Lime plaster and clay tile give the house its warmth. Five bedrooms sit across four levels, with spaces to gather between them.",
    amenities: ["Private pool", "Outdoor dining", "Full kitchen", "Air-conditioned bedrooms"],
  },
  {
    slug: "casa-laguna", name: "Casa Laguna", setting: "The bay house", image: photos.hero,
    guests: 20, bedrooms: 8, bathrooms: 9, pool: "22 m",
    intro: "A beachfront gathering place with generous terraces and a pool along the tide line.",
    description: "Four of the eight bedrooms face the Pacific. There’s space to cook together, step away with a book or end the day outside.",
    amenities: ["Infinity pool", "Outdoor lounge", "Full kitchen", "Air-conditioned bedrooms"],
  },
];

export const experiences = [
  { name: "Surf", image: photos.coast, description: "Spend a morning in the water with a local instructor who can find a break suited to your level." },
  { name: "Horse riding", image: photos.house, description: "Take a guided ride on quiet trails and coastal stretches as the afternoon cools." },
  { name: "Yoga", image: photos.room, description: "Make space for a gentle outdoor practice at the house, with a session arranged around your group." },
  { name: "Boat days", image: photos.hero, description: "See the bay from the water and stop for a swim when conditions allow." },
  { name: "Waterfalls", image: photos.coast, description: "Head inland with a guide to discover shaded trails and seasonal pools." },
  { name: "Golf", image: photos.house, description: "Ask about nearby courses, tee times, and transport for your group." },
  { name: "Snorkelling", image: photos.coast, description: "Visit a sheltered part of the coast with a local guide when visibility is good." },
];

export const articles = [
  { slug: "when-the-whales-come-back", name: "When the whales come back", category: "On the water", image: photos.hero, paragraphs: ["Some winter mornings, the first sign of a whale is a distant breath above the water. Give yourself time on a headland and scan the bay slowly. A clear horizon can make all the difference.", "If you go out by boat, choose a local operator that follows wildlife viewing rules. Conditions and sightings vary, and staying at a respectful distance gives the animals room to travel."] },
  { slug: "ceviche-the-way-lupita-makes-it", name: "A morning for ceviche", category: "At the table", image: photos.room, paragraphs: ["A good ceviche begins with a conversation at the fish counter. Ask what came in that morning, then bring home limes, a handful of herbs and whatever is crisp and in season.", "Set the table before you start so you can serve it cold with tostadas. If you’re preparing fish at home, ask your fishmonger which options are suitable to serve raw."] },
  { slug: "a-beginners-week-on-the-sayulita-break", name: "Learning to surf in Sayulita", category: "On the water", image: photos.coast, paragraphs: ["Book your first lesson early in the stay, then leave a few mornings free to go back out. A local instructor can help you choose a board and find a spot that suits the conditions.", "Spend a little time on the beach watching how the waves break and where other surfers paddle. Coming back to the same place helps you notice how much it changes from one day to the next."] },
  { slug: "sunset-a-schedule", name: "An evening on the bay", category: "Around the bay", image: photos.hero, paragraphs: ["Walk out before the sun reaches the horizon. The slopes often catch the warmest light while there’s still plenty of time to find a place to sit.", "Stay for a while after the sun disappears. The water turns quiet in the evening light, and the path home is cooler."] },
  { slug: "three-walks-from-the-gate", name: "Three walks from the gate", category: "Around the bay", image: photos.coast, paragraphs: ["For a short walk, follow the coast to the first open view of the bay. Go early and bring water, especially if you plan to continue along the headland.", "Spend another morning exploring the lanes in town, then save a longer outing for the beach. Ask about trail and tide conditions before heading out."] },
  { slug: "why-the-houses-close-in-september", name: "The coast in the rainy season", category: "Around the bay", image: photos.house, paragraphs: ["During the rainy months the hills grow greener and the afternoons can bring sudden storms. Make flexible plans and follow local guidance before setting out.", "It is a good time to leave space in the day for a long meal or a book. If you’re considering a stay around this season, ask about opening dates and local conditions."] },
  { slug: "market-day-on-friday", name: "A morning at the market", category: "At the table", image: photos.room, paragraphs: ["Bring a small bag and make a first lap before deciding what to buy. Pick fruit to eat that day and something easy to take back to the kitchen.", "Market schedules can change with the season, so check locally before you go. Leave a little time for coffee on the way home."] },
];

export const questions = [
  ["How do we book?", "Send a request with your dates, chosen house and group size. A reservation is confirmed only after the host replies."],
  ["Is there a minimum stay?", "Minimum stays depend on the house and dates. Ask when you send your inquiry."],
  ["What is included?", "Each house lists its own amenities. Let us know if you’d like help arranging meals, transfers or activities."],
  ["Are children welcome?", "Tell us their ages and we can help you choose a house and discuss what your group needs."],
  ["How far is the airport?", "Puerto Vallarta is the nearest major airport. Transfer times vary with traffic, so ask when planning your arrival."],
  ["Can we bring the dog?", "Ask about your dates and house before making travel plans with a pet."],
];
