export const STATS = [
  { value: "3+", label: "years in production ops" },
  { value: "8-10", label: "independent prod environments" },
  { value: "99.9%", label: "contractual SLA targets" },
  { value: "5-8", label: "engineers coordinated" },
] as const;

export const PROJECTS = [
  {
    name: "buckle",
    href: "https://github.com/idipi/buckle",
    desc: "Seatbelt sandbox and hardware capability broker for AI agents on macOS. A personal experiment.",
    tags: ["Shell", "macOS"],
  },
  {
    name: "instabridge",
    href: "https://github.com/idipi/instabridge",
    desc: "Instagram DM to Telegram bridge, run as a systemd service.",
    tags: ["Python", "systemd"],
  },
  {
    name: "quietupdate",
    href: "https://github.com/idipi/quietupdate",
    desc: "Tracks macOS security updates without Apple's upgrade nag.",
    tags: ["Shell", "macOS"],
  },
] as const;
