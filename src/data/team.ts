export interface StaffMember {
  name: string;
  title: string;
  programs: string;
  email: string;
  phone: string;
  photo: string;
  bio: string;
}

export const STAFF: StaffMember[] = [
  {
    name: "Kym Anderson",
    title: "Co-Executive Director & Post-Conviction Program Director",
    programs: "Leadership, Post-Conviction & Reentry Programs",
    email: "kym@ocrjvt.org",
    phone: "802-636-7104",
    photo: "/images/team-kym.jpg",
    bio: "Kym's restorative justice work started 30 years ago in King County, Washington. She has held many titles: advocate, coordinator, trainer, investigator, facilitator, and director. Most people also call her a dreamer — and you will too — after you talk to her about her vision for her programs. Come meet her dog, Calvin, in our office.",
  },
  {
    name: "Jason Garry",
    title: "Adult Diversion & Volunteer Coordinator",
    programs: "Adult Diversion, License Reinstatement (DLS), Volunteers",
    email: "Jason@ocrjvt.org",
    phone: "802-636-7105",
    photo: "/images/team-jason.jpg",
    bio: "Since earning his Master's Degree in Criminal Justice, Jason has practiced Restorative Justice in many settings where people have been harmed. He believes in a balance of justice that engages victims and responsible parties in creating equal experiences of resolution rather than equal amounts of loss.",
  },
  {
    name: "Lisa Lee",
    title: "Victim Services & Community Outreach Coordinator",
    programs: "Victim Services, Community Outreach",
    email: "Lisa@ocrjvt.org",
    phone: "802-636-7107",
    photo: "/images/team-lisa.jpg",
    bio: "Lisa brings 15 years of community engagement experience as an organizer, educator, and human services worker. Prior to joining OCRJC, she taught students while growing food and flowers in prison yards in the Boston area. Outside of work, you'll find her in wild spaces, gardening, or experimenting in the kitchen.",
  },
  {
    name: "Kimani James",
    title: "Coordinator of Restorative Justice Programs",
    programs: "BARJ, YSASP, Pretrial Services, Family Diversion",
    email: "Kimani@ocrjvt.org",
    phone: "802-636-7102",
    photo: "/images/team-kimani.png",
    bio: "Guided by the motto 'Out of many, One people,' Kimani brings a background spanning engineering, farming, affordable housing, Lamoille Equity Team advocacy, and data management. He believes most people do better when someone truly listens to their story and helps them find a way forward.",
  },
  {
    name: "Rick Pereira",
    title: "Coordinator of Restorative Justice Programs",
    programs: "Pre-Charge & Reparative Panels",
    email: "rick@ocrjvt.org",
    phone: "802-636-7947",
    photo: "/images/team-rick.png",
    bio: "Previously a restorative justice panel case coordinator in Montpelier, Rick entered restorative justice through social justice advocacy, court accompaniment, and volunteering on a CoSA team after moving to Vermont in 2022. His background also includes technical writing, policy, and cabinetmaking.",
  },
  {
    name: "Spencer Bronk",
    title: "Coordinator of Restorative Justice Programs",
    programs: "Transitional Housing, Pretrial Services",
    email: "Spencer@ocrjvt.org",
    phone: "802-636-7578",
    photo: "/images/team-spencer.png",
    bio: "Originally from Boston, Spencer spent time farming in California before moving to Vermont in 2020 to work in human services. Outside of supporting Transitional Housing and Pretrial participants, Spencer is most excited while birding, playing board games, or dancing.",
  },
];

export const OFFICE_GREETER = {
  name: "Calvin",
  title: "Chief Office Greeter",
  photo: "/images/team-calvin.jpg",
  bio: "Calvin welcomes visitors, staff, and community members at our Chelsea office with calm energy and friendly greetings.",
};

export const BOARD = [
  { role: "Chair", name: "Loretta Stalnaker" },
  { role: "Vice Chair", name: "Heather Waterbury" },
  { role: "Treasurer", name: "Jenny Cummings" },
  { role: "Member at Large", name: "Annette Kennedy" },
  { role: "Member at Large", name: "Martha Mathis" },
];
