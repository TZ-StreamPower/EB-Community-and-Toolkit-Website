// PROTOTYPE MOCK DATA. Every person, organisation, contact and review in this
// file is fictional and exists only for the demo. Nothing here is a real
// service, partner or medical advice.

import type {
  HubEntry, Idea, Member, Need, Opportunity, Post, Project, Resource, ShowcaseItem,
} from './types';

export const CURRENT_USER_ID = 'm-maya';

export const members: Member[] = [
  { id: 'm-maya', name: 'Maya', role: 'patient', location: 'Manchester, UK', bio: 'Draws every evening. Living with EB, likes ink, ferns and loud music.', interests: ['Drawing', 'Botanical art', 'Music'], avatarHue: 150 },
  { id: 'm-alex', name: 'Alex (Maker)', role: 'maker', location: 'Leeds, UK', bio: 'Product designer and 3D-printing volunteer. Learning from the people I make with.', interests: ['3D printing', 'Soft materials', 'Repair'], avatarHue: 205 },
  { id: 'm-lin', name: 'Lin\'s mum', role: 'carer', location: 'Shanghai, CN', bio: 'Parent and carer of a six-year-old. Collects tips for faster mornings.', interests: ['Care routines', 'Sewing'], avatarHue: 20 },
  { id: 'm-jo', name: 'Jo', role: 'patient', location: 'Dublin, IE', bio: 'University student. Writes about access at school and work.', interests: ['Writing', 'Advocacy', 'Gaming'], avatarHue: 280 },
  { id: 'm-sam', name: 'Sam', role: 'carer', location: 'Bristol, UK', bio: 'Partner and carer. Good at organising supplies and finding bargains.', interests: ['Organising', 'Cooking'], avatarHue: 40 },
  { id: 'm-noor', name: 'Noor (Maker)', role: 'maker', location: 'Toronto, CA', bio: 'Textile maker exploring seam-free fabric solutions.', interests: ['Textiles', 'Sewing'], avatarHue: 330 },
  { id: 'm-rev', name: 'OT adviser', role: 'organisation', location: 'Remote', bio: 'Fictional occupational therapy adviser used to demonstrate the review step. Not a real professional.', interests: ['Occupational therapy'], avatarHue: 100 },
  { id: 'm-tomas', name: 'Tomás', role: 'patient', location: 'Valencia, ES', bio: 'Plays piano and records short pieces.', interests: ['Piano', 'Photography'], avatarHue: 0 },
];

export const posts: Post[] = [
  {
    id: 'p-1', type: 'need', category: 'art', title: 'Looking for a way to hold my drawing tools',
    body: 'I want to keep drawing and choose how I use my tools. Thin pens get uncomfortable after about ten minutes. I have opened this need for collaboration.',
    authorId: 'm-maya', displayName: 'Maya', visibility: 'public', makerConsent: true,
    consentScope: ['Post text', 'Activity and goal'], createdAt: '2026-12-02', tags: ['drawing', 'grip'],
    comments: [
      { id: 'c-1', authorId: 'm-jo', body: 'I wrap mine in soft foam tube from the craft shop. Not perfect but it helps.', createdAt: '2026-11-02' },
      { id: 'c-2', authorId: 'm-tomas', body: 'Same with piano practice. Shorter sessions and breaks helped me.', createdAt: '2026-11-03' },
    ],
    saves: 14, needId: 'n-1',
  },
  {
    id: 'p-2', type: 'experience', category: 'care', title: 'Our morning dressing change now takes 40 minutes less',
    body: 'We prepare everything the night before on one tray, pre-cut and labelled. Sharing our layout in case it helps someone. This is what works for us, not medical advice.',
    authorId: 'm-lin', displayName: 'Lin\'s mum', visibility: 'public', makerConsent: false, createdAt: '2026-11-18', tags: ['routine', 'supplies'],
    comments: [{ id: 'c-3', authorId: 'm-sam', body: 'We do something similar with a drawer unit. Would love to see the tray.', createdAt: '2026-11-18' }],
    saves: 31,
  },
  {
    id: 'p-3', type: 'ask', category: 'school-work', title: 'What helps you settle into a new class?',
    body: 'Sharing experiences and ideas for making learning feel more comfortable. Starting a new course in January.',
    authorId: 'm-sam', displayName: 'Sam', visibility: 'members', makerConsent: false, createdAt: '2026-12-08', tags: ['school', 'confidence'],
    comments: [], saves: 6,
  },
  {
    id: 'p-4', type: 'experience', category: 'art', title: 'Sharing my latest artwork',
    body: 'I have been experimenting with new colours this week. What have you been creating?',
    authorId: 'm-maya', displayName: 'Maya', visibility: 'public', makerConsent: false, createdAt: '2026-12-09', tags: ['art'], attachments: ['artwork-1', 'artwork-2'],
    comments: [{ id: 'c-4', authorId: 'm-tomas', body: 'Beautiful linework!', createdAt: '2026-12-01' }], saves: 22,
  },
  {
    id: 'p-5', type: 'ask', category: 'carers', title: 'Carers: how do you get a break?',
    body: 'Looking for honest answers from other carers. What does a real break look like for you?',
    authorId: 'm-sam', displayName: 'Sam', visibility: 'members', makerConsent: false, createdAt: '2026-12-04', tags: ['carers', 'wellbeing'],
    comments: [], saves: 9,
  },
  {
    id: 'p-6', type: 'need', category: 'daily', title: 'How do you organise your daily care supplies?',
    body: 'I would love to hear the small things that make your routine feel easier. I want one place where I can see what is running low.',
    authorId: 'm-sam', displayName: 'Sam', visibility: 'public', makerConsent: true, consentScope: ['Post text'], createdAt: '2026-12-08', tags: ['supplies', 'home'],
    comments: [], saves: 11, needId: 'n-2',
  },
];

