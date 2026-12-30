import {
  siAngular,
  siDocker,
  siDotnet,
  siGithubactions,
  siGrafana,
  siHelm,
  siJenkins,
  siKeycloak,
  siKubernetes,
  siLinux,
  siOpensearch,
  siPrometheus,
  siRedhatopenshift,
  siSonarqubeserver,
  siSonatype,
  siSpringboot,
  siTerraform,
} from 'simple-icons';

export interface Skill {
  name: string;
  /** SVG path on a 24 by 24 grid. */
  icon: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

// Neutral symbols for tools that have no logo in simple-icons.
const layers = 'M12 2 1 8l11 6 11-6zM3.5 11.6 1 13l11 6 11-6-2.500-1.400L12 16.300z';
const lock =
  'M12 1a5 5 0 0 0-5 5v4H4v13h16V10h-3V6a5 5 0 0 0-5-5m0 2.500A2.500 2.500 0 0 1 14.500 6v4h-5V6A2.500 2.500 0 0 1 12 3.500';
const search =
  'M10 1a9 9 0 1 0 5.600 16l5.700 5.700 1.900-1.900-5.700-5.700A9 9 0 0 0 10 1m0 2.700a6.300 6.300 0 1 1 0 12.600 6.300 6.300 0 0 1 0-12.600';
const shield =
  'M12 1 3 5v6c0 5.500 3.800 10.300 9 12 5.200-1.700 9-6.500 9-12V5zM10.800 16.500 6.500 12.200l1.900-1.900 2.400 2.400 5-5 1.900 1.900z';
const cloud =
  'M18.500 9.100A7 7 0 0 0 5.100 8.600 5.700 5.700 0 0 0 6 20h12a5.500 5.500 0 0 0 .5-10.900';
// Azure DevOps logo from devicon (MIT), scaled to the same grid.
const azureDevOps =
  'M22.667 5.333V18.320L17.333 22.693 9.067 19.680V22.667L4.387 16.547 18.027 17.613V5.920ZM18.120 5.987 10.466 1.333V4.387L3.440 6.453 1.333 9.160V15.307L4.347 16.640V8.760Z';

// Most asked for first: the page shows three per group and hides the rest behind a button.
export const skillGroups: SkillGroup[] = [
  {
    name: 'Platforms',
    skills: [
      { name: 'Kubernetes', icon: siKubernetes.path },
      { name: 'Helm', icon: siHelm.path },
      { name: 'Docker', icon: siDocker.path },
      { name: 'OpenShift', icon: siRedhatopenshift.path },
      { name: 'Kustomize', icon: layers },
    ],
  },
  {
    name: 'Delivery',
    skills: [
      { name: 'Jenkins', icon: siJenkins.path },
      { name: 'GitHub Actions', icon: siGithubactions.path },
      { name: 'Azure DevOps', icon: azureDevOps },
    ],
  },
  {
    name: 'Infrastructure',
    skills: [
      { name: 'AWS', icon: cloud },
      { name: 'Terraform', icon: siTerraform.path },
      { name: 'Linux', icon: siLinux.path },
    ],
  },
  {
    name: 'Monitoring',
    skills: [
      { name: 'Prometheus', icon: siPrometheus.path },
      { name: 'Grafana', icon: siGrafana.path },
      { name: 'OpenSearch', icon: siOpensearch.path },
    ],
  },
  {
    name: 'Security',
    skills: [
      { name: 'SonarQube', icon: siSonarqubeserver.path },
      { name: 'Nexus IQ', icon: siSonatype.path },
      { name: 'Keycloak', icon: siKeycloak.path },
      { name: 'Grype', icon: shield },
      { name: 'Gitleaks', icon: search },
      { name: 'SOPS', icon: lock },
    ],
  },
  {
    name: 'Development',
    skills: [
      { name: 'Spring Boot', icon: siSpringboot.path },
      { name: '.NET', icon: siDotnet.path },
      { name: 'Angular', icon: siAngular.path },
    ],
  },
];

/** The few shown on the first screen, in this order. Names must match the list above. */
export const mainSkills = [
  'Kubernetes',
  'AWS',
  'Terraform',
  'Docker',
  'Jenkins',
  'GitHub Actions',
  'Helm',
  'Linux',
  'Spring Boot',
  'Angular',
].map((name) => skillGroups.flatMap((group) => group.skills).find((skill) => skill.name === name)!);
