export const bkStats = {
  type: "Web app",
  date: "May 2025",
  stack: ["MERN", "Ola maps", "Razorpay", "React Query"],
  links: [
    {
      name: "Live",
      dest: "https://burger-killa.vercel.app/",
    },
    {
      name: "Code",
      dest: "https://github.com/Jaivardhansingh3095/Burger-Killa",
    },
  ],
};

export const keytyppStats = {
  type: "Web app",
  date: "March 2026",
  stack: ["React", "Tailwind", "Framer Motion", "Zustand", "Recharts"],
  links: [
    {
      name: "Live",
      dest: "https://burger-killa.vercel.app/",
    },
    {
      name: "Code",
      dest: "https://github.com/Jaivardhansingh3095/KeyTypp",
    },
  ],
};

export const bkNotes = [
  "I built Burger Killa as my first full-stack MERN application to step beyond frontend development. On earlier projects, I relied on managed services like Supabase and Kinde to handle the backend and authentication. However, this time, I wanted to build everything from the ground up.",
  "My goal was to understand how every layer connects, from designing REST APIs and managing MongoDB schemas to implementing custom JWT authentication and role-based authorization from scratch.",
  "I started with the core MVC architecture and gradually layered in real-world complexity, integrating map-based geolocation, end-to-end payment cycles, and optimized image uploads.",
  "Handling asynchronous data loading, state management, and graceful error handling across the full stack taught me the most, turning a simple ordering concept into a production-ready application.",
];

export const keytyppNotes = [
  "I built KeyTypp inspired by Monkeytype, a pure frontend project designed to punch above its weight on visual craft and interaction feel. Stripping away backend complexity gave me a focused space to deepen my frontend engineering fundamentals.",
  "Rather than following a tutorial, I reverse engineered core typing mechanics through hands-on analysis, implementing them alongside purposeful Framer Motion animations that give the interface tactile responsiveness.",
  "Designing a multi-theme experience pushed me to architect scalable CSS color systems, balancing light and dark palettes for consistent contrast and readability across extended typing sessions.",
  "I adopted Zustand over Redux to eliminate boilerplate, which simplified managing overlapping real-time states and useEffect lifecycles during active typing sessions.",
  "I engineered a reusable mechanical keyboard component with copyable source code for other developers, and integrated Recharts with image export so users can inspect exact WPM dips and error clusters after every test.",
];