export const needs: Need[] = [
  { id: 'n-1', postId: 'p-1', title: 'Drawing tools that are easier to hold', summary: 'Help explore ways to keep drawing, with goals defined by the participant.', ownerId: 'm-maya', displayName: 'Maya', activity: 'drawing', region: 'UK', skills: ['3D printing', 'Soft materials'], status: 'in-project', supporters: 18, interestedMakerIds: ['m-alex'], projectId: 'pr-1', createdAt: '2026-11-02' },
  { id: 'n-2', postId: 'p-6', title: 'Organising daily care supplies', summary: 'Looking for a simpler way to find and organise everyday materials.', ownerId: 'm-sam', displayName: 'Sam', activity: 'home', region: 'UK', skills: ['Woodwork', 'Organising'], status: 'matching', supporters: 9, interestedMakerIds: ['m-alex'], createdAt: '2026-11-10' },
  { id: 'n-3', title: 'A desk that works around me', summary: 'Small adjustments to make a school or home workspace more comfortable.', ownerId: 'm-jo', displayName: 'Jo', activity: 'school', region: 'IE', skills: ['Product design', 'Woodwork'], status: 'open', supporters: 12, interestedMakerIds: [], createdAt: '2026-11-21' },
  { id: 'n-4', title: 'Softer seams for a child\'s school uniform', summary: 'Clothing touches skin directly, so this needs professional input before any making.', ownerId: 'm-lin', displayName: 'Lin\'s mum', activity: 'dressing', region: 'CN', skills: ['Textiles'], status: 'paused', highRisk: true, supporters: 15, interestedMakerIds: ['m-noor'], createdAt: '2026-11-28' },
];

export const ideas: Idea[] = [
  { id: 'i-1', title: 'Clip-on page turner for sketchbooks', summary: 'Early sketch. Looking for artists with EB to tell me if this is useful at all.', authorId: 'm-alex', activity: 'drawing', region: 'UK', skills: ['3D printing'], stage: 'sketch', lookingFor: 'Co-designers who draw', feedbackCount: 4, createdAt: '2026-11-30' },
  { id: 'i-2', title: 'Low-pressure game controller grips', summary: 'Tested a soft shell on my own controller. Want feedback before going further.', authorId: 'm-jo', activity: 'play', region: 'IE', skills: ['Gaming', 'Silicone casting'], stage: 'prototype', lookingFor: 'A maker with casting experience', feedbackCount: 7, createdAt: '2026-11-15' },
  { id: 'i-3', title: 'Modular desk tray system', summary: 'Open template for trays that fit any desk. Works with the supplies organiser.', authorId: 'm-sam', activity: 'home', region: 'UK', skills: ['Laser cutting'], stage: 'testing', lookingFor: 'Testers in other countries', feedbackCount: 11, createdAt: '2026-10-20' },
];

