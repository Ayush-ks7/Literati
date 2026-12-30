export type TeamRole =
  | 'Overall Coordinator'
  | 'Associate Overall Coordinator'
  | 'Head Coordinator'
  | 'Core Coordinator'
  | 'Coordinator'
  | 'Executive (XE)'
  | 'Member';

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  designationSection: TeamRole;
  photo?: string;
}

export interface DeveloperMember {
  id: string;
  name: string;
  role: string;
  photo?: string;
}

export const ROLE_ORDER: TeamRole[] = [
  'Overall Coordinator',
  'Associate Overall Coordinator',
  'Head Coordinator',
  'Core Coordinator',
  'Coordinator',
  'Executive (XE)',
  'Member',
];

export interface TeamSectionHierarchy {
  role: TeamRole;
  title: string;
  subtitle: string;
  prominence: 'highest' | 'high' | 'elevated' | 'medium' | 'standard' | 'compact' | 'compact-grid';
  members: TeamMember[];
}

/**
 * STRICT ORDER OF ALL 85 TEAM MEMBERS IN 7 DESIGNATION SECTIONS
 */
export const teamMembers: TeamMember[] = [
  // 1. OVERALL COORDINATORS (OCs) - 2 members
  {
    id: 'eshwar-madamshetty',
    name: 'Eshwar Madamshetty',
    role: 'Overall Coordinator',
    designationSection: 'Overall Coordinator',
  },
  {
    id: 'ruchismita-deheri',
    name: 'Ruchismita Deheri',
    role: 'Overall Coordinator',
    designationSection: 'Overall Coordinator',
  },

  // 2. ASSOCIATE OVERALL COORDINATORS - 3 members
  {
    id: 'amandeep-singh',
    name: 'Amandeep Singh',
    role: 'Associate Overall Coordinator',
    designationSection: 'Associate Overall Coordinator',
  },
  {
    id: 'aniruddh-dubey',
    name: 'Aniruddh Dubey',
    role: 'Associate Overall Coordinator',
    designationSection: 'Associate Overall Coordinator',
  },
  {
    id: 'shourya-veer-singh',
    name: 'Shourya Veer Singh',
    role: 'Associate Overall Coordinator',
    designationSection: 'Associate Overall Coordinator',
  },

  // 3. HEAD COORDINATORS - 8 members
  {
    id: 'ayush-mishra',
    name: 'Ayush Mishra',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'garima-pathak',
    name: 'Garima Pathak',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'pratyaksh-singh',
    name: 'Pratyaksh Singh',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'pashmeen-kaur',
    name: 'Pashmeen Kaur',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'nikhil-kaushik',
    name: 'Nikhil Kaushik',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'atulya-jaiswal',
    name: 'Atulya Jaiswal',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'abhinav-pandey',
    name: 'Abhinav Pandey',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },
  {
    id: 'trupti-patet',
    name: 'Trupti Patet',
    role: 'Head Coordinator',
    designationSection: 'Head Coordinator',
  },

  // 4. CORE COORDINATORS - 8 members
  {
    id: 'vaibhavi-mishra',
    name: 'Vaibhavi Mishra',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'sayee-bhakare',
    name: 'Sayee Bhakare',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'rounak-bed',
    name: 'Rounak Bed',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'prem-kshirsagar',
    name: 'Prem Kshirsagar',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'nandini-gouraha',
    name: 'Nandini Gouraha',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'mohit',
    name: 'Mohit',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'harsh-agrawal',
    name: 'Harsh Agrawal',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },
  {
    id: 'anish-jaiswal',
    name: 'Anish Jaiswal',
    role: 'Core Coordinator',
    designationSection: 'Core Coordinator',
  },

  // 5. COORDINATORS - 4 members
  {
    id: 'harsh-rathi',
    name: 'Harsh Rathi',
    role: 'Coordinator',
    designationSection: 'Coordinator',
  },
  {
    id: 'priya-rajwar',
    name: 'Priya Rajwar',
    role: 'Coordinator',
    designationSection: 'Coordinator',
  },
  {
    id: 'sushma-panduru',
    name: 'Sushma Panduru',
    role: 'Coordinator',
    designationSection: 'Coordinator',
  },
  {
    id: 'aditya-singh',
    name: 'Aditya Singh',
    role: 'Coordinator',
    designationSection: 'Coordinator',
  },

  // 6. XEs (EXECUTIVES) - 27 members
  {
    id: 'prakash-patet',
    name: 'Prakash Patet',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'tushar-anchal',
    name: 'Tushar Anchal',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'aditi-sharma',
    name: 'Aditi Sharma',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'vidhi-kilaje',
    name: 'Vidhi Kilaje',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'vijwal',
    name: 'Vijwal',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'dev-sugyamal',
    name: 'Dev Sugyamal',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'sulankita-singh',
    name: 'Sulankita Singh',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'prakriti-jamboli',
    name: 'Prakriti Jamboli',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'prakher-kocher',
    name: 'Prakher Kocher',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'pradnya-juwane',
    name: 'Pradnya Juwane',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'nandadullal-raul',
    name: 'Nandadullal Raul',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'ashwast-gupta',
    name: 'Ashwast Gupta',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'lavanya-shrivastava',
    name: 'Lavanya Shrivastava',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'khushi-kumari',
    name: 'Khushi Kumari',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'harshal-jain',
    name: 'Harshal Jain',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'gargee-dhare',
    name: 'Gargee Dhare',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'anshika-paliwal',
    name: 'Anshika Paliwal',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'sahithi-elkapallo',
    name: 'Sahithi Elkapallo',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'dhawal-shah',
    name: 'Dhawal Shah',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'ayush-suryawanghe',
    name: 'Ayush Suryawanghe',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'astha-soni',
    name: 'Astha Soni',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'arnav-gupta',
    name: 'Arnav Gupta',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'a-sanjeevani-rao',
    name: 'A. Sanjeevani Rao',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'anupurba-baidya',
    name: 'Anupurba Baidya',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'ark-das',
    name: 'Ark Das',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'apeksha-rathore',
    name: 'Apeksha Rathore',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },
  {
    id: 'anuj-tha',
    name: 'Anuj Tha',
    role: 'Executive (XE)',
    designationSection: 'Executive (XE)',
  },

  // 7. MEMBERS - 33 members
  {
    id: 'subham-maghi',
    name: 'Subham Maghi',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'tejal-namdev',
    name: 'Tejal Namdev',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'yogyata-bhargav',
    name: 'Yogyata Bhargav',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shivansh-tha',
    name: 'Shivansh Tha',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'mona-patet',
    name: 'Mona Patet',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'dhruv-mikkipneni',
    name: 'Dhruv Mikkipneni',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'mohana-krishna',
    name: 'Mohana Krishna',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'sanskar-chandraber',
    name: 'Sanskar Chandraber',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'varun-motwani',
    name: 'Varun Motwani',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'vansh-chauhan',
    name: 'Vansh Chauhan',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'surabhi-chaurasiya',
    name: 'Surabhi Chaurasiya',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'sudipta-adhikari',
    name: 'Sudipta Adhikari',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'siya-singh',
    name: 'Siya Singh',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shrawani-sontakke',
    name: 'Shrawani Sontakke',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shravani-ghodeswar',
    name: 'Shravani Ghodeswar',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shradhanjali-behera',
    name: 'Shradhanjali Behera',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shivam-singh',
    name: 'Shivam Singh',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'shailesh-patet',
    name: 'Shailesh Patet',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'sarvajeet-palase',
    name: 'Sarvajeet Palase',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'rajveer-dewangan',
    name: 'Rajveer Dewangan',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'pulkit-baghel',
    name: 'Pulkit Baghel',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'prince-kesharwani',
    name: 'Prince Kesharwani',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'prisha-pandey',
    name: 'Prisha Pandey',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'nisha-kumari',
    name: 'Nisha Kumari',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'navin-agrawal',
    name: 'Navin Agrawal',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'manognya-aifene',
    name: 'Manognya Aifene',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'manisha-kumari',
    name: 'Manisha Kumari',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'gyanesh-sahu',
    name: 'Gyanesh Sahu',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'kavya-garjam',
    name: 'Kavya Garjam',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'ashish-bajare',
    name: 'Ashish Bajare',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'hasini-jankala',
    name: 'Hasini Jankala',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'abhinav-verma',
    name: 'Abhinav Verma',
    role: 'Member',
    designationSection: 'Member',
  },
  {
    id: 'advika-karuna',
    name: 'Advika Karuna',
    role: 'Member',
    designationSection: 'Member',
  },
];

