/**
 * All humour copy lives here so Rohan can easily edit it in his own voice.
 * Marked [EDIT] in TODO.md.
 */
export const jokes = {
  notFound: {
    code: '404',
    title: 'This page was descoped.',
    subtitle: 'Back to the roadmap.',
  },
  loadingText: 'Prioritising the backlog...',
  footerLine: 'Shipped from Noida. Powered by coffee, roadmaps and scope creep.',
  konamiLabel: 'Scope creep',
  skillTooltips: {
    Jira: 'Where good ideas go to get a ticket number.',
    Trello: 'Kanban, but make it colourful.',
    Salesforce: 'Pipeline truth serum.',
    'Zoho CRM': 'Keeping 150+ accounts tidy.',
    TeleCRM: 'Fast follow-ups, zero dropped leads.',
  } as Record<string, string>,
  releaseNotes: {
    version: 'v6.0-rohan',
    title: 'Release Notes: Working with Rohan',
    items: [
      'Feature: Translates "urgent!" into a scoped ticket in under 15 minutes.',
      'Known issue: Replies to emails faster than expected.',
      'Improvement: 30% faster onboarding, 0% extra jargon.',
      'Deprecated: Meetings that could have been a 3-bullet Slack message.',
    ],
  },
  wontDoThisQuarter: [
    'Build a feature just because one stakeholder said "it is a quick 5-minute change."',
    'Ship without UAT sign-off on a Friday evening.',
    'Say "let us circle back" without an actual date.',
  ],
};
