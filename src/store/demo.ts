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
  /** Community posts, comments and needs the current user liked or supports, and Resource Hub listings they saved (ids). */
  likedPostIds: string[];
  likedCommentIds: string[];
  supportedNeedIds: string[];
  savedHubIds: string[];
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

  /** The goal owner writes or rewrites the goal of a project. */
  setGoal: (projectId: string, goal: string) => void;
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

  toggleLikePost: (postId: string) => void;
  toggleLikeComment: (commentId: string) => void;
  toggleSupportNeed: (needId: string) => void;
  toggleSaveHub: (hubId: string) => void;
}

const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8)}`;
const today = () => new Date().toISOString().slice(0, 10);
const toggleId = (list: string[], id: string) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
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
        likedPostIds: [],
        likedCommentIds: [],
        supportedNeedIds: [],
        savedHubIds: [],
        toastMsg: null,
        toastKey: 0,
        setSettings: (p) => set((s) => ({ settings: { ...s.settings, ...p } })),
        toast: (msg) => set((s) => ({ toastMsg: msg, toastKey: s.toastKey + 1 })),
        clearToast: () => set({ toastMsg: null }),
        resetDemo: () => set({ ...initialData(), savedResourceIds: [], likedPostIds: [], likedCommentIds: [], supportedNeedIds: [], savedHubIds: [] }),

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
              // A post in the "Daily living" category is a daily-living need, whatever fallback activity the form sent.
              ownerId: seed.CURRENT_USER_ID, displayName: input.displayName, activity: input.category === 'daily' ? 'daily' : input.activity, region: 'UK',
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
          // The idea is the maker's pitch, not a goal. The goal stays empty until the co-designer writes it.
          const project: Project = {
            id: uid('pr'), title: idea.title, ideaId, goal: '', goalConfirmed: false, goalOwnerId: seed.CURRENT_USER_ID,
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

        setGoal: (projectId, goal) => mapProject(projectId, (p) => ({ ...p, goal: goal.trim(), goalConfirmed: true })),
        addFeedback: (projectId, fb) => mapProject(projectId, (p) => ({
          ...p, feedback: [...p.feedback, { ...fb, id: uid('f'), createdAt: today() }],
        })),
        simulateRevision: (projectId) => mapProject(projectId, (p) => {
          // No concept before the goal owner has written the goal.
          if (p.goalConfirmed === false) return p;
          const n = p.concepts.length + 1;
          const lastFb = [...p.feedback].reverse().find((f) => f.authorId === p.goalOwnerId);
          const maker = p.members.find((m) => !m.decisionMaker && m.memberId !== 'm-rev')?.memberId ?? 'm-alex';
          const idea = get().ideas.find((i) => i.id === p.ideaId);
          // Only the seeded drawing-tools project has its own wording for the next version.
          const summary = n === 1
            ? (idea ? `${idea.title}: the maker's ${idea.stage}, reworked around the goal.` : 'First concept sketch based on the goal.')
            : p.id === 'pr-1' ? 'Lighter frame, removable soft wrap, tool-free pen swap.' : 'Revised concept that responds to the latest feedback.';
          // A review that was requested or finished was about the previous version.
          const reviewAgain = p.review === 'reviewed' || p.review === 'professional-review';
          return {
            ...p,
            // A new version goes back to Design: it needs the goal owner's feedback and approval again.
            stage: 'design',
            ...(reviewAgain ? { review: 'review-pending' as const, reviewNote: `Concept v${n} was added after the last review. It needs review again.` } : {}),
            concepts: [...p.concepts, {
              id: uid('cv'), label: `Concept v${n}`, authorId: maker, createdAt: today(),
              sketch: (['holder-a', 'holder-b', 'holder-c'] as const)[Math.min(n - 1, 2)],
              summary,
              changes: lastFb ? `Responding to feedback: "${lastFb.body.slice(0, 90)}"` : 'First response to the goal.',
            }],
          };
        }),
        setStage: (projectId, stage) => mapProject(projectId, (p) => ({ ...p, stage })),
        // There is nothing to review before the first concept.
        requestReview: (projectId) => mapProject(projectId, (p) => p.concepts.length === 0 ? p : ({
          ...p, stage: 'review', review: 'professional-review', reviewNote: 'Sent for professional review (simulated). Making guides stay unpublished until it comes back.',
        })),
        // The sentence about the soft wrap belongs to the seeded drawing-tools project only.
        simulateReview: (projectId) => mapProject(projectId, (p) => ({
          ...p, review: 'reviewed', reviewNote: `Demo reviewer: OK for community sharing with the stated limitations.${p.id === 'pr-1' ? ' Soft wrap must stay removable.' : ''} (Simulated review, not a clinical assessment.)`,
        })),
        documentToToolkit: (projectId) => {
          const p = get().projects.find((x) => x.id === projectId)!;
          if (p.resourceId) {
            const r = get().resources.find((x) => x.id === p.resourceId);
            if (r && !r.draft) get().startNewDraft(r.id);
            mapProject(projectId, (x) => ({ ...x, stage: 'share' }));
            return p.resourceId;
          }
          // The new record is written from this project, not copied from the drawing-tool holder.
          const need = get().needs.find((n) => n.id === p.needId);
          const idea = get().ideas.find((i) => i.id === p.ideaId);
          const post = get().posts.find((x) => x.id === need?.postId);
          const owner = seed.members.find((m) => m.id === p.goalOwnerId)?.name ?? 'The participant';
          const concept = p.concepts[p.concepts.length - 1];
          const shared = post?.consentScope?.length ? post.consentScope.join(', ').toLowerCase() : 'the goal and the feedback given in the project workspace';
          // Records are numbered in order (Toolkit 006, 007, ...), like the seeded ones.
          let no = get().resources.length + 1;
          while (get().resources.some((r) => r.id === `r-${no}`)) no += 1;
          const res: Resource = {
            id: `r-${no}`, title: p.title, type: 'solution', activity: need?.activity ?? idea?.activity ?? 'drawing', authors: p.members.map((m) => m.memberId),
            projectId, origin: `${p.title} project`, licence: 'CC BY-SA 4.0 (demo)', public: null,
            draft: {
              version: 'v0.1',
              // A starting sentence for the authors to improve. The simulated concept texts say nothing about the design.
              summary: `${p.title}: a concept co-designed with ${owner}.`,
              goal: p.goal,
              // Who it may suit and where its limits are is for the authors to write. The record cannot be submitted without them.
              suitableFor: [], notSuitableFor: [], preferences: '',
              consentScope: `${owner} agreed to share ${shared}. Anything else needs ${owner}'s agreement first.`,
              files: [], materials: [], steps: [], risks: [],
              review: 'concept',
              reviewNote: p.review === 'reviewed'
                ? `The concept was reviewed in the project workspace. This record has not been reviewed yet. ${p.reviewNote}`
                : 'Working draft. Not reviewed.',
              changeSummary: `First record from the project “${p.title}”${concept ? `, documented from ${concept.label}` : ''}.`,
            },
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
          // The skin-contact condition is added only for a record that lists a skin-contact risk.
          draft: { ...r.draft, review: 'reviewed', reviewNote: `Demo reviewer: approved for community sharing with the listed limitations.${r.draft.risks.some((k) => /skin/i.test(k.text)) ? ' Skin-contact parts must stay removable.' : ''} (Simulated review, not a real clinical assessment.)` },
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

        toggleLikePost: (postId) => set((s) => ({ likedPostIds: toggleId(s.likedPostIds, postId) })),
        toggleLikeComment: (commentId) => set((s) => ({ likedCommentIds: toggleId(s.likedCommentIds, commentId) })),
        // Support is a toggle: the count follows the current user's choice, so it can be taken back.
        toggleSupportNeed: (needId) => set((s) => {
          const on = !s.supportedNeedIds.includes(needId);
          return {
            supportedNeedIds: toggleId(s.supportedNeedIds, needId),
            needs: s.needs.map((n) => n.id === needId ? { ...n, supporters: n.supporters + (on ? 1 : -1) } : n),
          };
        }),
        toggleSaveHub: (hubId) => set((s) => ({ savedHubIds: toggleId(s.savedHubIds, hubId) })),
      };
    },
    {
      // v3: saved toolkit records are stored; suitability text of the seeded records r-3, r-4, r-5 changed.
      // v4: projects can have an unwritten goal (goalConfirmed); the seeded needs and records r-2 to r-5 have their own content.
      // v5: likes, supported needs and saved Resource Hub listings are stored for the "My space" page.
      name: 'eb-community-demo-v5',
      partialize: (s) => ({
        posts: s.posts, needs: s.needs, ideas: s.ideas, projects: s.projects, resources: s.resources, settings: s.settings,
        savedResourceIds: s.savedResourceIds, likedPostIds: s.likedPostIds, likedCommentIds: s.likedCommentIds,
        supportedNeedIds: s.supportedNeedIds, savedHubIds: s.savedHubIds,
      }),
    },
  ),
);

export const memberById = (id: string) => seed.members.find((m) => m.id === id);
