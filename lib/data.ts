// All content sourced from the official IEEE SOU SB site (ieee.socet.edu.in),
// the branch's social profiles, and IEEE vTools event listings.

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Awards", href: "#achievements" },
  { label: "Chapters", href: "#chapters" },
  { label: "Events", href: "#events" },
  { label: "Connect", href: "#connect" },
  { label: "Contact", href: "#contact" },
]

export const stats = [
  { value: "225+", label: "Active members" },
  { value: "2017", label: "Founded" },
  { value: "5+", label: "Sub-chapters" },
  { value: "#1", label: "In Gujarat Section" },
]

export const benefits = [
  {
    icon: "Globe",
    title: "Global Network",
    body: "Connect with 400,000+ IEEE members across 83 societies worldwide and access cutting-edge research, journals and standards.",
  },
  {
    icon: "FlaskConical",
    title: "Technical Excellence",
    body: "Hands-on workshops, hackathons and industry-facing events that sharpen real-world engineering skills.",
  },
  {
    icon: "Trophy",
    title: "Award-Winning Branch",
    body: "Multiple national and regional recognitions, including the R10 SAC Outstanding Student Branch 2021 and India Council OSB Award 2024.",
  },
  {
    icon: "HeartHandshake",
    title: "Community Impact",
    body: "SIGHT initiatives, humanitarian tech outreach and collaborative projects that give back to society.",
  },
  {
    icon: "Briefcase",
    title: "Career Development",
    body: "Seminars, internships and career guidance sessions that open doors to global opportunities.",
  },
  {
    icon: "Cpu",
    title: "Stay Up to Date",
    body: "Keep pace with new inventions and research emerging worldwide, and publish your own work to a global audience.",
  },
]

export const awards = [
  {
    title: "Outstanding Student Branch Award",
    sub: "IEEE India Council — standing out among 1,145+ branches across India",
    year: "2024",
  },
  {
    title: "R10 SAC Outstanding Student Branch",
    sub: "IEEE Sparklers International SB — competing among 1,644+ student branches",
    year: "2021",
  },
  {
    title: "Best Rising Student Branch",
    sub: "Gujarat Section — awarded consecutively for three years",
    year: "2018–2020",
  },
  {
    title: "Best New Student Branch in Membership",
    sub: "Recognized at the Section level in our very first year",
    year: "2017",
  },
  {
    title: "AISYWLC Ambassador",
    sub: "Mr. Mahesh Khandla selected as Ambassador for Silver Oak University",
    year: "2025",
  },
  {
    title: "Largest Branch — Gujarat Section",
    sub: "225+ members making SOU SB the #1 student branch in the state",
    year: "Ongoing",
  },
]

export const chapters = [
  {
    abbr: "WIE",
    name: "Women in Engineering",
    type: "Affinity Group",
    description:
      "Promoting gender diversity and empowering women in tech through events like Cloud Convergence, Paperback Pals and ConnectWISE.",
    accent: "var(--chart-1)",
  },
  {
    abbr: "CS",
    name: "Computer Society Chapter",
    type: "Student Branch Chapter",
    description:
      "Organising workshops on cybersecurity, programming and modern computing. Co-hosts Research 101 and security monitoring sessions.",
    accent: "var(--chart-2)",
  },
  {
    abbr: "SPS",
    name: "Signal Processing Chapter",
    type: "Student Branch Chapter",
    description:
      "Hosts flagship events like AI Conclave Ahmedabad in collaboration with IEEE SPS Gujarat Section and GDG on Campus SOU.",
    accent: "var(--chart-3)",
  },
  {
    abbr: "SIGHT",
    name: "SIGHT Group",
    type: "Special Interest Group on Humanitarian Tech",
    description:
      "Runs GYAN workshops, SIGHT Day celebrations and technology outreach at charitable institutions.",
    accent: "var(--chart-4)",
  },
  {
    abbr: "ML",
    name: "ML Geeks Club",
    type: "Machine Learning Community",
    description:
      "Machine learning enthusiasts' club hosting events like PARAM Shavak: ML Unleashed using HPC resources at Silver Oak.",
    accent: "var(--chart-5)",
  },
]

export const flagshipEvent = {
  tag: "Flagship Event",
  title: "AI Conclave 2.0",
  subtitle: "The future of intelligence & next-gen innovation",
  description:
    "Become a sentinel of AI's future. Organized by Silver Oak University IEEE Student Branch and IEEE SPS Student Branch Chapter with IEEE SPS Gujarat Section, in collaboration with GDG on Campus Silver Oak University.",
  topics: [
    "Agentic AI",
    "Quantum Communication",
    "Computer Vision",
    "Nanotechnology",
    "Satellite Communication",
    "No-Code Platforms",
  ],
  image: "/images/ai-conclave.png",
}

export const speakers = [
  {
    name: "Dr. Deepak Mishra",
    role: "Head, Satnav Payload Electronic Division, ISRO · IEEE Senior Member",
    topic: "Quantum Communication in Satellite Communications",
  },
  {
    name: "Mr. Harshal Trivedi",
    role: "Chief AI Officer, Sahana Pvt. Ltd. · Founder & CEO, Tusker AI",
    topic: "Computer Vision and the Concept of No-Code Platforms",
  },
  {
    name: "Mr. Gowrav Vishwakarma",
    role: "Founder, XAVOC Technocrats Pvt. Ltd. · Interim CTO, Nutricheck",
    topic: "Fundamentals of Agentic AI",
  },
  {
    name: "Dr. Maitrik Shah",
    role: "Asst. Prof., L.D. College of Engineering · Best Paper Awardee IEEE InGARSS",
    topic: "Machine Learning Meets Signal Processing",
  },
  {
    name: "Dr. Rutu Parekh",
    role: "Asst. Prof., DA-IICT · Vice Chair, IEEE Nanotechnology Council, Gujarat",
    topic: "Signal Processing in Nano Technology",
  },
]