export const projects: Project[] = [
  {
    id: 'pr-1', title: 'Accessible drawing tools', needId: 'n-1',
    goal: 'I want to continue drawing with less difficulty and choose how I use my tools.',
    goalOwnerId: 'm-maya',
    members: [
      { memberId: 'm-maya', responsibility: 'Patient · Defines goals and decisions', decisionMaker: true },
      { memberId: 'm-alex', responsibility: 'Maker · Develops concepts together' },
      { memberId: 'm-rev', responsibility: 'Proposed specialist · Review pending' },
    ],
    stage: 'design',
    concepts: [
      { id: 'cv-1', label: 'Concept A · v1', summary: 'A rigid printed sleeve that fits standard pens.', changes: 'First sketch from Maya\'s post.', authorId: 'm-alex', createdAt: '2026-11-08', sketch: 'holder-a' },
      { id: 'cv-2', label: 'Concept A · v2', summary: 'Adjustable holder: a sleeve with a soft outer wrap and a wider grip.', changes: 'Maya said v1 pressed on her knuckle. Added a soft wrap and made the diameter adjustable.', authorId: 'm-alex', createdAt: '2026-11-20', sketch: 'holder-b' },
    ],
    feedback: [
      { id: 'f-1', authorId: 'm-maya', body: 'v1 pressed on my knuckle after five minutes. I want to swap pens without tools.', decision: 'revise', createdAt: '2026-11-12' },
      { id: 'f-2', authorId: 'm-maya', body: 'v2 is much better. The wrap feels nice. Can it be lighter?', createdAt: '2026-11-24' },
      { id: 'f-3', authorId: 'm-alex', body: 'What would make this easier for you to use? We can explore the angle and how the tool is supported.', createdAt: '2026-12-09' },
      { id: 'f-4', authorId: 'm-maya', body: 'I would like to choose the position myself. Could we compare two different ways to hold the tool?', createdAt: '2026-12-09' },
    ],
    review: 'review-pending',
    reviewNote: 'The soft wrap touches skin. Material choice needs review before the design is shared as a making guide.',
    resourceId: 'r-1', createdAt: '2026-11-05',
  },
];

const holderPublic = {
  version: 'v0.1',
  summary: 'An adjustable holder that makes standard pens wider and softer to hold, so you can keep choosing your own drawing tools.',
  goal: 'Continue drawing and choose how I use my tools.',
  suitableFor: ['People who want a wider, softer grip on pens and brushes', 'Pens 7–12 mm in diameter', 'Short to medium drawing sessions'],
  notSuitableFor: ['Use over broken or healing skin', 'Anyone advised to avoid foam or silicone contact', 'Heavy pressure tools like carving knives'],
  preferences: 'Tool-free pen swapping. Light weight. Grip angle chosen by the user.',
  consentScope: 'Maya agreed to share the goal and test notes. Photos of hands are not shared.',
  files: [
    { id: 'df-1', name: 'holder-sleeve.stl', kind: 'STL' as const, version: 'v0.1', source: 'Alex, from Concept v2' },
    { id: 'df-2', name: 'holder-sleeve.step', kind: 'CAD' as const, version: 'v0.1', source: 'Alex' },
    { id: 'df-3', name: 'sizing-guide.pdf', kind: 'PDF' as const, version: 'v0.1', source: 'Project team' },
  ],
  materials: [
    { id: 'mt-1', name: 'PLA filament (sleeve)', qty: '15 g', unitCost: 0.3, supplier: 'Any local print shop', localNote: 'Most libraries and makerspaces print this.' },
    { id: 'mt-2', name: 'Soft wrap (material under review)', qty: '1 strip', unitCost: 1.2, supplier: 'Craft supplier', localNote: 'Do not use until review is complete.' },
    { id: 'mt-3', name: 'Elastic band', qty: '2', unitCost: 0.1, supplier: 'Any' },
  ],
  steps: [
    { id: 'st-1', title: 'Measure your pen', body: 'Use the sizing guide to find the sleeve size that fits your pen.', imageAlt: 'A pen lying on the printed sizing guide' },
    { id: 'st-2', title: 'Print the sleeve', body: 'Print with 20% infill. A local maker can print it for you.', imageAlt: 'The printed sleeve on a print bed' },
    { id: 'st-3', title: 'Fit the pen', body: 'Slide the pen in and secure with the elastic bands. No tools needed.', imageAlt: 'A pen held inside the sleeve' },
  ],
  risks: [
    { id: 'rk-1', text: 'Soft wrap material touches skin', status: 'needs-professional' as const },
    { id: 'rk-2', text: 'Rough print edges could rub', status: 'mitigated' as const },
  ],
  review: 'review-pending' as const,
  reviewNote: 'Community-tested concept. Skin-contact materials have not been professionally reviewed.',
  changeSummary: 'First public record from the Accessible drawing tools project.',
};

