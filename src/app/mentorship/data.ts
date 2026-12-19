export type MentorshipStat = {
  label: string;
  value: string;
};

export type MentorshipSession = {
  title: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const mentorshipProfile = {
  name: "Moeid Heidari",
  role: "Cloud & infrastructure engineer at Volvo Cars",
  location: "Sweden",
  status: "Active mentor on ADPList",
  source: "https://adplist.org/mentors/moeid-heidari",
  topmate: "https://topmate.io/moeidheidari",
  profile: {
    overview: "38 achievements",
    focus: ["Back-end", "Full stack", "Development Operations"],
    industries: ["Tech", "Automotive", "Consulting"],
    languages: ["English", "Persian"],
  },
  about:
    "With 16+ years of software engineering experience, I mentor in Back-end, Full Stack, and Development Operations with a focus on cloud-native architecture, distributed systems, and scalable infrastructure.",
  socialLinks: [
    { label: "Website", href: "https://moeidheidari.com" },
    { label: "ADPList", href: "https://adplist.org/mentors/moeid-heidari" },
    { label: "LinkedIn", href: "https://linkedin.com/in/moeidheidari" },
    { label: "GitHub", href: "https://github.com/moeidheidari" },
  ] as SocialLink[],
  stats: [
    { label: "Sessions completed", value: "411" },
    { label: "People helped", value: "237" },
    { label: "Total mentoring time", value: "13,905 mins" },
    { label: "Countries", value: "29" },
  ] as MentorshipStat[],
  availableSessions: [
    {
      title: "Discussion around software career path and trends",
    },
  ] as MentorshipSession[],
};
