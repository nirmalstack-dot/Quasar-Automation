export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  qualification: string;
  role: string;
  experience: string;
  experienceYears: number;
  isLead?: boolean;
}

export const teamData: TeamMember[] = [
  {
    id: "m-pandiaraj",
    name: "M. PandiaRaj",
    initials: "MP",
    qualification: "D.M.E.",
    role: "VMC Programmer / Setter; Customer Support",
    experience: "18 years",
    experienceYears: 18,
    isLead: true,
  },
  {
    id: "c-walter-vetrivel",
    name: "C. Walter Vetrivel",
    initials: "WV",
    qualification: "I.T.I.",
    role: "Technician",
    experience: "5 years",
    experienceYears: 5,
  },
  {
    id: "senthil-prabakaran",
    name: "Senthil Prabakaran",
    initials: "SP",
    qualification: "D.M.E.",
    role: "Operator",
    experience: "2 years",
    experienceYears: 2,
  },
  {
    id: "surya-prakash",
    name: "Surya Prakash",
    initials: "SY",
    qualification: "D.M.E.",
    role: "Operator",
    experience: "1 year",
    experienceYears: 1,
  },
  {
    id: "hariharan",
    name: "Hariharan",
    initials: "HH",
    qualification: "D.M.E.",
    role: "Operator",
    experience: "1 year",
    experienceYears: 1,
  },
];
