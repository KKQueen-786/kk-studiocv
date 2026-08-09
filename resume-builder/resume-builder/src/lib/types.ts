export interface ResumeState {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
  settings: ResumeSettings;
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  photoUrl: string | null;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface ResumeSettings {
  templateId: string;
  fontFamily: string;
  fontSize: 'sm' | 'base' | 'lg';
  lineSpacing: 'tight' | 'normal' | 'relaxed';
  accentColor: string;
  textColor: string;
  photoShape: 'circle' | 'square';
  photoBorderColor: string;
}

export const defaultSettings: ResumeSettings = {
  templateId: 'modern-clean',
  fontFamily: 'Inter',
  fontSize: 'base',
  lineSpacing: 'normal',
  accentColor: '#2563eb',
  textColor: '#111111',
  photoShape: 'circle',
  photoBorderColor: '#ffffff',
};

export const defaultResumeState: ResumeState = {
  personalInfo: {
    firstName: '',
    lastName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    photoUrl: null,
  },
  summary: '',
  experience: [],
  education: [],
  skills: '',
  settings: defaultSettings,
};
