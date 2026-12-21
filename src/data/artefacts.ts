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
      id: 'so-journey',
      title: 'Teacher Journey',
      whatThisShows: 'End-to-end teacher flow from subscription to monitoring usage.',
      visual: {
        type: 'flow',
        steps: [
          'Buy subscription',
          'Create live class',
          'Upload recorded class & PDF',
          'Customise player',
          'Monitor usage',
        ],
      },
    },
    {
      id: 'so-player',
      title: 'Player Customisation Wireframe',
      whatThisShows: 'Illustrative player branding, controls, and layout options.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Player Settings',
            blocks: ['Institute logo & accent', 'Playback speed & quality', 'Watermark & layout'],
          },
        ],
      },
    },
    {
      id: 'so-usage',
      title: 'Usage & Bandwidth Dashboard Mock',
      whatThisShows: 'Illustrative usage and bandwidth view (all values shown as sample).',
      visual: {
        type: 'table',
        headers: ['Metric', 'Status', 'Notes'],
        rows: [
          ['Live streaming hours', 'Sample', 'Tracked per billing cycle'],
          ['Storage used (videos & PDFs)', 'Sample', 'Includes recorded classes'],
          ['Bandwidth consumed', 'Sample', 'Updated in near real time'],
        ],
      },
    },
    {
      id: 'so-drm',
      title: 'DRM & Playback Protection Flow',
      whatThisShows: 'How content is protected while keeping playback smooth.',
      visual: {
        type: 'flow',
        steps: ['Upload / Go live', 'Encrypt stream', 'Verify session token', 'Protected playback'],
      },
    },
    {
      id: 'so-test',
      title: 'End-to-End Test Checklist',
      whatThisShows: 'Verification gates across subscription, streaming, DRM, and low bandwidth.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Subscription purchase & plan activation', checked: true },
          { label: 'Go-live & recorded class upload', checked: true },
          { label: 'PDF upload & player customisation', checked: true },
          { label: 'Usage & bandwidth view accuracy', checked: true },
          { label: 'DRM & playback on low bandwidth', checked: true },
        ],
      },
    },
  ],
  teachx: [
    {
      id: 'tx-workflow',
      title: 'Teacher Workflow Diagram',
      whatThisShows: 'One workspace from question bank to Telegram polls and checking.',
      visual: {
        type: 'flow',
        steps: [
          'Add questions to bank',
          'Build paper (choose format)',
          'Export',
          'Post quiz poll to Telegram',
          'Check descriptive answers',
        ],
      },
    },
    {
      id: 'tx-formats',
      title: 'Question Paper Formats Matrix',
      whatThisShows: 'Illustrative paper formats and configurable options.',
      visual: {
        type: 'table',
        headers: ['Format', 'Sections', 'Marking Scheme', 'Export'],
        rows: [
          ['Objective', 'Single / Multi-choice', 'Positive & negative', 'PDF / Online'],
          ['Subjective', 'Short / Long answer', 'Step-wise marks', 'PDF'],
          ['Mixed', 'Objective + Subjective', 'Combined weightage', 'PDF / Online'],
        ],
      },
    },
    {
      id: 'tx-telegram',
      title: 'Telegram Control Wireframe',
      whatThisShows: 'One dashboard managing multiple Telegram channels and quiz polls.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'Telegram Hub',
            blocks: ['Connected channels / groups', 'Select questions', 'Create quiz poll'],
          },
        ],
      },
    },
    {
      id: 'tx-checker',
      title: 'AI Descriptive Checker Flow',
      whatThisShows: 'AI suggests marks and feedback; teacher reviews, adjusts, and saves.',
      visual: {
        type: 'flow',
        steps: [
          'Teacher uploads or opens answers',
          'AI suggests marks & feedback',
          'Teacher reviews & adjusts',
          'Final marks saved',
        ],
      },
    },
    {
      id: 'tx-ai-checklist',
      title: 'AI Checker Test Checklist',
      whatThisShows: 'Edge-case testing for the AI-based descriptive test checker.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Varied answer styles', checked: true },
          { label: 'Short vs long answers', checked: true },
          { label: 'Partially correct answers', checked: true },
          { label: 'Blank answers', checked: true },
          { label: 'Teacher override works', checked: true },
        ],
      },
    },
    {
      id: 'tx-test',
      title: 'End-to-End Test Checklist',
      whatThisShows: 'Verification across paper creation, bank, checker, and Telegram.',
      visual: {
        type: 'checklist',
        items: [
          { label: 'Multi-format paper creation & export', checked: true },
          { label: 'Question bank storage & reuse', checked: true },
          { label: 'Descriptive test checker flow', checked: true },
          { label: 'Telegram quiz poll & multi-channel management', checked: true },
        ],
      },
    },
  ],
  'webinar-gg': [
    {
      id: 'wg-roles',
      title: 'Webinar Roles Diagram',
      whatThisShows: 'Host, up to 5 Co-hosts, Attendees, and the raise-hand to stage path.',
      visual: {
        type: 'hub',
        center: '1 Host',
        spokes: [
          { title: 'Up to 5 Co-hosts', detail: 'Co-manage room & stage' },
          { title: 'Attendees', detail: 'Join web-first, watch & raise hand' },
          { title: 'Stage Control', detail: 'Host brings attendee on stage' },
        ],
      },
    },
    {
      id: 'wg-stage',
      title: 'Raise-Hand to Stage Flow',
      whatThisShows: 'Controlled audience participation without open-mic chaos.',
      visual: {
        type: 'flow',
        steps: [
          'Attendee raises hand',
          'Host approves',
          'Camera & mic enabled',
          'Back to audience',
        ],
      },
    },
    {
      id: 'wg-upsell',
      title: 'Upsell Panel Wireframe',
      whatThisShows: 'Host adds PDF and redirect link; attendee sees them in the room.',
      visual: {
        type: 'wireframe',
        screens: [
          {
            name: 'In-Room Upsell',
            blocks: ['Downloadable PDF', 'Redirect link CTA', 'Live attendee view'],
          },
        ],
      },
    },
    {
      id: 'wg-compare',
      title: 'Webinar.gg vs Typical Meeting Tools',
      whatThisShows: 'Neutral comparison of webinar-first capabilities.',
      visual: {
        type: 'table',
        headers: ['Capability', 'Typical Meeting Tools', 'Webinar.gg'],
        rows: [
          ['Room model', 'Many-to-many', 'One host, many attendees'],
          ['Co-host limit', 'Varies', 'Up to 5 co-hosts'],
          ['Stage control', 'Open mic by default', 'Raise-hand to stage'],
          ['In-room upsell', 'Not built-in', 'PDF + redirect link'],
        ],
      },
    },
    {
      id: 'wg-matrix',
      title: 'Cross-Browser Matrix & Pre-Event Checklist',
      whatThisShows: 'Browser/device coverage plus host pre-event readiness.',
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
