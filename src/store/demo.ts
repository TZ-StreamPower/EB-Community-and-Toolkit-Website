// Single demo store. Keeps every page in step (a need, its project and its
// toolkit record are the same objects everywhere). Saved to localStorage so a
// presenter can refresh without losing the flow. "Reset demo" restores seed data.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as seed from '../data/seed';
import type {
  Activity, CommunityCategory, Feedback, Idea, MakingStep, Material, Need, Post, PostType,
  Project, ProjectStage, Resource, ResourceContent, Risk, Visibility, DesignFile,
} from '../data/types';

export type ViewMode = 'standard' | 'simple';

export interface Settings {
  view: ViewMode;
  textScale: number;
  reducedMotion: boolean;
}

export interface NewPostInput {
  type: PostType;
  category: CommunityCategory;
  title: string;
  body: string;
  displayName: string;
  visibility: Visibility;
  makerConsent: boolean;
  consentScope: string[];
  highRisk: boolean;
  activity: Activity;
  attachments: string[];
  draft?: boolean;
}

interface Data {
  posts: Post[];
  needs: Need[];
  ideas: Idea[];
  projects: Project[];
  resources: Resource[];
}

interface State extends Data {
  settings: Settings;
  /** Toolkit records the current user saved in the Library (ids). */
  savedResourceIds: string[];
  toastMsg: string | null;
  toastKey: number;
  setSettings: (s: Partial<Settings>) => void;
  toast: (msg: string) => void;
  clearToast: () => void;
  resetDemo: () => void;

  addComment: (postId: string, body: string) => void;
  toggleSave: (postId: string) => void;
  reportPost: (postId: string) => void;
  createPost: (input: NewPostInput) => Post;

  supportNeed: (needId: string) => void;
  offerHelp: (needId: string, makerId: string) => void;
  startProject: (needId: string) => Project;
  giveIdeaFeedback: (ideaId: string) => void;
  startIdeaProject: (ideaId: string) => Project;

  addFeedback: (projectId: string, fb: Omit<Feedback, 'id' | 'createdAt'>) => void;
  simulateRevision: (projectId: string) => void;
  setStage: (projectId: string, stage: ProjectStage) => void;
  requestReview: (projectId: string) => void;
  simulateReview: (projectId: string) => void;
  documentToToolkit: (projectId: string) => string;

  updateDraft: (resId: string, patch: Partial<ResourceContent>) => void;
  addMaterial: (resId: string, m: Omit<Material, 'id'>) => void;
  removeMaterial: (resId: string, id: string) => void;
  addStep: (resId: string, s: Omit<MakingStep, 'id'>) => void;
  updateStep: (resId: string, id: string, s: Partial<MakingStep>) => void;
  removeStep: (resId: string, id: string) => void;
  addFile: (resId: string, f: Omit<DesignFile, 'id'>) => void;
  removeFile: (resId: string, id: string) => void;
  addRisk: (resId: string, text: string) => void;
  setRiskStatus: (resId: string, id: string, status: Risk['status']) => void;
  submitResourceFeedback: (resId: string, authorName: string, body: string, kind: 'feedback' | 'adaptation-request') => void;
  setFeedbackStatus: (resId: string, fbId: string, status: 'recorded' | 'revision-requested') => void;
  setPublishConsent: (resId: string, v: boolean) => void;
  submitDraft: (resId: string) => void;
  simulateApproval: (resId: string) => void;
  publishDraft: (resId: string) => void;
  startNewDraft: (resId: string) => void;
  toggleSaveResource: (resId: string) => void;
}

