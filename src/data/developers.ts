export interface DeveloperMember {
  id: string;
  name: string;
  role: string;
  photo?: string;
  github?: string;
  linkedin?: string;
  bio?: string;
}

/**
 * STRICT ORDER OF ALL 10 DEVELOPERS
 * 1. Shourya Veer Singh
 * 2. Atulya Jaiswal
 * 3. A. Sanjeevani Rao
 * 4. Ayush Suryawanshi
 * 5. Gargee Dhale
 * 6. Anish Jaiswal
 * 7. Ashwast Gupta
 * 8. Tripti Patel
 * 9. Vansh Chauhan
 * 10. Sanskar Chandraber
 *
 * No invented job titles or roles.
 */
export const developers: DeveloperMember[] = [
  {
    id: "dev-shourya-veer-singh",
    name: "Shourya Veer Singh",
    role: "Developer",
  },
  {
    id: "dev-atulya-jaiswal",
    name: "Atulya Jaiswal",
    role: "Developer",
  },
  {
    id: "dev-a-sanjeevani-rao",
    name: "A. Sanjeevani Rao",
    role: "Developer",
  },
  {
    id: "dev-ayush-suryawanshi",
    name: "Ayush Suryawanshi",
    role: "Developer",
  },
  {
    id: "dev-gargee-dhale",
    name: "Gargee Dhale",
    role: "Developer",
  },
  {
    id: "dev-anish-jaiswal",
    name: "Anish Jaiswal",
    role: "Developer",
  },
  {
    id: "dev-ashwast-gupta",
    name: "Ashwast Gupta",
    role: "Developer",
  },
  {
    id: "dev-tripti-patel",
    name: "Tripti Patel",
    role: "Developer",
  },
  {
    id: "dev-vansh-chauhan",
    name: "Vansh Chauhan",
    role: "Developer",
  },
  {
    id: "dev-sanskar-chandraber",
    name: "Sanskar Chandraber",
    role: "Developer",
  },
];
