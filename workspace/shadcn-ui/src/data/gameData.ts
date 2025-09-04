export interface Quest {
  id: string;
  title: string;
  description: string;
  location: string;
  difficulty: 'easy' | 'medium' | 'hard';
  reward: number;
  completed: boolean;
  requirements?: string[];
}

export interface Location {
  id: string;
  name: string;
  description: string;
  x: number;
  y: number;
  available: boolean;
  backgroundImage: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  location: string;
  dialogue: string[];
  questGiver: boolean;
}

export interface GameState {
  playerName: string;
  level: number;
  experience: number;
  money: number;
  day: number;
  time: number; // 0-23 hours
  currentLocation: string;
  completedQuests: string[];
  activeQuests: string[];
  skills: {
    hacking: number;
    programming: number;
    networking: number;
    socialEngineering: number;
  };
}

export const initialGameState: GameState = {
  playerName: "Hacker Apprentice",
  level: 1,
  experience: 0,
  money: 100,
  day: 1,
  time: 8, // 8 AM
  currentLocation: "school",
  completedQuests: [],
  activeQuests: ["tutorial-001"],
  skills: {
    hacking: 10,
    programming: 15,
    networking: 5,
    socialEngineering: 8,
  },
};

export const locations: Location[] = [
  {
    id: "school",
    name: "Cyber Security School",
    description: "A prestigious institution for learning cybersecurity and ethical hacking",
    x: 200,
    y: 150,
    available: true,
    backgroundImage: "🏫",
  },
  {
    id: "warehouse",
    name: "Underground Warehouse",
    description: "A secret facility where advanced hacking operations take place",
    x: 400,
    y: 300,
    available: false,
    backgroundImage: "🏭",
  },
  {
    id: "home",
    name: "Your Apartment",
    description: "Your personal space with a high-end computer setup",
    x: 100,
    y: 250,
    available: true,
    backgroundImage: "🏠",
  },
];

export const characters: Character[] = [
  {
    id: "professor-chen",
    name: "Professor Chen",
    role: "Cybersecurity Instructor",
    location: "school",
    dialogue: [
      "Welcome to the world of ethical hacking, young apprentice!",
      "Your first mission is to test the security of our practice website.",
      "Remember, we're the good guys - we find vulnerabilities to fix them!",
    ],
    questGiver: true,
  },
  {
    id: "marcus-shadow",
    name: "Marcus 'Shadow' Rodriguez",
    role: "Senior Hacker",
    location: "warehouse",
    dialogue: [
      "You've proven yourself at school. Ready for the real deal?",
      "This warehouse is where we conduct advanced penetration testing.",
      "Time to create some custom tools and viruses for testing purposes.",
    ],
    questGiver: true,
  },
  {
    id: "ai-assistant",
    name: "ARIA",
    role: "AI Assistant",
    location: "home",
    dialogue: [
      "Good morning! Your computer systems are running optimally.",
      "I've detected some interesting vulnerabilities in today's targets.",
      "Would you like me to analyze the latest security reports?",
    ],
    questGiver: false,
  },
];

export const quests: Quest[] = [
  {
    id: "tutorial-001",
    title: "First Website Penetration Test",
    description: "Test the security of the school's practice website. Find at least 3 vulnerabilities.",
    location: "school",
    difficulty: "easy",
    reward: 50,
    completed: false,
  },
  {
    id: "school-002",
    title: "SQL Injection Challenge",
    description: "Demonstrate SQL injection techniques on the vulnerable test database.",
    location: "school",
    difficulty: "medium",
    reward: 100,
    completed: false,
    requirements: ["tutorial-001"],
  },
  {
    id: "warehouse-001",
    title: "Custom Virus Development",
    description: "Create a harmless test virus to demonstrate malware detection systems.",
    location: "warehouse",
    difficulty: "hard",
    reward: 200,
    completed: false,
    requirements: ["school-002"],
  },
  {
    id: "warehouse-002",
    title: "Network Infiltration Simulation",
    description: "Penetrate a simulated corporate network and retrieve sensitive test data.",
    location: "warehouse",
    difficulty: "hard",
    reward: 300,
    completed: false,
    requirements: ["warehouse-001"],
  },
];

export const timeLabels = [
  "12 AM", "1 AM", "2 AM", "3 AM", "4 AM", "5 AM",
  "6 AM", "7 AM", "8 AM", "9 AM", "10 AM", "11 AM",
  "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM",
  "6 PM", "7 PM", "8 PM", "9 PM", "10 PM", "11 PM"
];