import { SITE } from "./site";

export interface Program {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Diversion & Courts" | "Reentry & Housing" | "Youth & Families" | "Driving & Safety" | "Harmed Parties";
  summary: string;
  whoRefers: string;
  feeNote: string;
  image: string;
  ctaLabel?: string;
  ctaUrl?: string;
  ctaExternal?: boolean;
  highlights: string[];
  details: string[];
  quote?: { text: string; attribution: string };
}

export const PROGRAMS: Program[] = [
  {
    slug: "court-diversion",
    title: "Court Diversion",
    shortTitle: "Court Diversion",
    category: "Diversion & Courts",
    summary:
      "If you’ve been offered diversion, you can choose to work with community members to repair harm instead of continuing through court.",
    whoRefers: "The State’s Attorney decides whether to offer diversion after a citation.",
    feeNote: "$175 for adults. Free for juveniles. Ask about a sliding scale, payment plan or waiver.",
    image: "/images/prog-diversion.jpg",
    highlights: [
      "Voluntary participation with support from a dedicated case coordinator",
      "Community review board helps craft a personalized restorative contract",
      "Harmed parties have a voice and may receive restitution or apologies",
      "Successful completion dismisses the charge so you avoid a permanent criminal record",
    ],
    details: [
      "After law enforcement issues a citation, the State's Attorney decides whether to offer a referral out of the court system to our independent, community-based Court Diversion program.",
      "Participants who choose Court Diversion meet with staff and a panel of trained Orange County volunteers to address the harm caused to people, property, relationships, and the community — as well as underlying factors that led to the charge.",
      "If the contract isn’t completed, the case returns to the State’s Attorney. If your referral says Pre-Charge, call the office and ask for the Pre-Charge coordinator.",
    ],
  },
  {
    slug: "tamarack",
    title: "Tamarack (Treatment-Focused Diversion)",
    shortTitle: "Tamarack Diversion",
    category: "Diversion & Courts",
    summary:
      "A restorative diversion pathway for adults with a prior record who are facing a new charge connected to substance use or mental health needs.",
    whoRefers: "State's Attorney referral",
    feeNote: "$175–$300 standard fee; payment plans, sliding scale, and fee waivers available.",
    image: "/images/prog-pretrial.jpg",
    highlights: [
      "Connects participants with substance use or mental health screening and treatment for 90 days",
      "Coordinates seamlessly if you already have an established provider",
      "Includes restorative accountability and addressing harm to impacted parties",
      "Successful completion leads to dismissal of the charge",
    ],
    details: [
      "Tamarack supports access to appropriate services and treatment to improve participant health and reduce future involvement with the criminal justice system.",
      "Each participant works one-on-one with a case manager through screenings, assessments, and 90 days of treatment engagement, alongside a restorative contract to repair harm.",
      "Ability to pay is never a barrier to participating in Tamarack.",
    ],
  },
  {
    slug: "pretrial-services",
    title: "Pretrial Services",
    shortTitle: "Pretrial Services",
    category: "Diversion & Courts",
    summary:
      "Get help finding mental health care or substance use treatment while your case is pending.",
    whoRefers: "Court referral or self-referral",
    feeNote: "Ask the coordinator about eligibility and any costs for outside treatment.",
    image: "/images/prog-pretrial.jpg",
    highlights: [
      "Needs screenings, risk assessments, and personalized service navigation",
      "Help scheduling and attending medical, counseling, or treatment appointments",
      "Ongoing check-ins to build stability while your court case is pending",
      "Available to adults charged with eligible offenses across Orange County",
    ],
    details: [
      "The Pretrial Services Program supports adults charged with a crime (excluding charges punishable by life imprisonment or requiring sex offender registry) who have immediate substance use or mental health needs during the pretrial period.",
      "A case coordinator works alongside you to connect with community-based treatment and support services so you can stabilize your life while navigating the court process.",
    ],
  },
  {
    slug: "community-reentry",
    title: "Community Reentry & Transitional Housing",
    shortTitle: "Reentry & Housing",
    category: "Reentry & Housing",
    summary:
      "Find a circle of support, ask about transitional housing after incarceration or learn about reparative panels.",
    whoRefers: "For housing, OCRJC works with Probation & Parole. Call us to discuss other reentry services.",
    feeNote: "Contact the reentry coordinator about housing availability and costs.",
    image: "/images/prog-reentry.jpg",
    highlights: [
      "CoSA: Weekly volunteer support & accountability teams for 12+ months post-release",
      "Transitional Housing: Safe short-term housing paired with permanent housing navigation",
      "Restorative Reentry: Help with medical insurance, employment, counseling, and benefits",
      "Reparative Panels: Community-guided accountability and repair",
    ],
    details: [
      "Returning home after incarceration is one of the hardest transitions a person can face. OCRJC's Community Reentry team partners closely with Probation & Parole and local landlords to provide steady, practical support.",
      "In Circles of Support and Accountability (CoSA), a returning 'core member' meets weekly for at least 12 months with a circle of trained community volunteers who encourage positive reintegration and mutual accountability.",
      "Our Transitional Housing Program provides short-term housing stability while coordinators help participants secure healthcare, employment, vocational training, and long-term permanent housing in Orange County.",
    ],
    quote: {
      text: "Without having CoSA and the people in it, I don't know where I'd be.",
      attribution: "Former CoSA Core Member",
    },
  },
  {
    slug: "youth-services",
    title: "Youth Services (BARJ, YSASP & Youth Diversion)",
    shortTitle: "Youth Services",
    category: "Youth & Families",
    summary:
      "Restorative programs designed specifically for young people and families, focusing on accountability, skill-building, and avoiding long-term court records.",
    whoRefers: "Police refer young people to YSASP. The State’s Attorney makes Youth Court Diversion referrals.",
    feeNote: "Youth Court Diversion is free for juveniles. Call about other youth programs.",
    image: "/images/prog-youth.jpg",
    ctaLabel: "YSASP notice follow-up form",
    ctaUrl: SITE.links.youthForm,
    ctaExternal: true,
    highlights: [
      "Youth Court Diversion: Community-based alternative to Family Court delinquency",
      "BARJ (Balanced & Restorative Justice): Youth accountability, competency, and community safety",
      "YSASP (Youth Substance Awareness Safety Program): Support for underage alcohol/cannabis citations to avoid fines and license suspension",
      "Family-inclusive, trauma-informed coordination",
    ],
    details: [
      "If you were cited to Family Court for juvenile delinquency, call 802-685-3172 to schedule a Youth Assessment & Screening Instrument (YASI) screening. If you received a diversion referral, call the same number.",
      "The YSASP form is for a notice of violation involving underage alcohol or cannabis possession or consumption. Complete it so a case manager can follow up.",
      "Through Balanced and Restorative Justice (BARJ), Youth Court Diversion, and the Youth Substance Awareness Safety Program (YSASP), youth reflect on the impact of their choices, connect with supportive resources, and complete meaningful restorative steps.",
    ],
  },
  {
    slug: "safe-driver",
    title: "Safe Driver Class & License Reinstatement (DLS)",
    shortTitle: "Safe Driver & DLS",
    category: "Driving & Safety",
    summary:
      "Register for the Safe Driver class or get help understanding what the DMV requires to restore your license.",
    whoRefers: "Open to everyone — Court Diversion, Reparative Panels, or self-referral",
    feeNote: "The class is $50, paid in advance by card, check or money order. License reinstatement is a separate service.",
    image: "/images/prog-diversion.jpg",
    ctaLabel: "Register for Safe Driver Class",
    ctaUrl: SITE.links.safeDriverSignup,
    ctaExternal: true,
    highlights: [
      "Safe Driver Class focuses on preventing unsafe, impaired, and distracted driving",
      "License Reinstatement (DLS) case managers gather your exact VT Judicial Bureau & DMV requirements",
      "Assistance with fine-reduction motions, payment plans, and out-of-state DMV holds",
      "Clear roadmap to legally restore your Vermont driving privileges",
    ],
    details: [
      "Choose a class date on the registration form, then pay your class fee. Paying the fee alone does not register you. If you need another date, check the statewide calendar and contact the center offering that class.",
      "If your referral says Driving with License Suspended (DLS) Diversion, call the office. This is a separate program with a $175 fee. Payment plans, a sliding scale and fee waivers are available.",
      "Our Driver's License Reinstatement (DLS) program pairs you with a case manager who reviews why your license is suspended, builds a realistic payment plan, explores Vermont Judicial Bureau fine reductions, and helps resolve court, insurance, or out-of-state DMV barriers.",
    ],
    quote: {
      text: "I now have specific tools and reminders of what safe driving looks like.",
      attribution: "Safe Driver Class Participant",
    },
  },
  {
    slug: "victim-services",
    title: "Victim & Harmed Party Services",
    shortTitle: "Victim Services",
    category: "Harmed Parties",
    summary:
      "If you’ve been hurt by a crime, you decide whether to take part, what to share and what support you want.",
    whoRefers: "You can reach out directly. You may also hear from our victim outreach coordinator.",
    feeNote: "Participation is voluntary. We support people who live in Orange County or were harmed here.",
    image: "/images/prog-victim.jpg",
    highlights: [
      "100% voluntary — you choose how much or how little you wish to participate",
      "Submit an impact statement or request restitution for documented losses",
      "Option to participate in a restorative circle or facilitated dialogue",
      "Dedicated support for anyone harmed in Orange County or living in Orange County",
    ],
    details: [
      "Restorative justice views crime first as harm done to real people and relationships — not just a broken statute. Meeting the needs of harmed parties is at the center of our work.",
      "Our Victim Services & Community Outreach Coordinator connects with impacted individuals to explain every option with zero pressure: sharing an impact statement, pursuing documented restitution, joining a restorative panel or circle, or connecting with statewide victim resources like the Vermont Center for Crime Victim Services and Safeline.",
    ],
  },
];
