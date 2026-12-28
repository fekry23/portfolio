export interface Credential {
  title: string;
  detail: string;
  from: string;
  dates: string;
}

export const education: Credential[] = [
  {
    title: 'Bachelor of Computer Science (Hons)',
    detail: 'Software Engineering, CGPA 3.57',
    from: 'Multimedia University',
    dates: 'Aug 2021 to Nov 2024',
  },
  {
    title: 'Diploma in Information Technology',
    detail: 'CGPA 3.66',
    from: 'Multimedia University',
    dates: 'Jul 2019 to Jul 2021',
  },
];

// Add earned certifications here. The heading shows once there is at least one.
export const certifications: Credential[] = [];