export const resources: Resource[] = [
  {
    id: 'r-1', title: 'Adjustable drawing-tool holder', type: 'solution', activity: 'drawing',
    authors: ['m-maya', 'm-alex'], projectId: 'pr-1', origin: 'Accessible drawing tools project',
    licence: 'CC BY-SA 4.0 (demo)',
    public: holderPublic,
    draft: {
      ...holderPublic,
      version: 'v0.2',
      summary: 'A lighter adjustable holder with a removable soft wrap, so you can keep choosing your own drawing tools.',
      files: [
        ...holderPublic.files.map((f) => ({ ...f })),
        { id: 'df-4', name: 'holder-sleeve-light.stl', kind: 'STL', version: 'v0.2', source: 'Alex, after Maya\'s feedback' },
      ],
      changeSummary: 'Lighter sleeve (Maya asked for less weight). Wrap is now removable.',
    },
    draftState: 'editing',
    publishConsent: false,
    history: [
      { version: 'v0.1', date: '2026-11-28', summary: 'First public record', reason: 'Documented from Concept v2 after Maya approved it for sharing.' },
    ],
    feedback: [
      { id: 'rf-1', authorName: 'Tomás', body: 'Worked for my pencils. The elastic slipped on thinner ones.', kind: 'feedback', status: 'recorded', createdAt: '2026-12-02' },
    ],
    related: ['r-2', 'r-3', 'r-4'],
  },
  // Records r-2 to r-5 used to copy the holder's goal, materials, steps and notes. Each has its own content now.
  {
    id: 'r-2', title: 'Care supplies organiser', type: 'guide', activity: 'home', authors: ['m-sam'], origin: 'Community post by Sam', licence: 'CC BY 4.0 (demo)',
    public: {
      version: 'v1.0',
      summary: 'Make space for your own routine. A labelled tray and shelf layout for seeing what is running low at a glance.',
      goal: 'See all supplies in one place.',
      suitableFor: ['Any home with a shelf or drawer'], notSuitableFor: ['Clinical storage guidance'],
      preferences: 'Tray sizes, labels and colours to fit your own routine.',
      consentScope: 'Sam shared the layout and the labels. No photos of people or of the home are included.',
      files: [],
      materials: [{ id: 'mt-9', name: 'Shallow trays', qty: '4', unitCost: 2.5, supplier: 'Any homeware shop' }],
      steps: [
        { id: 'st-21', title: 'Sort what you use every day', body: 'Put the supplies you reach for daily together. Keep spares somewhere else.', imageAlt: 'Everyday supplies laid out in groups on a table' },
        { id: 'st-22', title: 'Give each group a tray and a label', body: 'Use large, plain labels. A colour per tray helps when you are tired.', imageAlt: 'Four shallow trays with large labels' },
        { id: 'st-23', title: 'Check once a week', body: 'Look at each tray on the same day every week and note what is running low.', imageAlt: 'A tray with a short shopping note beside it' },
      ],
      risks: [], review: 'reviewed', reviewNote: 'No skin contact. Community reviewed.',
      changeSummary: 'Published after community review.',
    },
    history: [{ version: 'v1.0', date: '2026-10-15', summary: 'Published', reason: 'Community reviewed' }], feedback: [], related: ['r-3'],
  },
  {
    id: 'r-3', title: 'Accessible desk organisation', type: 'design-file', activity: 'school', authors: ['m-sam', 'm-alex'], origin: 'Ideas Board', licence: 'CC BY 4.0 (demo)',
    public: {
      version: 'v0.3',
      summary: 'Arrange your workspace around you. Laser-cut desk trays with rounded edges and easy-lift handles.',
      goal: 'Keep everyday tools within easy reach on a small or shared desk.',
      suitableFor: ['Desks at school, university or home', 'Keeping everyday tools within easy reach', 'Lifting with the whole hand instead of a pinch grip'],
      notSuitableFor: ['Heavy or sharp items', 'Use before the cut edges have been sanded smooth'],
      preferences: 'Tray sizes, handle positions and a left- or right-hand layout.',
      consentScope: 'Shared by the makers. Comments from testers are included without names.',
      files: [{ id: 'df-9', name: 'tray-set.svg', kind: 'CAD', version: 'v0.3', source: 'Sam' }],
      materials: [
        { id: 'mt-31', name: 'Plywood sheet, 3 mm', qty: '1 sheet', unitCost: 4.5, supplier: 'Timber or craft supplier', localNote: 'A makerspace often sells offcuts.' },
        { id: 'mt-32', name: 'Fine sandpaper', qty: '2 sheets', unitCost: 0.4, supplier: 'Any hardware shop' },
        { id: 'mt-33', name: 'Wood glue', qty: '1 small bottle', unitCost: 2, supplier: 'Any hardware shop' },
      ],
      steps: [
        { id: 'st-31', title: 'Cut the tray set', body: 'Send the file to a laser cutter, or ask a local maker to cut it for you.', imageAlt: 'Flat tray parts cut from a plywood sheet' },
        { id: 'st-32', title: 'Sand every edge', body: 'Sand until no edge feels sharp. Take your time with the handles.', imageAlt: 'A tray handle being sanded smooth' },
        { id: 'st-33', title: 'Glue and arrange', body: 'Glue the sides, let them dry, then place the trays where your hand naturally rests.', imageAlt: 'Three finished trays arranged on a desk' },
      ],
      risks: [{ id: 'rk-31', text: 'Cut edges are sharp until they are sanded', status: 'open' }],
      review: 'concept', reviewNote: 'Concept. Not yet tested by the community.',
      changeSummary: 'Concept files shared from the Ideas Board for testing.',
    },
    history: [{ version: 'v0.3', date: '2026-11-01', summary: 'Concept files', reason: 'Shared from Ideas Board for testing' }], feedback: [], related: ['r-2'],
  },
  {
    id: 'r-4', title: 'Open adaptation template', type: 'template', activity: 'home', authors: ['m-alex'], origin: 'Platform team', licence: 'CC0 (demo)',
    public: {
      version: 'v1.0',
      summary: 'Record your goals, preferences and adaptation needs. Use it on your own or with a maker.',
      goal: 'Say what you want to do and what would help, in your own words.',
      suitableFor: ['Preparing to talk with a maker, therapist or teacher', 'Writing down a goal together with a carer', 'Any activity, not only drawing'],
      notSuitableFor: ['Replacing an individual clinical assessment'],
      preferences: 'Add or remove sections. Fill it in on paper, on screen or by voice.',
      consentScope: 'A blank template. It contains no personal information.',
      files: [{ id: 'df-8', name: 'adaptation-template.pdf', kind: 'PDF', version: 'v1.0', source: 'Platform team' }],
      materials: [],
      steps: [
        { id: 'st-41', title: 'Describe the activity', body: 'Write what you want to do, and when and where you do it.', imageAlt: 'The first section of the template, filled in by hand' },
        { id: 'st-42', title: 'Say what gets in the way', body: 'Note what is uncomfortable or difficult now, and what you have already tried.', imageAlt: 'The second section of the template with short notes' },
        { id: 'st-43', title: 'Choose what to share', body: 'Tick the parts a maker may see. You can keep the rest to yourself.', imageAlt: 'The sharing section of the template with two boxes ticked' },
      ],
      risks: [], review: 'reviewed', reviewNote: 'Template. No physical product.',
      changeSummary: 'First published version of the template.',
    },
    history: [{ version: 'v1.0', date: '2026-09-01', summary: 'Published', reason: 'Template' }], feedback: [], related: ['r-1'],
  },
  {
    // The guide belongs to Toolkit 001, so it shares that record's materials, steps and risks on purpose.
    id: 'r-5', title: 'Accessible making guide', type: 'guide', activity: 'drawing', authors: ['m-alex', 'm-maya'], projectId: 'pr-1', origin: 'Toolkit 001', licence: 'CC BY-SA 4.0 (demo)',
    public: { ...holderPublic, version: 'v0.1', summary: 'Text and illustrated instructions for Toolkit 001. Choose the format that works for you.',
      goal: 'Follow the making steps for Toolkit 001 in the format that works for you.',
      suitableFor: ['Making Toolkit 001 at home or with a local maker', 'Screen readers: a plain-text version is included', 'Printing in large type'],
      notSuitableFor: ['Other designs: the steps are specific to Toolkit 001'],
      preferences: 'Plain text, large print or illustrated steps.',
      files: [{ id: 'df-7', name: 'making-guide-accessible.txt', kind: 'PDF', version: 'v0.1', source: 'Project team' }, { id: 'df-6', name: 'making-guide-illustrated.pdf', kind: 'PDF', version: 'v0.1', source: 'Project team' }], reviewNote: 'Example guide. Follows the review status of Toolkit 001.',
      changeSummary: 'Example guide written alongside Toolkit 001.' },
    history: [{ version: 'v0.1', date: '2026-11-28', summary: 'Example guide', reason: 'Written alongside Toolkit 001' }], feedback: [], related: ['r-1'], guideFor: 'r-1',
  },
];

