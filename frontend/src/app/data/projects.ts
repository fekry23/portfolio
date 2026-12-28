export interface Diagram {
  /** File in public/diagrams. */
  file: string;
  caption: string;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  name: string;
  status: 'Live' | 'In progress' | 'Planned';
  summary: string;
  tools: string[];
  /** Smaller picture for the gallery, in public/diagrams: the first diagram without its notes, about 1280 x 800. */
  preview: string;
  diagrams: Diagram[];
  repoUrl?: string;
}

// Add new projects here. The page updates itself.
export const projects: Project[] = [
  {
    name: 'This website',
    status: 'In progress',
    summary:
      'A static site that will run on AWS, set up with Terraform. GitHub Actions will publish each change without storing any AWS keys.',
    tools: ['Angular', 'Terraform', 'S3', 'CloudFront', 'GitHub Actions'],
    preview: 'website-architecture-preview.webp',
    diagrams: [
      {
        file: 'website-architecture.webp',
        caption: 'How visitors reach the site, and how I update it',
        alt: 'A visitor goes through Route 53 and CloudFront to files in S3. Separately, Terraform creates the AWS setup, and GitHub Actions uses an IAM role to upload new files to S3.',
        width: 2212,
        height: 1462,
      },
    ],
    repoUrl: 'https://github.com/fekry23/portfolio',
  },
  {
    name: 'Uptime checker on Kubernetes',
    status: 'Planned',
    summary:
      'A small app that checks websites and sends an alert when one goes down. It will run on Amazon EKS, with Argo CD deploying every change from Git.',
    tools: ['EKS', 'Argo CD', 'Helm', 'Terraform', 'GitHub Actions'],
    preview: 'uptime-aws-network-preview.webp',
    diagrams: [
      {
        file: 'uptime-aws-network.webp',
        caption: 'The AWS network it runs in',
        alt: 'Visitors enter a VPC through an internet gateway and a load balancer, which sends traffic to one EKS node running the app and Argo CD. A second subnet is in another zone.',
        width: 2090,
        height: 1512,
      },
      {
        file: 'uptime-deployment-flow.webp',
        caption: 'How a code change gets deployed',
        alt: 'A push starts GitHub Actions, which scans and builds an image, pushes it to ECR and updates the GitOps repo. Argo CD watches that repo and deploys the app to dev and prod on EKS.',
        width: 2570,
        height: 1123,
      },
    ],
  },
];
