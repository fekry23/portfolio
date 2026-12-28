export interface Credential {
  title: string;
  detail: string;
  dates: string;
}

export const school = { name: 'Multimedia University', place: 'Cyberjaya, Malaysia' };

export const education: Credential[] = [
  {
    title: 'Bachelor of Computer Science (Hons)',
    detail: 'Software Engineering, CGPA 3.57',
    dates: 'Aug 2021 to Nov 2024',
  },
  {
    title: 'Diploma in Information Technology',
    detail: 'CGPA 3.66',
    dates: 'Jul 2019 to Jul 2021',
  },
];

// Add earned certifications here. The heading shows once there is at least one.
export const certifications: Credential[] = [];
