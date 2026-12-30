export interface Job {
  title: string;
  company: string;
  /** What the company is, for people who don't know the name. */
  about: string;
  dates: string;
  /** Shows a 'Present' label. */
  current?: boolean;
  summary: string;
  results: { title: string; detail: string }[];
}

// Public page: only results that are on the resume or LinkedIn. No product, client or project names.
export const experience: Job[] = [
  {
    title: 'Software Developer (DevOps)',
    company: 'IDEMIA Public Security',
    about: 'Multinational security technology company',
    dates: 'Jul 2025 to now',
    current: true,
    summary: 'I build the Kubernetes platforms, Helm charts and pipelines our product teams use.',
    results: [
      {
        title: 'Cut Docker build time from 30 minutes to 5',
        detail:
          'Multi-stage builds and layer caching also shrank the image from 5.6 GiB to 2.34 GiB.',
      },
      {
        title: 'Replaced 36 copied Jenkinsfiles with one shared library',
        detail:
          'It covers 18 repos and runs code and security scans by default. A second team now uses it too.',
      },
      {
        title: 'Led the move of 9 microservices to Helm',
        detail:
          'I set the chart conventions and built the tooling for safe installs, rollbacks and offline image transfer.',
      },
      {
        title: 'Built Kubernetes clusters that run without internet',
        detail:
          'Set up RKE2 from scratch on RHEL 9, Oracle Linux and Ubuntu, for development and staging.',
      },
    ],
  },
  {
    title: 'Analyst Programmer',
    company: 'Public Bank',
    about: 'One of Malaysia’s largest banks',
    dates: 'Mar 2024 to Jul 2025',
    summary: 'I worked on .NET banking applications and how they were deployed.',
    results: [
      {
        title: 'Cut deployments from hours to minutes',
        detail: 'Built Azure DevOps pipelines for more than 5 applications.',
      },
      {
        title: 'Reduced technical debt by 70%',
        detail: 'Redesigned the SMS notification service in .NET Core, measured with SonarQube.',
      },
    ],
  },
  {
    title: 'Front-end Developer Intern',
    company: 'Maxis',
    about: 'Malaysian mobile and internet provider',
    dates: 'Jul 2023 to Feb 2024',
    summary:
      'I built Angular features for a national STEM competition platform with more than 1,000 students.',
    results: [
      {
        title: 'Helped organise 1,995 lesson videos',
        detail: 'Helped build the feature that groups lessons on an online learning portal.',
      },
      {
        title: 'Shipped fixes and features to a live product',
        detail:
          'Worked in an existing Angular codebase for 7 months, from bug fixes to new features.',
      },
    ],
  },
  {
    title: 'Information Technology Intern',
    company: 'Telekom Malaysia',
    about: 'Malaysia’s national telecom company',
    dates: 'Mar 2021 to May 2021',
    summary:
      'I helped build an internal Power Apps tool for managing team tasks, and created Power BI reports.',
    results: [],
  },
];
