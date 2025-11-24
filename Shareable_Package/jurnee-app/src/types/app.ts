export type WorkspaceResourceType = "project" | "course" | "certificate";

export interface WorkspaceResource {
  id: string;
  title: string;
  summary: string;
  type: WorkspaceResourceType;
  difficulty: "foundation" | "intermediate" | "advanced";
  tags: string[];
  status: "planned" | "in-progress" | "complete";
  link?: string;
}

export type NoteBlockType = "heading" | "text" | "divider";

export interface WorkspaceNoteBlock {
  id: string;
  type: NoteBlockType;
  title?: string;
  body?: string;
}

export interface BlueprintModule {
  id: string;
  title: string;
  bulletPoints: string[];
}

export interface LiveApplicationBlueprint {
  id: string;
  jobId: string;
  role: string;
  company: string;
  createdAt: string;
  modules: BlueprintModule[];
}

export interface Workspace {
  id: string;
  title: string;
  targetRole: string;
  company: string;
  heroStatement: string;
  notes: WorkspaceNoteBlock[];
  resources: WorkspaceResource[];
  certificates: WorkspaceResource[];
  courses: WorkspaceResource[];
  pinnedJobs: string[];
  liveBlueprints: LiveApplicationBlueprint[];
  hasProgressMap: boolean;
  skills: string[];
}

export interface JobMapPoint {
  latitude: number;
  longitude: number;
}

export type CompanyFocus = "startups" | "faang" | "non-faang" | "all";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: "internship" | "full-time";
  industry: string;
  companyFocus: CompanyFocus;
  summary: string;
  responsibilities: string[];
  requiredSkills: string[];
  keywords: string[];
  url: string;
  coordinates: JobMapPoint;
}

export interface JobSearchPreferences {
  query: string;
  location: string;
  radius: number;
  companyFocus: CompanyFocus;
  mode: "ai" | "manual";
  view: "list" | "map";
}

export interface ProfileFile {
  id: string;
  name: string;
  category: "Resume" | "Cover Letter" | "Other";
  size: number;
  uploadedAt: string;
  tags: string[];
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  lookingFor: string;
  files: ProfileFile[];
}

export interface ProgressArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
}

export interface ProgressWidget {
  id: string;
  title: string;
  kind: "mvs" | "learning" | "pinboard";
  mvsScore?: number;
  articles?: ProgressArticle[];
  progressSeries?: { label: string; value: number }[];
}

export interface ProgressMap {
  id: string;
  widgets: ProgressWidget[];
  milestones: { id: string; label: string; progress: number }[];
  goals: { id: string; label: string; completion: number }[];
}

export interface AgentMessage {
  id: string;
  sender: "user" | "jurnee";
  text: string;
  createdAt: string;
}

export type AgentAnchor = "floating" | "sidebar" | "avatar";

export interface AgentState {
  isOpen: boolean;
  minimized: boolean;
  anchor: AgentAnchor;
  messages: AgentMessage[];
}

export interface AppStateShape {
  profile: UserProfile;
  workspaces: Workspace[];
  activeWorkspaceIds: string[];
  progressMap: ProgressMap;
  jobPreferences: JobSearchPreferences;
  agent: AgentState;
}