export const pastEvents = [
  {
    title: "AI Conclave — Ahmedabad 2024",
    org: "SPS · GDG on Campus",
    cat: "Technical",
    blurb: "Organised with IEEE SPS Gujarat Section & GDG on Campus SOU. Keynotes, workshops and AI quizzes.",
  },
  {
    title: "Python 101",
    org: "IEEE Student Branch",
    cat: "Workshop",
    blurb: "Two-day hands-on workshop on Python fundamentals and practical applications for students.",
  },
  {
    title: "Linux Essentials: The Open Source Way",
    org: "Red Hat Academy",
    cat: "Workshop",
    blurb: "Presented with Red Hat Academy and the PARAM Shavak facility. Earn a Red Hat certificate.",
  },
  {
    title: "Android App Development Internship",
    org: "CCE, SOU",
    cat: "Internship",
    blurb: "15-day intensive program on Android with Java, run in collaboration with CCE, SOU.",
  },
  {
    title: "Oracle Cloud Day — Ahmedabad",
    org: "AIOUG",
    cat: "Technical",
    blurb: "Organised with the All India Oracle Users Group to explore cloud and enterprise solutions.",
  },
  {
    title: "Workshop on Security Monitoring",
    org: "CSE-CS · SecureOps",
    cat: "Workshop",
    blurb: "Collaboration with the Dept. of CSE-CS & SecureOps on cybersecurity monitoring techniques.",
  },
  {
    title: "Research 101",
    org: "WIE · Computer Society",
    cat: "Research",
    blurb: "Co-hosted with WIE SB AG and CS SBC to guide students into academic research writing.",
  },
  {
    title: "SIGHT Day 2024",
    org: "SIGHT Gujarat Section",
    cat: "Community",
    blurb: "Humanitarian tech outreach at Navjeevan Charitable Trust with IEEE SIGHT Gujarat Section.",
  },
  {
    title: "Wrath of Words 2.0",
    org: "IEEE Day",
    cat: "Competition",
    blurb: "Offline debate competition on IEEE Day, boosting communication and confidence across SOU.",
  },
  {
    title: "Paperback Pals — Pages Unfolded",
    org: "WIE Affinity Group",
    cat: "Social",
    blurb: "A WIE AG book club event celebrating literary culture and peer-to-peer storytelling.",
  },
  {
    title: "PARAM Shavak: ML Unleashed",
    org: "ML Geeks Club",
    cat: "Tech Talk",
    blurb: "Showcasing machine learning experiments on SOU's high-performance computing facility.",
  },
  {
    title: "Venture Verse",
    org: "R10 Entrepreneurship · WIE",
    cat: "Pitching",
    blurb: "Entrepreneurship & pitching arena by IEEE R10 Entrepreneurship Committee, WIE AG & SOU SB.",
  },
]

export const founder = {
  initials: "SK",
  quote:
    "My message to everyone considering joining the Silver Oak University IEEE Student Branch is that here you will experience 360° Development: 180° Comprehensive Development and 180° Personal Inner Development. You will stay up-to-date with various new inventions and research emerging worldwide by building a strong network with other students and experts. You will have excellent opportunities for your career by attending various seminars, conferences and activities, and build your confidence and foster all-around development.",
  name: "Dr. Satvik Khara",
  title:
    "Senior Member IEEE · Dean, Diploma Engineering, SOU · Chairperson, SIGHT Gujarat Section · Secretary, CS Gujarat Section · Founding Member, IEEE SOU SB",
}

export const socials = [
  {
    label: "Official Website",
    handle: "ieee.socet.edu.in",
    href: "https://ieee.socet.edu.in",
    icon: "Globe",
  },
  {
    label: "LinkedIn",
    handle: "ieee-silveroakuni",
    href: "https://in.linkedin.com/company/ieee-silveroakuni",
    icon: "Linkedin",
  },
  {
    label: "Threads",
    handle: "@ieee_silveroakuni",
    href: "https://www.threads.com/@ieee_silveroakuni",
    icon: "AtSign",
  },
  {
    label: "YouTube",
    handle: "Silver Oak University IEEE SB",
    href: "https://www.youtube.com/channel/UC09ml-6jftXhauyPGDccWWg",
    icon: "Youtube",
  },
  {
    label: "Email",
    handle: "ieee.fbc@socet.edu.in",
    href: "mailto:ieee.fbc@socet.edu.in",
    icon: "Mail",
  },
]

export const contact = {
  address:
    "352–353A, Nr. Bhavik Publications, Opp. Bhagwat Vidyapith, S.G. Highway, Ahmedabad, Gujarat – 382481",
  phone: "+91 079 6604 6304",
  email: "ieee.fbc@socet.edu.in",
  university: "silveroakuni.ac.in",
  universityHref: "https://silveroakuni.ac.in",
}
