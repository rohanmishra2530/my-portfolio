export type ArtefactVisual =
  | {
      type: 'journey';
      stages: { stage: string; need: string; move: string }[];
    }
  | {
      type: 'wireframe';
      screens: { name: string; blocks: string[] }[];
    }
  | {
      type: 'matrix2x2';
      xLabel: string;
      yLabel: string;
      quadrants: { title: string; items: string[] }[];
    }
  | {
      type: 'checklist';
      items: { label: string; checked?: boolean }[];
    }
  | {
      type: 'hub';
      center: string;
      spokes: { title: string; detail: string }[];
    }
  | {
      type: 'flow';
      steps: string[];
      branches?: { label: string; target: string }[];
    }
  | {
      type: 'timeline';
      phases: { phase: string; detail: string }[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
      highlightRowIndex?: number;
    }
  | {
      type: 'ia';
      levels: { label: string; items: string[] }[];
    }
  | {
      type: 'rhythm';
      cadence: { day: string; focus: string; owners: string }[];
    };

export interface ArtefactItem {
  id: string;
  title: string;
  whatThisShows: string;
  visual: ArtefactVisual;
}

export const artefactsBySlug: Record<string, ArtefactItem[]> = {
  'career-will': [
    {
      id: 'cw-journey',
      title: 'Aspirant Journey Map',
      whatThisShows: 'Six stages of an exam aspirant journey paired with product moves.',
      visual: {
        type: 'journey',
        stages: [
          { stage: 'Discover', need: 'Trustworthy exam prep', move: 'Clear course & faculty preview' },
          { stage: 'Free trial', need: 'Try before paying', move: 'Low-friction demo classes' },
          { stage: 'Daily study', need: 'Consistent routine', move: 'Resume where I stopped' },
          { stage: 'Mock test', need: 'Real exam feel', move: 'Distraction-free test mode' },
          { stage: 'Score analysis', need: 'Know weak areas', move: 'Section-wise accuracy view' },
          { stage: 'Revision', need: 'Quick recall', move: 'Saved notes & bookmarked Qs' },
        ],
      },
    },
    {
      id: 'cw-wireframe',
      title: 'Before / After UI Flow',
      whatThisShows: 'Streamlined path from Home to Lecture to Mock Test.',
      visual: {
        type: 'wireframe',
        screens: [
          { name: 'Home', blocks: ['Continue watching', 'Today’s live class', 'Quick mock test'] },
          { name: 'Lecture', blocks: ['Low-data video toggle', 'PDF notes', 'Doubt tab'] },
          { name: 'Test', blocks: ['Timer & palette', 'Distraction-free mode', 'Instant submit'] },
        ],
      },
    },
    {
      id: 'cw-matrix',
      title: 'Impact vs Effort (2x2)',
      whatThisShows: 'How core stability and aspirant-first features were prioritised.',
      visual: {
        type: 'matrix2x2',
        xLabel: 'Effort',
        yLabel: 'Impact',
        quadrants: [
          { title: 'High Impact / Low Effort', items: ['Faster loading', 'Resume where I stopped'] },
          { title: 'High Impact / High Effort', items: ['Deeper test analysis', 'Distraction-free exam mode'] },
          { title: 'Low Impact / Low Effort', items: ['Daily study plan'] },
          { title: 'Defer', items: ['Non-core social widgets'] },
        ],
      },
    },
    {
      id: 'cw-uat',
      title: 'Release & UAT Sign-off Checklist',
      whatThisShows: 'Pre-release verification gates before Play Store rollout.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Core video playback on 3G/4G', checked: true },
          { label: 'Mock test timer & auto-submit', checked: true },
          { label: 'Payment & course unlock flow', checked: true },
          { label: 'Zero P0/P1 crashes in staging', checked: true },
        ],
      },
    },
  ],
  'sourav-joshi-vlogs': [
    {
      id: 'sj-hub',
      title: 'Engagement Feature Map',
      whatThisShows: 'Engagement at the centre with Rewards, Store, and Giveaways.',
      visual: {
        type: 'hub',
        center: 'Engagement',
        spokes: [
          { title: 'Rewards', detail: 'Points for daily app visits & watch streaks' },
          { title: 'Store', detail: 'Creator merchandise & exclusive drops' },
          { title: 'Giveaways', detail: 'Periodic fan contests & announcements' },
        ],
      },
    },
    {
      id: 'sj-loop',
      title: 'Engagement Loop',
      whatThisShows: 'Closed-loop habit cycle driving repeat app visits.',
      visual: {
        type: 'flow',
        steps: ['Watch', 'Earn rewards', 'Redeem in store', 'Enter giveaways', 'Return'],
      },
    },
    {
      id: 'sj-timeline',
      title: 'Release Timeline by Phase',
      whatThisShows: 'Phased delivery from creator discovery to post-launch iteration.',
      visual: {
        type: 'timeline',
        phases: [
          { phase: 'Discovery', detail: 'Aligned goals with Sourav’s team' },
          { phase: 'Build', detail: 'Implemented rewards, store & giveaway modules' },
          { phase: 'UAT', detail: 'Tested end-to-end flows with QA & devs' },
          { phase: 'Launch', detail: 'Play Store rollout to 1M+ audience' },
          { phase: 'Feedback iteration', detail: 'Collected fan feedback & refined' },
        ],
      },
    },
  ],
  'indias-got-latent': [
    {
      id: 'igl-insight',
      title: 'Audience Insight Card',
      whatThisShows: 'Connecting show viewers to community & exclusive app value.',
      visual: {
        type: 'hub',
        center: 'Show Audience',
        spokes: [
          { title: 'Who watches', detail: 'Passionate comedy & creator-show fans' },
          { title: 'What they want', detail: 'Exclusive clips & a shot to join the show' },
          { title: 'What we built', detail: 'YouTube-linked exclusives & Join Latent form' },
        ],
      },
    },
    {
      id: 'igl-flow',
      title: 'Subscription-to-Exclusive Flow',
      whatThisShows: 'Turning YouTube subscribers into active app users.',
      visual: {
        type: 'flow',
        steps: ['Subscribe on YouTube', 'Link account in app', 'Unlock exclusive content'],
      },
    },
    {
      id: 'igl-form',
      title: 'Join Latent Contestant Form',
      whatThisShows: 'Wireframe of the in-app contestant application.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Join Latent Form',
            blocks: ['Name & city', 'Talent category', 'Audition clip link', 'Submit application'],
          },
        ],
      },
    },
  ],
  'rojgar-with-ankit': [
    {
      id: 'rwa-matrix',
      title: 'Competitor Feature Matrix (20+ Apps)',
      whatThisShows: 'Anonymised benchmark highlighting revenue and sign-up drivers.',
      visual: {
        type: 'table',
        headers: ['App', 'Test Series', 'E-books', 'Notes', 'Marks Analysis', 'Topper Compare'],
        rows: [
          ['App 1', 'Yes', 'Yes', 'Yes', 'Basic', 'No'],
          ['App 2', 'Yes', 'No', 'Yes', 'Yes', 'No'],
          ['App 3', 'Yes', 'Yes', 'No', 'No', 'No'],
          ['App 4', 'Yes', 'No', 'Yes', 'Basic', 'No'],
          ['App 5', 'No', 'Yes', 'Yes', 'No', 'No'],
          ['App 6 (+14 more)', 'Yes', 'Yes', 'Yes', 'Yes', 'Rare'],
        ],
        highlightRowIndex: 5,
      },
    },
    {
      id: 'rwa-roadmap',
      title: 'Phased Product Roadmap',
      whatThisShows: 'From lean COVID-era launch to full test-analysis suite.',
      visual: {
        type: 'flow',
        steps: ['v1: Lean launch', 'Test series', 'E-books & notes', 'Advanced topper analysis'],
      },
    },
    {
      id: 'rwa-test',
      title: 'Test-Analysis Wireframe',
      whatThisShows: 'Post-test screen helping aspirants benchmark against toppers.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Test Result',
            blocks: ['Overall score & accuracy', 'Section-wise breakdown', 'Compare with topper'],
          },
        ],
      },
    },
  ],
  'bada-business-community': [
    {
      id: 'bbc-ia',
      title: 'Information Architecture',
      whatThisShows: 'Structured hierarchy from business categories to courses.',
      visual: {
        type: 'ia',
        levels: [
          { label: 'Business Categories', items: ['Sales', 'Marketing', 'Operations', 'Finance'] },
          { label: 'Course Categories', items: ['Foundation', 'Growth', 'Leadership'] },
          { label: 'Courses', items: ['Role-specific modules & playbooks'] },
        ],
      },
    },
    {
      id: 'bbc-roles',
      title: 'Roles & Access Table',
      whatThisShows: 'Separate database & role-based access for Owners vs Employees.',
      visual: {
        type: 'table',
        headers: ['Permission', 'Owner', 'Employee'],
        rows: [
          ['View courses', 'Yes', 'Yes'],
          ['View own data', 'Yes', 'Yes'],
          ['View team data', 'Yes', 'No'],
          ['Manage employees', 'Yes', 'No'],
        ],
      },
    },
    {
      id: 'bbc-req',
      title: 'Requirements Checklist',
      whatThisShows: 'Key gaps validated directly with the client team.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Business & course category taxonomy', checked: true },
          { label: 'Separate employee database isolation', checked: true },
          { label: 'Role-based access control (RBAC)', checked: true },
          { label: 'Stakeholder UAT sign-off', checked: true },
        ],
      },
    },
  ],
  vidyagram: [
    {
      id: 'vg-gap',
      title: 'Competitor Gap Table',
      whatThisShows: 'Differentiating features that were rare among analysed edtech apps.',
      visual: {
        type: 'table',
        headers: ['Capability', 'Typical EdTech Apps', 'Vidyagram'],
        rows: [
          ['Custom Course Builder', 'Rare among apps analysed', 'Yes (chapter-level)'],
          ['Free Mock Tests', 'Limited / gated', 'Yes (open funnel)'],
          ['Multi-teacher mix', 'Fixed batch only', 'Yes (Teacher A + B)'],
        ],
      },
    },
    {
      id: 'vg-flow',
      title: 'Course-Builder Flow',
      whatThisShows: 'How learners assemble a personalised course across teachers.',
      visual: {
        type: 'flow',
        steps: [
          'Pick subject',
          'Pick chapter from Teacher A',
          'Pick chapter from Teacher B',
          'Get custom course',
        ],
      },
    },
    {
      id: 'vg-mock',
      title: 'Free Mock-Test Wireframe',
      whatThisShows: 'Entry-point mock test screen driving learner sign-ups.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Free Mock Test',
            blocks: ['Select exam', 'Start free test', 'Instant score & course recommendation'],
          },
        ],
      },
    },
  ],
  jobroute: [
    {
      id: 'jr-hub',
      title: 'Core Feature Map',
      whatThisShows: 'Five pillars of the career platform for Indian students & freshers.',
      visual: {
        type: 'hub',
        center: 'JobRoute',
        spokes: [
          { title: 'Career Quiz', detail: 'Structured path discovery' },
          { title: 'ATS Resume Analyzer', detail: 'Instant resume feedback' },
          { title: 'AI Chatbot', detail: '24/7 career Q&A' },
          { title: 'Job Listings & HR Mentors', detail: 'Roles + 1:1 mentor sessions' },
        ],
      },
    },
    {
      id: 'jr-onboarding',
      title: 'Status-Based Onboarding Flow',
      whatThisShows: 'Four user branches leading to a personalised home screen.',
      visual: {
        type: 'flow',
        steps: ['OTP / Google Sign-in', 'Select current status', 'Personalised Home'],
        branches: [
          { label: 'School student', target: 'Stream & career quiz' },
          { label: 'College student', target: 'Internships & skills' },
          { label: 'Fresher', target: 'ATS check & entry roles' },
          { label: 'Working professional', target: 'Switch & mentor sessions' },
        ],
      },
    },
    {
      id: 'jr-roadmap',
      title: 'Upcoming Roadmap',
      whatThisShows: 'Next capabilities planned after MVP stabilisation.',
      visual: {
        type: 'flow',
        steps: ['Mock interviews', 'Resume builder', 'Skill-gap roadmap'],
      },
    },
  ],
  streamos: [
    {
      id: 'so-golive',
      title: 'Go-Live Flow Wireframe',
      whatThisShows: 'Simplified 4-step live streaming workflow.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Go-Live Flow',
            blocks: ['1. Set up stream', '2. Go live', '3. Viewers join', '4. End & review'],
          },
        ],
      },
    },
    {
      id: 'so-test',
      title: 'End-to-End Test Checklist',
      whatThisShows: 'Reliability checks before every StreamOS release.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Stream setup & RTMP/web ingest', checked: true },
          { label: 'One-click go-live transition', checked: true },
          { label: 'Viewer join & playback', checked: true },
          { label: 'Low-bandwidth adaptive fallback', checked: true },
          { label: 'Chat & live interaction', checked: true },
          { label: 'Clean end-of-stream & recording', checked: true },
        ],
      },
    },
    {
      id: 'so-feedback',
      title: 'Feedback-to-Roadmap Flow',
      whatThisShows: 'How client and senior feedback turns into shipped releases.',
      visual: {
        type: 'flow',
        steps: ['Client & senior feedback', 'Triage', 'Prioritise', 'Build', 'Test', 'Release'],
      },
    },
  ],
  teachx: [
    {
      id: 'tx-setup',
      title: 'Teacher Set-up Flow Wireframe',
      whatThisShows: 'Clean 4-step onboarding for educators.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Teacher Setup',
            blocks: ['1. Create class', '2. Add content', '3. Invite learners', '4. Run session'],
          },
        ],
      },
    },
    {
      id: 'tx-test',
      title: 'Teaching Flow E2E Checklist',
      whatThisShows: 'End-to-end verification across educator and learner paths.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Class creation & schedule', checked: true },
          { label: 'Content upload & access', checked: true },
          { label: 'Learner invite & join', checked: true },
          { label: 'Live session stability', checked: true },
        ],
      },
    },
    {
      id: 'tx-rhythm',
      title: 'Coordination Cadence',
      whatThisShows: 'Weekly rhythm across founder, developers, and sales.',
      visual: {
        type: 'rhythm',
        cadence: [
          { day: 'Monday', focus: 'Triage client & sales feedback', owners: 'PM + Sales' },
          { day: 'Wednesday', focus: 'Sprint & E2E testing sync', owners: 'PM + Devs' },
          { day: 'Friday', focus: 'Founder review & release sign-off', owners: 'Founder + PM' },
        ],
      },
    },
  ],
  'webinar-gg': [
    {
      id: 'wg-join',
      title: 'Attendee One-Click Join Flow',
      whatThisShows: 'Zero-install browser flow for 100K+ web attendees.',
      visual: {
        type: 'flow',
        steps: ['Click invite link', 'One-click join', 'Watch in browser', 'Interact live'],
      },
    },
    {
      id: 'wg-checklist',
      title: 'Host Pre-Event Checklist',
      whatThisShows: 'Standardised checks so every webinar starts clean.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Audio & camera check', checked: true },
          { label: 'Screen-share permissions', checked: true },
          { label: 'Attendee join link verified', checked: true },
          { label: 'Backup network ready', checked: true },
        ],
      },
    },
    {
      id: 'wg-matrix',
      title: 'Cross-Browser & Device Matrix',
      whatThisShows: 'Compatibility coverage across browsers and devices.',
      visual: {
        type: 'table',
        headers: ['Browser', 'Desktop', 'Android', 'iOS'],
        rows: [
          ['Chrome', 'Pass', 'Pass', 'Pass'],
          ['Safari', 'Pass', '—', 'Pass'],
          ['Edge', 'Pass', 'Pass', '—'],
          ['Firefox', 'Pass', 'Pass', '—'],
        ],
      },
    },
  ],
};