/**
 * STRICT ORDER OF ALL 10 DEVELOPERS
 */
export const developersList: DeveloperMember[] = [
  { id: 'dev-1', name: 'Shourya Veer Singh', role: 'Developer' },
  { id: 'dev-2', name: 'Atulya Jaiswal', role: 'Developer' },
  { id: 'dev-3', name: 'A. Sanjeevani Rao', role: 'Developer' },
  { id: 'dev-4', name: 'Ayush Suryawanshi', role: 'Developer' },
  { id: 'dev-5', name: 'Gargee Dhale', role: 'Developer' },
  { id: 'dev-6', name: 'Anish Jaiswal', role: 'Developer' },
  { id: 'dev-7', name: 'Ashwast Gupta', role: 'Developer' },
  { id: 'dev-8', name: 'Tripti Patel', role: 'Developer' },
  { id: 'dev-9', name: 'Vansh Chauhan', role: 'Developer' },
  { id: 'dev-10', name: 'Sanskar Chandraber', role: 'Developer' },
];

export const teamSectionsHierarchy: TeamSectionHierarchy[] = [
  {
    role: 'Overall Coordinator',
    title: 'OVERALL COORDINATORS (OCs)',
    subtitle: 'Commanding the helm and guiding the vision of Literati',
    prominence: 'highest',
    members: teamMembers.filter((m) => m.designationSection === 'Overall Coordinator'),
  },
  {
    role: 'Associate Overall Coordinator',
    title: 'ASSOCIATE OVERALL COORDINATORS',
    subtitle: 'Steering operations and synchronizing every creative pulse',
    prominence: 'high',
    members: teamMembers.filter((m) => m.designationSection === 'Associate Overall Coordinator'),
  },
  {
    role: 'Head Coordinator',
    title: 'HEAD COORDINATORS',
    subtitle: 'Leading the core pillars and orchestration across disciplines',
    prominence: 'elevated',
    members: teamMembers.filter((m) => m.designationSection === 'Head Coordinator'),
  },
  {
    role: 'Core Coordinator',
    title: 'CORE COORDINATORS',
    subtitle: 'Driving execution, events, and festival synergy',
    prominence: 'medium',
    members: teamMembers.filter((m) => m.designationSection === 'Core Coordinator'),
  },
  {
    role: 'Coordinator',
    title: 'COORDINATORS',
    subtitle: 'Anchoring team operations and logistical harmony',
    prominence: 'standard',
    members: teamMembers.filter((m) => m.designationSection === 'Coordinator'),
  },
  {
    role: 'Executive (XE)',
    title: 'XEs (EXECUTIVES)',
    subtitle: 'The dynamic force powering each domain on the ground',
    prominence: 'compact',
    members: teamMembers.filter((m) => m.designationSection === 'Executive (XE)'),
  },
  {
    role: 'Member',
    title: 'MEMBERS',
    subtitle: 'The passionate spirit and boundless energy behind every moment',
    prominence: 'compact-grid',
    members: teamMembers.filter((m) => m.designationSection === 'Member'),
  },
];
