export type PageTab = 
  | 'home'
  | 'about'
  | 'principal'
  | 'news'
  | 'admissions'
  | 'contact';

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Circular' | 'Event' | 'Celebration' | 'Achievement' | 'Academic';
  summary: string;
  content: string;
  imageUrl?: string;
  isImportant?: boolean;
  downloadUrl?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  department: 'Science' | 'Mathematics' | 'Languages' | 'Social Science' | 'Computer Science' | 'Sports & PE' | 'Fine Arts & Music';
  experience: string;
  photoUrl: string;
}

export interface Coordinator {
  id: string;
  name: string;
  designation: string;
  section: string;
  qualification: string;
  experience: string;
  message: string;
  photoUrl?: string;
}

export interface Facility {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  imageUrl: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Academic' | 'Sports' | 'Cultural' | 'Celebrations';
  type?: 'image' | 'video';
  imageUrl: string;
  videoUrl?: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Parent' | 'Alumni' | 'Student';
  relation: string;
  quote: string;
  rating: number;
}

export interface AdmissionFormState {
  studentName: string;
  dob: string;
  gender: string;
  parentName: string;
  mobile: string;
  email: string;
  classApplying: string;
  previousSchool: string;
  address: string;
  message: string;
}

export interface CBSEDocument {
  id: string;
  title: string;
  category: 'Affiliation' | 'Safety' | 'Academics' | 'Governance';
  docNumber: string;
  year: string;
}
