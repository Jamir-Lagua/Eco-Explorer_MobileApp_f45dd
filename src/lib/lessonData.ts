export interface Species {
  name: string;
  scientificName: string;
  status:
    | "Critical"
    | "Endangered"
    | "Vulnerable"
    | "Near Threatened"
    | "Least Concern";
  habitat: string;
  diet: string;
  funFact: string;
  image: string; // URL
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface LessonContent {
  id: string;
  title: string;
  description: string;
  emoji: string;
  imageUrl: string; // Real picture of the place
  intro: string;
  videoUrl?: string; // YouTube Embed ID
  timeline: { year: string; event: string }[];
  species: Species[];
  habitats: string[];
  animalsToSort: { animal: string; habitat: string; emoji?: string }[];
  quiz: QuizQuestion[];
  xpReward: number;
}

export const lessons: LessonContent[] = [
  {
    id: "rainforest",
    title: "Philippine Rainforests",
    description:
      "Explore the dense jungles and unique wildlife of the islands.",
    emoji: "🌳",
    imageUrl:
      "https://images.pexels.com/photos/34937414/pexels-photo-34937414.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      "Step into the emerald heart of the islands, where ancient trees touch the sky and life thrives in every corner.",
    videoUrl: "3vijLre760w",
    timeline: [
      {
        year: "50M Years Ago",
        event:
          "The first islands emerge from the sea, covered in primitive ferns.",
      },
      {
        year: "20M Years Ago",
        event:
          "Dipterocarp trees arrive, forming the massive canopy we see today.",
      },
      {
        year: "Today",
        event:
          "Rainforests cover less than 20% of the country, making conservation critical.",
      },
    ],
    species: [
      {
        name: "Philippine Eagle",
        scientificName: "Pithecophaga jefferyi",
        status: "Critical",
        habitat: "Primary Rainforests",
        diet: "Monkeys, Lemurs, Snakes",
        funFact:
          "It is the largest eagle in the world in terms of length and wing surface!",
        image: "🦅",
      },
      {
        name: "Philippine Tarsier",
        scientificName: "Carlito syrichta",
        status: "Near Threatened",
        habitat: "Secondary Forests",
        diet: "Insects, Lizards",
        funFact:
          "Their eyes are larger than their brains, and they can rotate their heads 180 degrees!",
        image: "👁️",
      },
    ],
    habitats: ["Tree Canopy", "Forest Floor"],
    animalsToSort: [
      { animal: "Eagle", habitat: "Tree Canopy", emoji: "🦅" },
      { animal: "Civet Cat", habitat: "Forest Floor", emoji: "🐱" },
      { animal: "Flying Squirrel", habitat: "Tree Canopy", emoji: "🐿️" },
      { animal: "Monitor Lizard", habitat: "Forest Floor", emoji: "🦎" },
    ],
    quiz: [
      {
        question: "Which is the largest eagle in the world?",
        options: [
          "Bald Eagle",
          "Philippine Eagle",
          "Golden Eagle",
          "Harpy Eagle",
        ],
        correctAnswer: 1,
      },
      {
        question:
          "What percentage of the Philippines is currently covered by rainforest?",
        options: ["Less than 20%", "Over 50%", "Exactly 75%", "None"],
        correctAnswer: 0,
      },
    ],
    xpReward: 50,
  },
  {
    id: "coral-reefs",
    title: "Coral Reefs",
    description: 'Dive into the "Amazon of the Ocean" in the Coral Triangle.',
    emoji: "🪸",
    imageUrl:
      "https://images.pexels.com/photos/3695175/pexels-photo-3695175.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      "Welcome to the underwater wonderland! The Philippines sits at the heart of the Coral Triangle, the most diverse marine habitat on Earth.",
    videoUrl: "HQTUWK7CM-Y",
    timeline: [
      {
        year: "400M Years Ago",
        event: "The first coral-like organisms appear in the ancient oceans.",
      },
      {
        year: "10K Years Ago",
        event:
          "Modern reef structures begin to form around the Philippine islands.",
      },
      {
        year: "Today",
        event:
          "Reefs protect our coasts from storms and provide homes for thousands of fish.",
      },
    ],
    species: [
      {
        name: "Hawksbill Turtle",
        scientificName: "Eretmochelys imbricata",
        status: "Critical",
        habitat: "Coral Reefs & Open Ocean",
        diet: "Sea Sponges, Jellyfish",
        funFact:
          "Their shells change color slightly depending on the water temperature!",
        image: "🐢",
      },
      {
        name: "Whale Shark",
        scientificName: "Rhincodon typus",
        status: "Endangered",
        habitat: "Coastal Waters",
        diet: "Plankton, Small Fish",
        funFact:
          'Locally called "Butanding", they are the largest fish in the sea but are gentle giants!',
        image: "🦈",
      },
    ],
    habitats: ["Shallow Reef", "Deep Ocean"],
    animalsToSort: [
      { animal: "Clownfish", habitat: "Shallow Reef", emoji: "🐠" },
      { animal: "Sea Turtle", habitat: "Shallow Reef", emoji: "🐢" },
      { animal: "Anglerfish", habitat: "Deep Ocean", emoji: "🐟" },
      { animal: "Giant Squid", habitat: "Deep Ocean", emoji: "🦑" },
    ],
    quiz: [
      {
        question: "What is the local name for the Whale Shark?",
        options: ["Pating", "Butanding", "Dugong", "Tawilis"],
        correctAnswer: 1,
      },
      {
        question: "The Philippines is part of which famous marine area?",
        options: [
          "Bermuda Triangle",
          "Coral Triangle",
          "Arctic Circle",
          "Deep Blue",
        ],
        correctAnswer: 1,
      },
    ],
    xpReward: 60,
  },
  {
    id: "mangroves",
    title: "Mangrove Forests",
    description: "Learn about the natural shields protecting our coastlines.",
    emoji: "🌱",
    imageUrl:
      "https://images.pexels.com/photos/6251654/pexels-photo-6251654.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      "Mangroves are the bridge between the land and the sea. They are the nursery of the ocean and the guardians of our shores.",
    videoUrl: "cwTZhyA57mA",
    timeline: [
      {
        year: "50M Years Ago",
        event:
          "Mangrove trees evolve specialized roots to survive in salty water.",
      },
      {
        year: "Pre-Colonial",
        event: "Thick mangrove belts surround most Philippine islands.",
      },
      {
        year: "Today",
        event:
          "Mangrove restoration is a top priority to fight climate change and storm surges.",
      },
    ],
    species: [
      {
        name: "Mudskipper",
        scientificName: "Periophthalmus",
        status: "Least Concern",
        habitat: "Mangrove Mudflats",
        diet: "Insects, Small Crustaceans",
        funFact:
          'These fish can "walk" on land using their pectoral fins and breathe through their skin!',
        image: "🐠",
      },
      {
        name: "Fireflies",
        scientificName: "Lampyridae",
        status: "Least Concern",
        habitat: "Mangrove Canopies",
        diet: "Nectar, Pollen",
        funFact:
          "In some Philippine mangroves, thousands of fireflies blink in perfect synchronization!",
        image: "✨",
      },
    ],
    habitats: ["Aerial Roots", "Muddy Floor"],
    animalsToSort: [
      { animal: "Crab", habitat: "Muddy Floor", emoji: "🦀" },
      { animal: "Kingfisher", habitat: "Aerial Roots", emoji: "🐦" },
      { animal: "Mudskipper", habitat: "Muddy Floor", emoji: "🐟" },
      { animal: "Python", habitat: "Aerial Roots", emoji: "🐍" },
    ],
    quiz: [
      {
        question: "What special ability does a Mudskipper have?",
        options: [
          "It can fly",
          "It can walk on land",
          "It glows in the dark",
          "It eats coral",
        ],
        correctAnswer: 1,
      },
      {
        question: "How do mangroves help during a typhoon?",
        options: [
          "They make it rain",
          "They stop the wind",
          "They act as a shield against storm surges",
          "They move the islands",
        ],
        correctAnswer: 2,
      },
    ],
    xpReward: 45,
  },
  {
    id: "highland",
    title: "Highland Forests",
    description:
      "Trek up the misty peaks of the Sierra Madre and Mount Hamiguitan.",
    emoji: "⛰️",
    imageUrl:
      "https://images.pexels.com/photos/3257731/pexels-photo-3257731.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      'High above the clouds, the air is cool and the trees are covered in moss. Welcome to the "Cloud Forests" of the Philippines.',
    videoUrl: "sEQMEllUyks",
    timeline: [
      {
        year: "5M Years Ago",
        event:
          "Volcanic activity pushes the mountain ranges higher into the sky.",
      },
      {
        year: "Today",
        event:
          "Mount Hamiguitan becomes a UNESCO World Heritage site for its unique bonsai forests.",
      },
    ],
    species: [
      {
        name: "Tamaraw",
        scientificName: "Bubalus mindorensis",
        status: "Critical",
        habitat: "Highland Grasslands",
        diet: "Grasses, Shoots",
        funFact:
          "They are only found on the island of Mindoro and are the largest land mammal in the Philippines!",
        image: "🐃",
      },
      {
        name: "Pitcher Plant",
        scientificName: "Nepenthes",
        status: "Vulnerable",
        habitat: "Mossy Forests",
        diet: "Insects, Small Lizards",
        funFact:
          'These "hungry plants" trap insects in their slippery pitchers to get nutrients!',
        image: "🪱",
      },
    ],
    habitats: ["Mossy Peak", "Pygmy Forest"],
    animalsToSort: [
      { animal: "Tamaraw", habitat: "Mossy Peak", emoji: "🐃" },
      { animal: "Cloud Rat", habitat: "Mossy Peak", emoji: "🐀" },
      { animal: "Bonsai Tree", habitat: "Pygmy Forest", emoji: "🪴" },
      { animal: "Orchid", habitat: "Pygmy Forest", emoji: "🌸" },
    ],
    quiz: [
      {
        question: "On which island can you find the Tamaraw?",
        options: ["Luzon", "Mindoro", "Palawan", "Cebu"],
        correctAnswer: 1,
      },
      {
        question: "What does a Pitcher Plant eat to get nutrients?",
        options: ["Berries", "Insects", "Rocks", "Fish"],
        correctAnswer: 1,
      },
    ],
    xpReward: 55,
  },
  {
    id: "urban",
    title: "Urban Wildlife",
    description:
      "Discover the nature thriving right in our cities and backyards.",
    emoji: "🏙️",
    imageUrl:
      "https://images.pexels.com/photos/36640953/pexels-photo-36640953.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      "Nature is everywhere, even in the middle of Manila! Let’s meet the resilient animals that call our cities home.",
    videoUrl: "4LDGzXpei8k",
    timeline: [
      {
        year: "1900s",
        event: "Rapid urbanization changes the landscape of the Philippines.",
      },
      {
        year: "Today",
        event:
          'Urban gardens and "green spaces" help bring back birds and butterflies to the city.',
      },
    ],
    species: [
      {
        name: "Glossy Starling",
        scientificName: "Aplonis panayensis",
        status: "Least Concern",
        habitat: "City Parks & Gardens",
        diet: "Fruits, Insects",
        funFact:
          "Their feathers look black but shine like jewels in the sunlight!",
        image: "🐦",
      },
      {
        name: "Tokay Gecko",
        scientificName: "Gekko gecko",
        status: "Least Concern",
        habitat: "House Walls & Trees",
        diet: "Insects, Small Snakes",
        funFact:
          'Locally called "Tuko", their loud call is used to defend their territory!',
        image: "🦎",
      },
    ],
    habitats: ["City Park", "House Wall"],
    animalsToSort: [
      { animal: "Starling", habitat: "City Park", emoji: "🐦" },
      { animal: "Garden Snail", habitat: "City Park", emoji: "🐌" },
      { animal: "Tuko", habitat: "House Wall", emoji: "🦎" },
      { animal: "House Spider", habitat: "House Wall", emoji: "🕷️" },
    ],
    quiz: [
      {
        question: "What is the local name for the Tokay Gecko?",
        options: ["Butiki", "Tuko", "Pawikan", "Bayawak"],
        correctAnswer: 1,
      },
      {
        question: "What color do Glossy Starlings appear to be in the sun?",
        options: ["Brown", "Shiny Jewel Colors", "White", "Grey"],
        correctAnswer: 1,
      },
    ],
    xpReward: 40,
  },
  {
    id: "freshwater",
    title: "Lakes and Rivers",
    description: "Explore the freshwater ecosystems of the Philippines.",
    emoji: "💧",
    imageUrl:
      "https://images.pexels.com/photos/6136326/pexels-photo-6136326.jpeg?auto=compress&cs=tinysrgb&w=800",
    intro:
      "From the vast Taal Lake to the winding Cagayan River, our freshwater homes are full of life and mystery!",
    videoUrl: "5R0B79tW79E",
    timeline: [
      {
        year: "Thousands of Years Ago",
        event: "Volcanic eruptions create unique lakes like Taal and Lanao.",
      },
      {
        year: "Today",
        event:
          "Freshwater species face challenges from pollution and invasive species.",
      },
    ],
    species: [
      {
        name: "Tawilis",
        scientificName: "Sardinella tawilis",
        status: "Endangered",
        habitat: "Taal Lake",
        diet: "Plankton",
        funFact: "It is the only freshwater sardine in the world!",
        image: "🐟",
      },
      {
        name: "Dugong",
        scientificName: "Dugong dugon",
        status: "Vulnerable",
        habitat: "Coastal Waters & Estuaries",
        diet: "Sea Grass",
        funFact:
          'Also known as "Sea Cows", they are said to be the inspiration for mermaid legends!',
        image: "🦭",
      },
    ],
    habitats: ["Lake Bed", "River Bank"],
    animalsToSort: [
      { animal: "Tawilis", habitat: "Lake Bed", emoji: "🐟" },
      { animal: "Freshwater Crab", habitat: "Lake Bed", emoji: "🦀" },
      { animal: "Kingfisher", habitat: "River Bank", emoji: "🐦" },
      { animal: "Otter", habitat: "River Bank", emoji: "🦦" },
    ],
    quiz: [
      {
        question: "What is unique about the Tawilis?",
        options: [
          "It can fly",
          "It is the only freshwater sardine",
          "It glows",
          "It lives in the desert",
        ],
        correctAnswer: 1,
      },
      {
        question: "What is the common name for the Dugong?",
        options: ["Sea Lion", "Sea Cow", "Sea Horse", "Sea Dog"],
        correctAnswer: 1,
      },
    ],
    xpReward: 50,
  },
];
