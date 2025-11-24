import { v4 as uuid } from "uuid";
import {
  AgentState,
  AppStateShape,
  Job,
  ProgressMap,
  ProgressWidget,
  UserProfile,
  Workspace,
  WorkspaceNoteBlock,
  WorkspaceResource,
  JobSearchPreferences,
} from "@/types/app";

const heading = (title: string): WorkspaceNoteBlock => ({
  id: uuid(),
  type: "heading",
  title,
});

const paragraph = (body: string): WorkspaceNoteBlock => ({
  id: uuid(),
  type: "text",
  body,
});

const divider = (): WorkspaceNoteBlock => ({ id: uuid(), type: "divider" });

const notesTemplate: WorkspaceNoteBlock[] = [
  heading("Role Overview"),
  paragraph(
    "We are targeting AI-centric roles that reward calm storytelling and measurable impact.",
  ),
  divider(),
  heading("Skill Priorities"),
  paragraph("• Systems design\n• Applied ML\n• Product narratives"),
];

const buildResources = (
  type: WorkspaceResource["type"],
): WorkspaceResource[] => [
  {
    id: uuid(),
    title: "Vector Search Primer",
    summary: "Learn how RAG pipelines power adaptive workspaces.",
    type,
    difficulty: "intermediate",
    tags: ["search", "ml"],
    status: "in-progress",
  },
  {
    id: uuid(),
    title: "Calm Systems Sprint",
    summary: "Document rituals that keep launches grounded.",
    type,
    difficulty: "foundation",
    tags: ["systems", "rituals"],
    status: "planned",
  },
];

export const defaultWorkspaces: Workspace[] = [
  {
    id: "ws-google-swe",
    title: "SWE at Google",
    targetRole: "Software Engineer, Workspace Intelligence",
    company: "Google",
    heroStatement: "Build adaptive productivity agents for billions of knowledge workers.",
    notes: notesTemplate,
    resources: buildResources("project"),
    certificates: buildResources("certificate"),
    courses: buildResources("course"),
    pinnedJobs: [],
    liveBlueprints: [],
    hasProgressMap: true,
    skills: ["Distributed Systems", "Gen AI", "OKR Storytelling"],
  },
  {
    id: "ws-spotify-data",
    title: "Data Analyst at Spotify",
    targetRole: "Associate Data Analyst, Fan Insights",
    company: "Spotify",
    heroStatement: "Translate listener signals into playlists and experiments.",
    notes: notesTemplate,
    resources: buildResources("project"),
    certificates: buildResources("certificate"),
    courses: buildResources("course"),
    pinnedJobs: [],
    liveBlueprints: [],
    hasProgressMap: false,
    skills: ["SQL", "Experimentation", "Storytelling"],
  },
];

export const defaultProfile: UserProfile = {
  id: "profile-hk",
  fullName: "Harper Knight",
  email: "harper@jurnee.ai",
  phone: "(415) 555-1185",
  lookingFor: "Product-minded SWE roles mixing AI and turquoise calm.",
  files: [],
};

const defaultAgent: AgentState = {
  isOpen: false,
  minimized: false,
  anchor: "floating",
  messages: [
    {
      id: uuid(),
      sender: "jurnee",
      text: "Hey! I’m ready to map your next milestone. Ask about goals, jobs, or skills.",
      createdAt: new Date().toISOString(),
    },
  ],
};

const widgets: ProgressWidget[] = [
  {
    id: "widget-mvs",
    title: "Trending AI Skills",
    kind: "mvs",
    mvsScore: 86,
    articles: [
      {
        id: uuid(),
        title: "Edge AI Brings Agents On-Device",
        summary: "Apple silicon unlocks private copilots for enterprise teams.",
        url: "https://developer.apple.com",
      },
      {
        id: uuid(),
        title: "Dashboards → Agents",
        summary: "Hiring managers expect agents summarizing telemetry by default.",
        url: "https://futuretools.ai",
      },
    ],
  },
  {
    id: "widget-learning",
    title: "Learning Momentum",
    kind: "learning",
    progressSeries: [
      { label: "LeetCode", value: 52 },
      { label: "DataLemur", value: 68 },
      { label: "Cert Prep", value: 41 },
    ],
  },
];

