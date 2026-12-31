export type CollectiveImage = {
  src: string
  alt: string
}

export type ExperienceItem = {
  label: string
  text: string
  image: CollectiveImage
}

export type ItineraryDay = {
  day: string
  title: string
  location: string
  description: string
  activities: string[]
  focus: string
  image: CollectiveImage
}

export type EssentialItem = {
  kicker: string
  title: string
  text: string
}

// Every photograph on the page is referenced from this map, so replacing the
// placeholders with real retreat photographs only means editing the paths here.
export const collectiveImages = {
  hero: {
    src: "/images/shop/sunset-couple-surfboards.jpg",
    alt: "Two surfers sitting on their boards in the water as the sun sets over the Moroccan coast",
  },
  applyBackdrop: {
    src: "/images/shop/seascape-dusk-waves.jpg",
    alt: "Dusk waves rolling toward the shoreline",
  },
  ideaPortrait: {
    src: "/images/frame-collective/idea-skatepark-photographer.jpg",
    alt: "A photographer in sunglasses holding a camera and lens at a graffiti-covered coastal skatepark",
  },
  ideaRest: {
    src: "/images/shop/surfer-contemplation-mist.jpg",
    alt: "A man resting on wet sand beside his surfboard in the mist",
  },
  ideaCollective: {
    src: "/images/shop/harbor-fishermen-bw.jpg",
    alt: "A group of people gathered on a harbor wall, photographed in black and white",
  },
  expAdventures: {
    src: "/images/shop/lone-surfer-reflection.jpg",
    alt: "A lone surfer walking across wet sand carrying a blue surfboard",
  },
  expSurf: {
    src: "/images/sports/female-surfer-golden-hour.jpg",
    alt: "A surfer carving a wave in golden-hour light",
  },
  expStreet: {
    src: "/images/portraits/street-vendor-golden-hour.jpg",
    alt: "A street vendor at his fruit cart in warm evening light",
  },
  expPortraits: {
    src: "/images/portraits/contemplative-woman-curly-hair.jpg",
    alt: "A contemplative portrait of a woman resting her head on her hand",
  },
  expDesert: {
    src: "/images/shop/camel-caravan-beach-bw.jpg",
    alt: "A camel caravan crossing the beach, photographed in black and white",
  },
  expLandscape: {
    src: "/images/shop/seascape-golden-waves.jpg",
    alt: "Golden waves rolling toward the shore at dusk",
  },
  expFriends: {
    src: "/images/events/night-musicians-rooftop.jpg",
    alt: "Musicians playing together on a rooftop at night",
  },
  expExchange: {
    src: "/images/shop/coastal-skate-mural-ocean.jpg",
    alt: "A painted surf mural on a wall overlooking the ocean",
  },
  day1: {
    src: "/images/shop/moroccan-village-landscape.jpg",
    alt: "A Moroccan village and dry hills under a pale sky",
  },
  day2: {
    src: "/images/sports/surf-powerful-wave.jpg",
    alt: "A surfer turning on a powerful blue wave",
  },
  day3: {
    src: "/images/shop/camel-rider-golden-beach.jpg",
    alt: "A camel and rider crossing a beach in golden light",
  },
  day4: {
    src: "/images/shop/harbor-fishermen-bw.jpg",
    alt: "People gathered on the harbor wall of a Moroccan port town",
  },
  day5: {
    src: "/images/shop/lone-surfer-blue-board.jpg",
    alt: "A lone surfer walking across a mirror of wet sand with a blue board",
  },
  day6: {
    src: "/images/shop/silhouette-crowd-hilltop.jpg",
    alt: "Silhouettes of a group gathered on a hilltop at dusk",
  },
} satisfies Record<string, CollectiveImage>

export const pillars = [
  {
    number: "01",
    title: "Get in the frame",
    text: "Beautiful portraits and photographs of yourself throughout the experience — not one stiff shot, but a real set of images made in real places.",
  },
  {
    number: "02",
    title: "Find your people",
    text: "Meet photographers, creatives and visual storytellers from around the world, and build friendships that outlast the six days.",
  },
  {
    number: "03",
    title: "Create together",
    text: "Exchange ideas, explore Morocco and make something together — portraits, series, a zine, whatever the week asks for.",
  },
] as const

export const experienceItems: ExperienceItem[] = [
  {
    label: "Photography adventures",
    text: "Shoot side by side in places you would never find alone, and learn by watching five other people frame the same view.",
    image: collectiveImages.expAdventures,
  },
  {
    label: "Surf culture",
    text: "Taghazout waves, salt and the people who live for them — learn to photograph the ocean and the community around it.",
    image: collectiveImages.expSurf,
  },
  {
    label: "Moroccan street life",
    text: "Souks, harbors and golden-hour streets. Fast, honest pictures made on your feet, with respect.",
    image: collectiveImages.expStreet,
  },
  {
    label: "Creative portraits",
    text: "Portraits of each other made in real places: doorways, rooftops, dunes and low sun.",
    image: collectiveImages.expPortraits,
  },
  {
    label: "Desert exploration",
    text: "Camel tracks, warm sand and a horizon that keeps going. Leave the coast for a day and come back changed.",
    image: collectiveImages.expDesert,
  },
  {
    label: "Nature and landscapes",
    text: "Atlantic coastline, dry hills and wide, empty light — a slower, quieter kind of image.",
    image: collectiveImages.expLandscape,
  },
  {
    label: "New friendships",
    text: "Dinners, rooftops, long drives and the people you will still be messaging years afterwards.",
    image: collectiveImages.expFriends,
  },
  {
    label: "Creative exchange",
    text: "Edits, references, honest feedback and ideas traded between six different creative minds.",
    image: collectiveImages.expExchange,
  },
]

