export const projects = [
  {
    id: "dome", title: "Spatial Dome", repo: "spiral-dome",
    summary: "A photo sphere you can spin with a wave of your hand.",
    detail: "Photos wrap around a 3D sphere. An open hand rotates the view, a fist controls zoom and a swipe sends the photos spinning with momentum.",
    tech: ["Three.js", "React", "MediaPipe"],
  },
  {
    id: "rebuild", title: "Rebuild", repo: "rebuild",
    summary: "A 3D village where students use science to restore power, food and water.",
    detail: "After a storm hits Palampur, players repair the village through hands-on science and maths puzzles. Each repair brings colour back to part of the landscape.",
    tech: ["Three.js", "Blender", "WebGL"],
  },
  {
    id: "memory", title: "MemoryBridge", repo: "memorybridge-final",
    summary: "A family storybook and memory companion for people living with dementia.",
    detail: "Family members curate photos and verify stories in a web app. The tablet experience turns those stories into albums, simple puzzles and conversations grounded in the family’s memories.",
    tech: ["Express", "Prisma", "PostgreSQL"],
  },
  {
    id: "pool", title: "QuickPool", repo: "QuickPool",
    summary: "A ride pooling app that brings people on similar routes together.",
    detail: "Riders can browse routes, join groups and review past trips. Route matching and automated group formation help coordinate shared journeys.",
    tech: ["React Native", "Expo", "MongoDB", "Node.js"],
  },
  {
    id: "cap", title: "Smart Navigation Cap",
    summary: "A wearable concept that turns directions into vibrations.",
    detail: "A Bluetooth connection sends navigation cues to the cap. Small motors signal which way to turn while leaving the wearer’s ears free for street sounds.",
    tech: ["ESP32", "Bluetooth", "Haptics"],
  },
  {
    id: "ride", title: "RideConnect",
    summary: "A ride-sharing concept with driver and passenger dashboards.",
    detail: "The booking flow connects trip requests, GPS tracking, chat and a rider wallet in a single interface.",
    tech: ["React", "Express", "MongoDB", "Socket.IO"],
  },
];
