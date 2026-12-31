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
    status: 'Live',
    summary:
      'A static site on AWS, built with Terraform and deployed by GitHub Actions, with no stored AWS keys.',
    tools: ['Angular', 'Terraform', 'S3', 'CloudFront', 'Route 53', 'GitHub Actions'],
    preview: 'website-architecture-preview.webp',
    diagrams: [
      {
        file: 'website-architecture.webp',
        caption: 'How visitors reach the site, and how I update it',
        alt: "A visitor's browser asks Route 53 for the address of fekrysaharudins.com, then opens CloudFront, which uses a certificate from Certificate Manager and gets the page from S3. When I merge a change, GitHub Actions uses an IAM role to upload new files to S3 and clear the CloudFront cache. For AWS changes, I approve the plan and Terraform updates AWS.",
        width: 2212,
        height: 1500,
      },
    ],
    repoUrl: 'https://github.com/fekry23/portfolio',
  },
  {
    name: 'Uptime checker on Kubernetes',
    status: 'Planned',
    summary: 'Checks websites and sends an alert when one goes down.',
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