export const hub: HubEntry[] = [
  { id: 'h-1', name: 'Community making studio (example)', type: 'maker', country: 'United Kingdom', region: 'North West', skills: ['3D printing', 'Laser cutting'], scope: '3D printing · Custom adaptations · In-person or remote collaboration.', contact: 'hello@example.org', access: ['Step-free entry', 'Quiet hours'] },
  { id: 'h-2', name: 'Alex (volunteer maker)', type: 'maker', country: 'United Kingdom', region: 'Yorkshire', skills: ['3D printing', 'Soft materials'], scope: 'Remote design help and local prints.', contact: 'Message on platform (demo)', access: ['Remote', 'Text-only contact'] },
  { id: 'h-3', name: 'EB community organisation (example)', type: 'organisation', country: 'United Kingdom', region: 'National', skills: ['Peer support', 'Signposting'], scope: 'Peer support, community activities and signposting to local services. Placeholder, not a confirmed partner.', contact: 'example.org', access: ['Phone', 'Email'] },
  { id: 'h-4', name: 'Local materials network (example)', type: 'supplier', country: 'United Kingdom', region: 'National', skills: ['Foam', 'Silicone'], scope: 'Explore material availability and small-batch making supplies in your area.', contact: 'example.com', access: ['Online ordering'] },
  { id: 'h-5', name: 'Specialist EB clinic (placeholder)', type: 'professional', country: 'United Kingdom', region: 'National', skills: ['Wound care', 'OT'], scope: 'Clinical questions belong with your own care team. Placeholder only.', contact: 'Your GP or care team', access: ['Referral'] },
  { id: 'h-6', name: 'Butterfly Children community group (placeholder)', type: 'organisation', country: 'China', region: 'Shanghai', skills: ['Peer support', 'Carers'], scope: 'Placeholder for a local carers network.', contact: 'example.cn', access: ['WeChat (demo)'] },
  { id: 'h-7', name: 'Toronto Textile Lab (demo)', type: 'maker', country: 'Canada', region: 'Ontario', skills: ['Textiles', 'Sewing'], scope: 'Seam-free garment prototyping.', contact: 'hello@example.ca', access: ['Step-free entry'] },
  { id: 'h-8', name: 'Occupational therapy service (placeholder)', type: 'professional', country: 'Ireland', region: 'Dublin', skills: ['OT', 'Assistive tech'], scope: 'Placeholder for assessment of assistive devices.', contact: 'Your care team', access: ['Referral'] },
];

