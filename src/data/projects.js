// Edit this array to add, remove or update projects.
// image: path relative to /public (put files in /public/projects/)

export const projects = [
 
  {
    id: "Heptic-Cap",
    number: "01",
    title: "Smart Navigation Cap",
    description:
      "An assistive navigation concept using vibration motors to provide directional feedback to the wearer.",
    problem:
      "Visually impaired users often rely on audio-only navigation, which can be unsafe in noisy or high-traffic environments.",
    solution:
      "Haptic motors embedded in the cap translate turn-by-turn navigation into directional vibration patterns, freeing up hearing for situational awareness.",
    features: [
      "Bluetooth-linked navigation data",
      "Directional vibration feedback patterns",
      "Lightweight, wearable form factor",
      "Companion mobile app concept",
    ],
    tech: ["ESP32", "Bluetooth", "Vibration Motors", "Sensors"],
    image: "/projects/smart-nav-cap.jpg",
    github: "https://github.com/",
    demo: "",
    accent: "#8b5cf6",
  },
 
  {
    id: "RideConnect",
    number: "02",
    title: "RideConnect ",
    description:
      "RideConnect — a full-stack ride-sharing web application designed to make booking, managing, and sharing rides simple, secure, and convenient.",
    problem: "Traditional ride-sharing often involves limited communication between riders and drivers, difficulty tracking rides in real time, and inconvenient payment management.",
    solution: "RideConnect provides a centralized platform where users can find and book rides, track journeys using live GPS, communicate through real-time chat, and manage payments through an integrated wallet system.",
    features: ["Live GPS ride tracking",
    "Real-time rider-driver chat",
    "In-app digital wallet",
    "Ride booking and management",
    "User authentication and profiles",
    "Driver and rider dashboards"],
    tech: ["React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "Google Maps API",
    "Socket.IO"],
    image: "/projects/placeholder.jpg",
    github: "https://github.com/krtxnsh/rideconnect.git",
    demo: "",
    accent: "#8b5cf6",
  },
  
];