export const itineraryDays: ItineraryDay[] = [
  {
    day: "01",
    title: "The Collective",
    location: "Tamraght / Desart Hostel",
    description:
      "Arrive, settle in and meet the five other photographers you will spend the week with. We start slow: a walk through Tamraght, a rooftop introduction to the retreat and a first sunset session on the beach that ends with group portraits.",
    activities: [
      "Arrival and welcome",
      "Meet the other photographers",
      "Introduction to the retreat",
      "Explore Tamraght",
      "Sunset beach photography",
      "Group portraits",
    ],
    focus:
      "Travel portraits, lifestyle, street photography, and getting comfortable photographing each other.",
    image: collectiveImages.day1,
  },
  {
    day: "02",
    title: "Ocean & Motion",
    location: "Tamraght / Taghazout",
    description:
      "A full day with the Atlantic. Whether you have never stood on a board or you have been surfing for years, the morning belongs to waves and lessons. By afternoon the beach becomes a studio made of salt water and low light.",
    activities: [
      "Surf experience or surf lesson",
      "Discover local surf culture",
      "Beach exploration",
      "Surf photography",
      "Creative portraits",
      "Sunset session",
    ],
    focus:
      "Action, movement, lifestyle, coastal landscapes, and cinematic portraits.",
    image: collectiveImages.day2,
  },
  {
    day: "03",
    title: "Desert Frames",
    location: "Timlaline",
    description:
      "We trade the coast for the desert edge. Dunes, palm shadow and long low light make a slower kind of picture — more deliberate, more composed. Bring water, a wide lens and your portrait lens.",
    activities: [
      "Scenic drive inland",
      "Camel and desert scenes",
      "Dune portrait session",
      "Sunset on the dunes",
      "Dinner together",
    ],
    focus:
      "Landscape and scale, sand tones, slow editorial portraits, and working with hard, beautiful light.",
    image: collectiveImages.day3,
  },
  {
    day: "04",
    title: "Street & Soul",
    location: "Aourir / Agadir",
    description:
      "A day in the streets. We photograph the souk in Aourir and the harbor and old town of Agadir, learning to make pictures where everything keeps moving — and how to ask strangers for a real portrait.",
    activities: [
      "Souk morning walk",
      "Harbor documentary session",
      "Street portraits with locals",
      "Color and texture hunt",
      "Rooftop golden hour",
    ],
    focus:
      "Documentary street photography, environmental portraits, color, and working fast with respect.",
    image: collectiveImages.day4,
  },
  {
    day: "05",
    title: "Golden Hour",
    location: "Tifnit / Sidi R'bat",
    description:
      "We drive down the coast for fishing villages, cliff paths and empty beaches. The whole day is built around the last hour of light — the one you will want to plan for.",
    activities: [
      "Fishing-village morning",
      "Coastal walk and scouting",
      "Surf and landscape session",
      "Backlit portrait practice",
      "Sunset session",
    ],
    focus:
      "Wide landscapes, backlit portraits, warm tones, and patience with light.",
    image: collectiveImages.day5,
  },
  {
    day: "06",
    title: "The Collective Frame",
    location: "Tamraght / Desart Hostel",
    description:
      "We finish where we began. A morning edit and critique circle, one last session on the beach, and the photograph the whole week was built for: all six photographers in a single frame.",
    activities: [
      "Morning edit and critique circle",
      "Personal project review",
      "Final beach session",
      "Collective group portrait",
      "Farewell dinner",
    ],
    focus:
      "Portraiture, editing and personal style — and going home with a body of work to keep.",
    image: collectiveImages.day6,
  },
]

export const essentials: EssentialItem[] = [
  {
    kicker: "Duration",
    title: "Six days",
    text: "A six-day creative retreat on the Atlantic coast, from arrival in Tamraght to the final collective portrait.",
  },
  {
    kicker: "Group size",
    title: "Six photographers",
    text: "Six participants, maximum. Kept small on purpose so everyone photographs and everyone gets photographed.",
  },
  {
    kicker: "Location",
    title: "Tamraght, Morocco",
    text: "A surf village on the Atlantic, minutes from Taghazout and the road to the desert and the southern coast.",
  },
  {
    kicker: "Home base",
    title: "Desart Hostel",
    text: "Our host and home for the week, in collaboration with MrcStreetVisuals.",
  },
]
