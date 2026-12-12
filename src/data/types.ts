// Shared data model for the prototype. All records are mock data.

export type Role = 'patient' | 'carer' | 'maker' | 'organisation';

export interface Member {
  id: string;
  name: string; // display name or pseudonym
  role: Role;
  location: string;
  bio: string;
  interests: string[];
  avatarHue: number; // used to tint the initials avatar
}

export type CommunityCategory = 'daily' | 'care' | 'carers' | 'school-work' | 'art';
export type PostType = 'experience' | 'ask' | 'need' | 'idea';
export type Visibility = 'public' | 'members' | 'circle';

export interface Comment {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Post {
  id: string;
  type: PostType;
  category: CommunityCategory;
  title: string;
  body: string;
  authorId: string;
  displayName: string; // pseudonym shown on the post
  visibility: Visibility;
  makerConsent: boolean; // explicit opt-in to Co-create. Default false.
  consentScope?: string[]; // what makers may see
  highRisk?: boolean; // skin contact / wound care: DIY paused
  createdAt: string;
  tags: string[];
  comments: Comment[];
  saves: number;
  saved?: boolean;
  reported?: boolean;
  needId?: string; // set when the author shared it to the Needs Board
  draft?: boolean;
  attachments?: string[];
}

// 'daily' is the general "Daily living" activity, for posts in that category that are not about dressing, eating or mobility.
export type Activity = 'drawing' | 'dressing' | 'eating' | 'school' | 'home' | 'mobility' | 'play' | 'daily';
export type BoardStatus = 'open' | 'matching' | 'in-project' | 'paused';

export interface Need {
  id: string;
  postId?: string;
  title: string;
  summary: string;
  ownerId: string; // the patient or carer who defines the need
  displayName: string;
  activity: Activity;
  region: string;
  skills: string[];
  status: BoardStatus;
  highRisk?: boolean;
  supporters: number;
  interestedMakerIds: string[];
  projectId?: string;
  createdAt: string;
}

export interface Idea {
  id: string;
  title: string;
  summary: string;
  authorId: string;
  activity: Activity;
  region: string;
  skills: string[];
  stage: 'sketch' | 'prototype' | 'testing';
  lookingFor: string;
  feedbackCount: number;
  createdAt: string;
  projectId?: string;
}

export type ProjectStage = 'needs' | 'design' | 'review' | 'share';
export type ReviewState = 'concept' | 'review-pending' | 'professional-review' | 'reviewed';

export interface ProjectMember {
  memberId: string;
  responsibility: string;
  decisionMaker?: boolean;
}

export interface ConceptVersion {
  id: string;
  label: string; // e.g. Concept v1
  summary: string;
  changes: string;
  authorId: string;
  createdAt: string;
  sketch: 'holder-a' | 'holder-b' | 'holder-c';
}

export interface Feedback {
  id: string;
  authorId: string;
  body: string;
  decision?: 'keep' | 'revise' | 'approve';
  createdAt: string;
  /** Concept version this feedback responds to ('goal' when sent before any concept). Optional: older demo data has none. */
  conceptId?: string;
}

export interface Project {
  id: string;
  title: string;
  needId?: string;
  ideaId?: string;
  goal: string; // patient-defined goal, in their words
  /** false while the goal owner has not written the goal yet (a project started from a maker's idea). Absent means written. */
  goalConfirmed?: boolean;
  goalOwnerId: string;
  members: ProjectMember[];
  stage: ProjectStage;
  concepts: ConceptVersion[];
  feedback: Feedback[];
  review: ReviewState;
  reviewNote: string;
  resourceId?: string;
  createdAt: string;
}

export type ResourceType = 'solution' | 'guide' | 'design-file' | 'template';

export interface Material {
  id: string;
  name: string;
  qty: string;
  unitCost: number; // GBP, estimated
  supplier: string;
  localNote?: string;
}

export interface MakingStep {
  id: string;
  title: string;
  body: string;
  imageAlt: string;
}

export interface DesignFile {
  id: string;
  name: string;
  kind: 'STL' | 'CAD' | 'PDF' | 'Image';
  version: string;
  source: string;
}

export interface Risk {
  id: string;
  text: string;
  status: 'open' | 'mitigated' | 'needs-professional';
}

export interface VersionEntry {
  version: string;
  date: string;
  summary: string;
  reason: string;
}

export interface ResourceContent {
  version: string;
  summary: string;
  goal: string;
  suitableFor: string[];
  notSuitableFor: string[];
  preferences: string;
  consentScope: string;
  files: DesignFile[];
  materials: Material[];
  steps: MakingStep[];
  risks: Risk[];
  review: ReviewState;
  reviewNote: string;
  changeSummary: string;
}

export interface ResourceFeedback {
  id: string;
  authorName: string;
  body: string;
  kind: 'feedback' | 'adaptation-request';
  status: 'new' | 'recorded' | 'revision-requested';
  createdAt: string;
}

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  activity: Activity;
  authors: string[]; // member ids
  projectId?: string;
  origin: string;
  licence: string;
  public: ResourceContent | null; // what users see (null until first publish)
  draft?: ResourceContent; // contributor working draft
  draftState?: 'editing' | 'submitted' | 'approved';
  publishConsent?: boolean;
  history: VersionEntry[];
  feedback: ResourceFeedback[];
  related: string[];
  /** Set on a guide or worksheet that belongs to one solution, e.g. 005 → 001. Explicit, never inferred from titles.
      The two records keep their own review states. */
  guideFor?: string;
}

export type HubType = 'maker' | 'organisation' | 'supplier' | 'professional';

export interface HubEntry {
  id: string;
  name: string;
  type: HubType;
  country: string;
  region: string;
  skills: string[];
  scope: string;
  contact: string;
  access: string[];
}

export interface ShowcaseItem {
  id: string;
  title: string;
  creatorId: string;
  kind: 'artwork' | 'handmade' | 'project' | 'writing';
  description: string;
  palette: [string, string];
  supportOpen: boolean;
}

export interface Opportunity {
  id: string;
  title: string;
  partner: string;
  kind: 'materials' | 'expertise' | 'time' | 'funding';
  description: string;
}