export const showcase: ShowcaseItem[] = [
  { id: 's-1', title: 'Finding colour in everyday life', creatorId: 'm-maya', kind: 'artwork', description: 'Maya shares a collection of drawings and the stories behind them.', palette: ['#5f7f63', '#e9efe4'], supportOpen: true },
  { id: 's-2', title: 'Making room for creativity', creatorId: 'm-alex', kind: 'project', description: 'A collaborative project exploring accessible creative activities.', palette: ['#6f8fa6', '#e6eef2'], supportOpen: false },
  { id: 's-3', title: 'Small objects, personal stories', creatorId: 'm-lin', kind: 'handmade', description: 'A handmade collection inspired by things that bring joy.', palette: ['#c98b7f', '#f5e8e2'], supportOpen: true },
  { id: 's-4', title: 'Access at uni: a guide', creatorId: 'm-jo', kind: 'writing', description: 'What I wish I knew before my first term.', palette: ['#b49a5a', '#f4eedc'], supportOpen: false },
];

export const opportunities: Opportunity[] = [
  { id: 'o-1', title: 'Free filament for community projects', partner: 'Demo partner', kind: 'materials', description: 'Example: materials offered to projects on the Needs Board.' },
  { id: 'o-2', title: 'Ask an OT: monthly drop-in', partner: 'Demo partner', kind: 'expertise', description: 'Example: professional time for review questions.' },
  { id: 'o-3', title: 'Volunteer printing hours', partner: 'Makerspaces', kind: 'time', description: 'Example: makers pledge printing time.' },
  { id: 'o-4', title: 'Community project grants', partner: 'Concept only', kind: 'funding', description: 'Concept: small grants decided by need, feasibility and fairness, not popularity.' },
];