export const defaultProgressMap: ProgressMap = {
  id: "progress-primary",
  widgets,
  milestones: [
    { id: uuid(), label: "Ship AI portfolio v2", progress: 72 },
    { id: uuid(), label: "Finish ML loop", progress: 48 },
  ],
  goals: [
    { id: uuid(), label: "Reach L4 scope", completion: 55 },
    { id: uuid(), label: "Secure 3 on-sites", completion: 40 },
  ],
};

export const mockJobs: Job[] = [
  {
    id: "job-google-swe",
    title: "Software Engineer Intern, Workspace Intelligence",
    company: "Google",
    location: "Mountain View, CA",
    remote: false,
    type: "internship",
    industry: "Productivity",
    companyFocus: "faang",
    summary: "Ship copilots that understand Docs, Sheets, and Slides in real time.",
    responsibilities: [],
    requiredSkills: ["TypeScript", "Go", "Prompt Engineering"],
    keywords: ["Workspace", "GenAI"],
    url: "https://careers.google.com",
    coordinates: { latitude: 37.422, longitude: -122.084 },
  },
  {
    id: "job-apple-ml",
    title: "Machine Learning Engineer, Vision Pro",
    company: "Apple",
    location: "Cupertino, CA",
    remote: false,
    type: "full-time",
    industry: "Spatial Computing",
    companyFocus: "faang",
    summary: "Design on-device intelligence that respects privacy constraints.",
    responsibilities: [],
    requiredSkills: ["Swift", "C++", "Edge ML"],
    keywords: ["Vision Pro", "Edge"],
    url: "https://jobs.apple.com",
    coordinates: { latitude: 37.332, longitude: -122.031 },
  },
  {
    id: "job-rivian-analyst",
    title: "Data Analyst, Charging Network",
    company: "Rivian",
    location: "Irvine, CA",
    remote: true,
    type: "full-time",
    industry: "EV",
    companyFocus: "startups",
    summary: "Track market velocity scores for EV charging experiences.",
    responsibilities: [],
    requiredSkills: ["SQL", "Python", "Looker"],
    keywords: ["EV", "Analytics"],
    url: "https://rivian.com/careers",
    coordinates: { latitude: 33.6846, longitude: -117.8265 },
  },
  {
    id: "job-figma-u",
    title: "University Product Specialist",
    company: "Figma",
    location: "San Francisco, CA",
    remote: true,
    type: "internship",
    industry: "Design Tools",
    companyFocus: "startups",
    summary: "Coach student teams on systems thinking and templates.",
    responsibilities: [],
    requiredSkills: ["Facilitation", "Figma"],
    keywords: ["Community"],
    url: "https://figma.com/careers",
    coordinates: { latitude: 37.7749, longitude: -122.4194 },
  },
  {
    id: "job-spacex-software",
    title: "Associate Software Engineer, Starlink Ops",
    company: "SpaceX",
    location: "Redmond, WA",
    remote: false,
    type: "full-time",
    industry: "Aerospace",
    companyFocus: "non-faang",
    summary: "Craft dashboards and agents that keep Starlink stable globally.",
    responsibilities: [],
    requiredSkills: ["React", "Python", "Observability"],
    keywords: ["Starlink", "Monitoring"],
    url: "https://spacex.com/careers",
    coordinates: { latitude: 47.673988, longitude: -122.121513 },
  },
];

export const defaultJobPreferences: JobSearchPreferences = {
  query: "AI Product Intern",
  location: "San Francisco, CA",
  radius: 25,
  companyFocus: "all",
  mode: "ai",
  view: "list",
};

export const defaultAppState: AppStateShape = {
  profile: defaultProfile,
  workspaces: defaultWorkspaces,
  activeWorkspaceIds: [defaultWorkspaces[0].id],
  progressMap: defaultProgressMap,
  jobPreferences: defaultJobPreferences,
  agent: defaultAgent,
};