const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8)}`;
const today = () => new Date().toISOString().slice(0, 10);
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

const initialData = (): Data => ({
  posts: clone(seed.posts),
  needs: clone(seed.needs),
  ideas: clone(seed.ideas),
  projects: clone(seed.projects),
  resources: clone(seed.resources),
});

const bumpVersion = (v: string) => {
  const m = v.match(/^v(\d+)\.(\d+)$/);
  return m ? `v${m[1]}.${Number(m[2]) + 1}` : `${v}+1`;
};

export const useDemo = create<State>()(
  persist(
    (set, get) => {
      const mapRes = (resId: string, fn: (r: Resource) => Resource) =>
        set((s) => ({ resources: s.resources.map((r) => (r.id === resId ? fn(r) : r)) }));
      const mapDraft = (resId: string, fn: (d: ResourceContent) => ResourceContent) =>
        mapRes(resId, (r) => (r.draft ? { ...r, draft: fn(r.draft), draftState: r.draftState === 'approved' ? 'editing' : r.draftState } : r));
      const mapProject = (id: string, fn: (p: Project) => Project) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? fn(p) : p)) }));

      return {
        ...initialData(),
        settings: { view: 'standard', textScale: 1, reducedMotion: false },
        savedResourceIds: [],
        toastMsg: null,
        toastKey: 0,
        setSettings: (p) => set((s) => ({ settings: { ...s.settings, ...p } })),
        toast: (msg) => set((s) => ({ toastMsg: msg, toastKey: s.toastKey + 1 })),
        clearToast: () => set({ toastMsg: null }),
        resetDemo: () => set({ ...initialData(), savedResourceIds: [] }),

        addComment: (postId, body) => set((s) => ({
          posts: s.posts.map((p) => p.id === postId
            ? { ...p, comments: [...p.comments, { id: uid('c'), authorId: seed.CURRENT_USER_ID, body, createdAt: today() }] }
            : p),
        })),
        toggleSave: (postId) => set((s) => ({
          posts: s.posts.map((p) => p.id === postId ? { ...p, saved: !p.saved, saves: p.saves + (p.saved ? -1 : 1) } : p),
        })),
        reportPost: (postId) => set((s) => ({ posts: s.posts.map((p) => p.id === postId ? { ...p, reported: true } : p) })),

        createPost: (input) => {
          const post: Post = {
            id: uid('p'), type: input.type, category: input.category, title: input.title, body: input.body,
            authorId: seed.CURRENT_USER_ID, displayName: input.displayName, visibility: input.visibility,
            makerConsent: input.makerConsent, consentScope: input.consentScope, highRisk: input.highRisk,
            createdAt: today(), tags: [], comments: [], saves: 0, draft: input.draft, attachments: input.attachments,
          };
          const extra: Partial<Data> = {};
          // Only an explicit opt-in moves anything into Co-create.
          if (!input.draft && input.makerConsent && input.type === 'need') {
            const need: Need = {
              id: uid('n'), postId: post.id, title: input.title, summary: input.body.slice(0, 140),
              ownerId: seed.CURRENT_USER_ID, displayName: input.displayName, activity: input.activity, region: 'UK',
              skills: [], status: input.highRisk ? 'paused' : 'open', highRisk: input.highRisk,
              supporters: 0, interestedMakerIds: [], createdAt: today(),
            };
            post.needId = need.id;
            extra.needs = [need, ...get().needs];
          }
          if (!input.draft && input.makerConsent && input.type === 'idea') {
            const idea: Idea = {
              id: uid('i'), title: input.title, summary: input.body.slice(0, 140), authorId: seed.CURRENT_USER_ID,
              activity: input.activity, region: 'UK', skills: [], stage: 'sketch', lookingFor: 'Co-designers',
              feedbackCount: 0, createdAt: today(),
            };
            extra.ideas = [idea, ...get().ideas];
          }
          set((s) => ({ posts: [post, ...s.posts], ...extra }));
          return post;
        },

        supportNeed: (needId) => set((s) => ({ needs: s.needs.map((n) => n.id === needId ? { ...n, supporters: n.supporters + 1 } : n) })),
        offerHelp: (needId, makerId) => set((s) => ({
          needs: s.needs.map((n) => n.id === needId && !n.interestedMakerIds.includes(makerId)
            ? { ...n, interestedMakerIds: [...n.interestedMakerIds, makerId], status: n.status === 'open' ? 'matching' : n.status }
            : n),
        })),
        startProject: (needId) => {
          const need = get().needs.find((n) => n.id === needId)!;
          if (need.projectId) return get().projects.find((p) => p.id === need.projectId)!;
          const post = get().posts.find((p) => p.id === need.postId);
          const project: Project = {
            id: uid('pr'), title: need.title, needId, goal: post?.body ?? need.summary, goalOwnerId: need.ownerId,
            members: [
              { memberId: need.ownerId, responsibility: 'Defines the goal and makes key decisions', decisionMaker: true },
              ...need.interestedMakerIds.map((m) => ({ memberId: m, responsibility: 'Concept design and making' })),
            ],
            stage: 'needs', concepts: [], feedback: [], review: 'concept',
            reviewNote: 'Concept stage. Nothing here is reviewed yet.', createdAt: today(),
          };
          set((s) => ({
            projects: [project, ...s.projects],
            needs: s.needs.map((n) => n.id === needId ? { ...n, projectId: project.id, status: 'in-project' } : n),
          }));
          return project;
        },
        startIdeaProject: (ideaId) => {
          const idea = get().ideas.find((i) => i.id === ideaId)!;
          const existing = get().projects.find((p) => p.ideaId === ideaId);
          if (existing) return existing;
          // Maker-initiated: a person with lived experience joins as co-designer and owns the goal.
          const project: Project = {
            id: uid('pr'), title: idea.title, ideaId, goal: `${idea.summary} Goal to be confirmed in the co-designer's own words.`, goalOwnerId: seed.CURRENT_USER_ID,
            members: [
              { memberId: seed.CURRENT_USER_ID, responsibility: 'Co-designer · Defines goals and decisions', decisionMaker: true },
              { memberId: idea.authorId, responsibility: 'Maker · Proposed the idea, develops concepts' },
            ],
            stage: 'needs', concepts: [], feedback: [], review: 'concept',
            reviewNote: 'Concept stage. Nothing here is reviewed yet.', createdAt: today(),
          };
          set((s) => ({ projects: [project, ...s.projects], ideas: s.ideas.map((i) => i.id === ideaId ? { ...i, projectId: project.id } : i) }));
          return project;
        },
        giveIdeaFeedback: (ideaId) => set((s) => ({ ideas: s.ideas.map((i) => i.id === ideaId ? { ...i, feedbackCount: i.feedbackCount + 1 } : i) })),

        addFeedback: (projectId, fb) => mapProject(projectId, (p) => ({
          ...p, feedback: [...p.feedback, { ...fb, id: uid('f'), createdAt: today() }],
        })),
        simulateRevision: (projectId) => mapProject(projectId, (p) => {
          const n = p.concepts.length + 1;
          const lastFb = [...p.feedback].reverse().find((f) => f.authorId === p.goalOwnerId);
          const maker = p.members.find((m) => !m.decisionMaker && m.memberId !== 'm-rev')?.memberId ?? 'm-alex';
          return {
            ...p,
            stage: p.stage === 'needs' ? 'design' : p.stage,
            concepts: [...p.concepts, {
              id: uid('cv'), label: `Concept v${n}`, authorId: maker, createdAt: today(),
              sketch: (['holder-a', 'holder-b', 'holder-c'] as const)[Math.min(n - 1, 2)],
              summary: n === 1 ? 'First concept sketch based on the goal.' : 'Lighter frame, removable soft wrap, tool-free pen swap.',
              changes: lastFb ? `Responding to feedback: "${lastFb.body.slice(0, 90)}"` : 'First response to the goal.',
            }],
          };
        }),
        setStage: (projectId, stage) => mapProject(projectId, (p) => ({ ...p, stage })),
        requestReview: (projectId) => mapProject(projectId, (p) => ({
          ...p, stage: 'review', review: 'professional-review', reviewNote: 'Sent for professional review (simulated). Making guides stay unpublished until it comes back.',
        })),
        simulateReview: (projectId) => mapProject(projectId, (p) => ({
          ...p, review: 'reviewed', reviewNote: 'Demo reviewer: OK for community sharing with the stated limitations. Soft wrap must stay removable. (Simulated review.)',
        })),
        documentToToolkit: (projectId) => {
          const p = get().projects.find((x) => x.id === projectId)!;
          if (p.resourceId) {
            const r = get().resources.find((x) => x.id === p.resourceId);
            if (r && !r.draft) get().startNewDraft(r.id);
            mapProject(projectId, (x) => ({ ...x, stage: 'share' }));
            return p.resourceId;
          }
          const base = clone(seed.resources[0].public!);
          const res: Resource = {
            id: uid('r'), title: p.title, type: 'solution', activity: 'drawing', authors: p.members.map((m) => m.memberId),
            projectId, origin: `${p.title} project`, licence: 'CC BY-SA 4.0 (demo)', public: null,
            draft: { ...base, version: 'v0.1', summary: p.goal, goal: p.goal, files: [], materials: [], steps: [], risks: [], review: 'concept', reviewNote: 'Draft. Not reviewed.', changeSummary: 'First draft from project workspace.' },
            draftState: 'editing', publishConsent: false, history: [], feedback: [], related: [],
          };
          set((s) => ({ resources: [res, ...s.resources] }));
          mapProject(projectId, (x) => ({ ...x, resourceId: res.id, stage: 'share' }));
          return res.id;
        },

        updateDraft: (resId, patch) => mapDraft(resId, (d) => ({ ...d, ...patch })),
        addMaterial: (resId, m) => mapDraft(resId, (d) => ({ ...d, materials: [...d.materials, { ...m, id: uid('mt') }] })),
        removeMaterial: (resId, id) => mapDraft(resId, (d) => ({ ...d, materials: d.materials.filter((m) => m.id !== id) })),
        addStep: (resId, st) => mapDraft(resId, (d) => ({ ...d, steps: [...d.steps, { ...st, id: uid('st') }] })),
        updateStep: (resId, id, st) => mapDraft(resId, (d) => ({ ...d, steps: d.steps.map((x) => x.id === id ? { ...x, ...st } : x) })),
        removeStep: (resId, id) => mapDraft(resId, (d) => ({ ...d, steps: d.steps.filter((x) => x.id !== id) })),
        addFile: (resId, f) => mapDraft(resId, (d) => ({ ...d, files: [...d.files, { ...f, id: uid('df') }] })),
        removeFile: (resId, id) => mapDraft(resId, (d) => ({ ...d, files: d.files.filter((x) => x.id !== id) })),
        addRisk: (resId, text) => mapDraft(resId, (d) => ({ ...d, risks: [...d.risks, { id: uid('rk'), text, status: 'open' }] })),
        setRiskStatus: (resId, id, status) => mapDraft(resId, (d) => ({ ...d, risks: d.risks.map((r) => r.id === id ? { ...r, status } : r) })),
        submitResourceFeedback: (resId, authorName, body, kind) => mapRes(resId, (r) => ({
          ...r, feedback: [{ id: uid('rf'), authorName, body, kind, status: 'new', createdAt: today() }, ...r.feedback],
        })),
        setFeedbackStatus: (resId, fbId, status) => mapRes(resId, (r) => ({
          ...r, feedback: r.feedback.map((f) => f.id === fbId ? { ...f, status } : f),
        })),
        setPublishConsent: (resId, v) => mapRes(resId, (r) => ({ ...r, publishConsent: v })),
        submitDraft: (resId) => mapRes(resId, (r) => r.draft ? ({
          ...r, draftState: 'submitted',
          draft: { ...r.draft, review: 'professional-review', reviewNote: 'Submitted for review (simulated). The public record is unchanged until this version is approved and published.' },
        }) : r),
        simulateApproval: (resId) => mapRes(resId, (r) => r.draft ? ({
          ...r, draftState: 'approved',
          draft: { ...r.draft, review: 'reviewed', reviewNote: 'Demo reviewer: approved for community sharing with the listed limitations. Skin-contact parts must stay removable. (Simulated review, not a real clinical assessment.)' },
        }) : r),
        publishDraft: (resId) => mapRes(resId, (r) => {
          if (!r.draft || r.draftState !== 'approved' || !r.publishConsent) return r;
          return {
            ...r, public: clone(r.draft), draft: undefined, draftState: undefined, publishConsent: false,
            history: [{ version: r.draft.version, date: today(), summary: r.draft.changeSummary, reason: 'Approved in review. Authors confirmed publication consent.' }, ...r.history],
            feedback: r.feedback.map((f) => f.status === 'revision-requested' ? { ...f, status: 'recorded' } : f),
          };
        }),
        startNewDraft: (resId) => mapRes(resId, (r) => r.draft || !r.public ? r : ({
          ...r, draft: { ...clone(r.public), version: bumpVersion(r.public.version), changeSummary: '', review: 'concept', reviewNote: 'Working draft. Not reviewed.' }, draftState: 'editing',
        })),
        toggleSaveResource: (resId) => set((s) => ({
          savedResourceIds: s.savedResourceIds.includes(resId) ? s.savedResourceIds.filter((x) => x !== resId) : [...s.savedResourceIds, resId],
        })),
      };
    },
    {
      // v3: saved toolkit records are stored; suitability text of the seeded records r-3, r-4, r-5 changed.
      name: 'eb-community-demo-v3',
      partialize: (s) => ({
        posts: s.posts, needs: s.needs, ideas: s.ideas, projects: s.projects, resources: s.resources, settings: s.settings,
        savedResourceIds: s.savedResourceIds,
      }),
    },
  ),
);

export const memberById = (id: string) => seed.members.find((m) => m.id === id);
