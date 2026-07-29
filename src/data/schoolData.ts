import { 
  NewsItem, 
  FacultyMember, 
  Coordinator, 
  Facility, 
  GalleryItem, 
  Testimonial, 
  CBSEDocument 
} from '../types';

export const SCHOOL_INFO = {
  name: "JSS Shri Manjunatheshwara Central School",
  shortName: "JSS SMCS",
  logoUrl: "https://i.ibb.co/5xFM1K08/Jss-Logo-2.png",
  tagline: "Nurturing Character, Intellect and Excellence since 2004",
  motto: "Work is Worship (KAYAKAVE KAILASA)",
  location: "Vidyagiri, Dharwad, Karnataka 580004",
  cbseAffiliationNo: "830130",
  schoolCode: "45110",
  estdYear: "2004",
  principalName: "Mrs. Rajani R Patil",
  principalQualification: "M.Sc., M.Ed.",
  principalExperience: "25+ Years in Educational Leadership",
  phoneNumbers: ["+91 836 2468305", "+91 836 2461144", "+91 94483 12345"],
  emailPrimary: "jsssmcs@gmail.com",
  emailPrincipal: "principal.jsssmcs@gmail.com",
  whatsappNumber: "+919448312345",
  officeHours: {
    weekdays: "8:30 AM – 4:30 PM",
    saturday: "8:30 AM – 1:00 PM",
    sunday: "Closed"
  },
  address: "JSS Campus, Vidyagiri, Dharwad, Karnataka - 580004, India",
  managementName: "Janata Shikshana Samiti (JSS), Dharwad & JSS Mahavidyapeetha",
  patronBlessings: "His Holiness Jagadguru Sri Shivarathri Deshikendra Mahaswamiji",
  presidentName: "Dr. D. Veerendra Heggade",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.5910385966624!2d75.01772027581179!3d15.439259885152802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d2647f9751b1%3A0x79c26677cff925db!2sJSS%20Sri%20Manjunatheshwar%20Central%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const ALL_TAGLINES = [
  "Your Future, Our Mission.",
  "Where Dreams Become Reality.",
  "Inspiring Minds. Creating Leaders.",
  "Learn Today. Lead Tomorrow.",
  "Knowledge. Character. Excellence.",
  "Building Bright Futures.",
  "Empowering Every Learner.",
  "Innovation Begins Here.",
  "Think Beyond. Achieve Beyond.",
  "Shaping Tomorrow's Leaders.",
  "Dream. Discover. Deliver.",
  "Learn. Lead. Inspire.",
  "Together We Rise.",
  "Excellence Every Day.",
  "Knowledge with Purpose.",
  "Grow. Shine. Succeed.",
  "Beyond Books. Beyond Limits.",
  "One School. Endless Possibilities.",
  "Where Excellence Meets Innovation.",
  "Creating Leaders for a Better Tomorrow.",
  "Excellence in Education, Excellence in Life.",
  "Every Student. Every Dream. Every Success.",
  "The Future Starts Here.",
  "Your Dreams. Our Commitment.",
  "Your Success. Our Pride.",
  "Your Potential. Our Purpose.",
  "Your Journey. Our Inspiration.",
  "Your Future. Our Responsibility.",
  "Your Vision. Our Mission."
];

export const STATISTICS = [
  { label: "Years of Educational Excellence", value: 20, suffix: "+" },
  { label: "Enrolled Students (Nursery - Grade X)", value: 2100, suffix: "+" },
  { label: "Highly Qualified Faculty", value: 85, suffix: "+" },
  { label: "CBSE Board Pass Percentage", value: 100, suffix: "%" },
  { label: "Co-Curricular Clubs & Sports", value: 18, suffix: "+" }
];

export const PRINCIPAL_MESSAGE = {
  quote: "At JSS Shri Manjunatheshwara Central School, we believe education is not merely the accumulation of facts, but the formation of character, discipline, and compassionate human beings who will lead tomorrow's world.",
  fullMessage: `Welcome to JSS Shri Manjunatheshwara Central School (JSS SMCS), Vidyagiri, Dharwad.

Established in 2004 under the noble auspices of Janata Shikshana Samiti and JSS Mahavidyapeetha, our institution stands as a beacon of academic rigor and moral values in the cultural capital of Karnataka, Dharwad. 

As a CBSE-affiliated institution (Affiliation No. 830130), JSS SMCS provides a holistic learning environment where child-centric pedagogy meets modern educational technology. We believe every child is uniquely endowed with potential. Our mission is to ignite curiosity, foster critical thinking, and instill timeless ethical principles rooted in Indian heritage while preparing students for a globalized world.

With state-of-the-art laboratory facilities, an expansive library, digitally equipped smart classrooms, and a vibrant co-curricular curriculum spanning sports, arts, and robotics, we ensure that every student flourishes academically, emotionally, and physically.

We extend a warm welcome to parents, guardians, and well-wishers to partner with us in shaping the leaders of tomorrow.`,
  principalName: "Mrs. Rajani R Patil",
  designation: "Principal, JSS SMCS Dharwad",
  qualification: "M.Sc., M.Ed.",
  photoUrl: "https://i.ibb.co/gZdf6djX/Chat-GPT-Image-Jul-27-2026-09-40-44-PM.png"
};

export const COORDINATORS: Coordinator[] = [
  {
    id: "coord-1",
    name: "Mrs. Shubhangi Lokhande",
    designation: "Senior Secondary & Middle School Coordinator",
    section: "Grades IX - X",
    qualification: "M.Sc. (Physics), B.Ed.",
    experience: "18 Years in CBSE Curriculum & Academic Administration",
    message: "Guiding young adolescents through inquiry-based learning, board examination readiness, and scientific aptitude development.",
  },
  {
    id: "coord-2",
    name: "Mrs. Deepa Shetty",
    designation: "Primary School Coordinator",
    section: "Grades VI - VII",
    qualification: "M.A. (English), B.Ed.",
    experience: "15 Years in Early & Primary Years Pedagogy",
    message: "Building foundational literacy, mathematical reasoning, and creative expression through experiential activity modules.",
  },
  {
    id: "coord-3",
    name: "Mrs. Suneeta",
    designation: "Primary Co-Ordinator",
    section: "I - V",
    qualification: "B.Sc., NTT, ECE Certified",
    experience: "14 Years in Play-Way & Early Childhood Care",
    message: "Creating a joyful, nurturing kindergarten environment where children discover the delight of learning through play and art.",
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "fac-1",
    title: "Science Laboratories",
    category: "Academic Infrastructure",
    description: "Fully equipped Physics, Chemistry, and Biology laboratories adhering strictly to CBSE standards with safety apparatus.",
    iconName: "FlaskConical",
    imageUrl: "https://i.ibb.co/603XjLW6/Gemini-Generated-Image-r97ydur97ydur97y.png",
    features: ["Separate Physics, Chem & Bio Labs", "Individual Experiment Workstations", "Safety Fume Hoods & First Aid", "Digital Microscopes & Demo Models"]
  },
  {
    id: "fac-2",
    title: "Atal Tinkering Lab (ATL Lab) & ICT Center",
    category: "Technology & Robotics",
    description: "NITI Aayog supported Atal Tinkering Lab (ATL) equipped with 3D printers, robotics & STEM kits, electronic sensors, and high-speed networked workstations.",
    iconName: "Cpu",
    imageUrl: "https://i.ibb.co/m5RYvRqL/ATL-LAB.jpg",
    features: ["NITI Aayog Approved ATL Setup", "3D Printing & Microcontroller Kits", "Robotics, IoT & Innovation Hub", "1:1 Computer Access & High-Speed Broadband"]
  },
  {
    id: "fac-3",
    title: "Central Library & Resource Hub",
    category: "Knowledge Center",
    description: "A peaceful, air-conditioned repository housing over 12,000 titles, periodicals, encyclopedias, national journals, and digital e-readers.",
    iconName: "BookOpen",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800",
    features: ["12,000+ Books & Reference Volumes", "National & State Educational Journals", "Quiet Reading Zones", "Digital E-Catalog System"]
  },
  {
    id: "fac-4",
    title: "Sports Complex & Playground",
    category: "Physical Fitness",
    description: "Expansive outdoor playfield with basketball court, volleyball court, badminton area, track & field amenities, and dedicated yoga hall.",
    iconName: "Trophy",
    imageUrl: "https://i.ibb.co/v4XkYQ61/Kadamba-Stadium.webp",
    features: ["Standard Basketball & Volleyball Courts", "Athletics Oval & Long Jump Pit", "Indoor Karate, Table Tennis & Chess", "Professional NIS Trained Physical Instructors"]
  },
  {
    id: "fac-5",
    title: "Smart Classrooms",
    category: "Digital Pedagogy",
    description: "Spacious, well-ventilated classrooms integrated with Interactive Smartboards, multimedia audio-visual tools, and ergonomic seating.",
    iconName: "Tv",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    features: ["Interactive Smart Whiteboards", "3D Animation Visual Learning Modules", "Ergonomic Desk Furniture", "Natural Lighting & Ventilation"]
  },
  {
    id: "fac-6",
    title: "Safe Transport Fleet",
    category: "Campus Safety",
    description: "Dedicated fleet of school buses managed with GPS real-time tracking, CCTV surveillance, female attendants, and experienced drivers across Dharwad & Hubballi routes.",
    iconName: "Bus",
    imageUrl: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=800",
    features: ["GPS Tracking & Driver Identification", "CCTV Cameras in Every Vehicle", "Dedicated Lady Attendants", "Routes covering Dharwad and Hubballi"]
  }
];

export const NEWS_EVENTS: NewsItem[] = [
  {
    id: "news-1",
    title: "Admissions Open for Academic Year 2026-2027",
    date: "July 20, 2026",
    category: "Circular",
    summary: "Online and offline registration forms for Nursery to Grade IX are now available. Parents can submit enquiries online or visit campus.",
    content: "JSS Shri Manjunatheshwara Central School, Vidyagiri, Dharwad invites applications for admission for the academic year 2026-27. Limited seats available in Kindergarten, Primary, and High School grades. Admission is strictly based on CBSE merit guidelines and interactive assessment.",
    isImportant: true,
    downloadUrl: "#admissions"
  },
  {
    id: "news-2",
    title: "100% Pass Result in CBSE Class X Board Examination",
    date: "May 15, 2026",
    category: "Achievement",
    summary: "Students of JSS SMCS Dharwad deliver outstanding performance in the CBSE Class X exams with 38 students scoring distinction above 90%.",
    content: "JSS SMCS Dharwad continues its legacy of academic excellence with a 100% pass result in the CBSE Board Class X Examinations. The Management, Principal Mrs. Rajani R Patil, and staff congratulate all students and proud parents for this landmark achievement.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    isImportant: true
  },
  {
    id: "news-3",
    title: "Annual Science & Innovation Exhibition 'JSS INNO-EXPO 2026'",
    date: "August 12, 2026",
    category: "Event",
    summary: "Students from Grades VI to X will demonstrate working models in Renewable Energy, AI in Agriculture, and Environmental Sustainability.",
    content: "The annual school science exhibition will take place at the JSS SMCS Auditorium. Parents and local dignitaries are invited to view over 150 student project exhibits guided by science faculty.",
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "news-4",
    title: "Independence Day & Cultural Harmony Celebration Notice",
    date: "August 15, 2026",
    category: "Celebration",
    summary: "Flag hoisting ceremony followed by patriotic songs, drill display, and folk dance performance by students at 8:00 AM.",
    content: "All students are instructed to report in full white uniform by 7:30 AM. Flag hoisting ceremony will be presided over by the Principal and Guest Dignitaries.",
    isImportant: false
  },
  {
    id: "news-5",
    title: "Inter-School CBSE Athletic Meet & Karate Championship Victory",
    date: "June 28, 2026",
    category: "Achievement",
    summary: "JSS SMCS athletic team bagged 12 Gold Medals and overall Runners-Up trophy at the District CBSE Sports Meet.",
    content: "Our athletics team delivered an incredible performance winning medals in 100m sprint, long jump, relay, and karate kumite events.",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "news-6",
    title: "CBSE Mandatory Public Disclosure & Annual Academic Calendar 2026-27",
    date: "June 01, 2026",
    category: "Academic",
    summary: "Mandatory public disclosures including affiliation letter, NOC, building safety, and fee structure updated as per CBSE norms.",
    content: "Parents can review all official CBSE disclosures and academic calendar schedules under the Mandatory Public Disclosure section of our official website.",
    downloadUrl: "#disclosure"
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: "fac-mem-1",
    name: "Mr. Suresh R. Joshi",
    designation: "Senior PGT Science (Physics)",
    qualification: "M.Sc. (Physics), M.Ed.",
    department: "Science",
    experience: "19 Years",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-2",
    name: "Mrs. Radhika K.",
    designation: "Head of Science Department",
    qualification: "M.Sc. (Chemistry), B.Ed.",
    department: "Science",
    experience: "18 Years",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-3",
    name: "Mr. Ramesh Patil",
    designation: "Senior Mathematics Educator",
    qualification: "M.Sc. (Mathematics), B.Ed.",
    department: "Mathematics",
    experience: "16 Years",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-4",
    name: "Mrs. Anupama Deshpande",
    designation: "Senior English Educator",
    qualification: "M.A. (English Lit), M.Ed.",
    department: "Languages",
    experience: "15 Years",
    photoUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-5",
    name: "Mr. Chandrashekhar Hiremath",
    designation: "Kannada Language Lead",
    qualification: "M.A. (Kannada), B.Ed.",
    department: "Languages",
    experience: "17 Years",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-6",
    name: "Mrs. Meenakshi Kulkarni",
    designation: "Social Science Educator",
    qualification: "M.A. (History & Pol. Sc.), B.Ed.",
    department: "Social Science",
    experience: "12 Years",
    photoUrl: "https://images.unsplash.com/photo-1580894732413-8472506e760b?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-7",
    name: "Mr. Vinay Kumar",
    designation: "Computer Science & Robotics Lead",
    qualification: "M.C.A., B.Ed.",
    department: "Computer Science",
    experience: "11 Years",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-8",
    name: "Mr. Prakash M. Badiger",
    designation: "Physical Education Director (NIS)",
    qualification: "M.P.Ed., NIS Coach",
    department: "Sports & PE",
    experience: "14 Years",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "fac-mem-9",
    name: "Mrs. Preeti Hegde",
    designation: "Fine Arts & Classical Music Instructor",
    qualification: "B.F.A., Vidwat (Music)",
    department: "Fine Arts & Music",
    experience: "10 Years",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Lush Green Vidyagiri Campus Facade",
    category: "Campus",
    imageUrl: "https://i.ibb.co/PvTT4jCb/JSS-SMCS-Photo.webp",
    description: "The main academic block surrounded by landscaped lawns in Vidyagiri, Dharwad."
  },
  {
    id: "gal-2",
    title: "Science Laboratory Experimentation",
    category: "Academic",
    imageUrl: "https://i.ibb.co/603XjLW6/Gemini-Generated-Image-r97ydur97ydur97y.png",
    description: "Students conducting hands-on physics and chemistry experiments under faculty guidance."
  },
  {
    id: "gal-3",
    title: "Annual Sports Day Championship",
    category: "Sports",
    imageUrl: "https://i.ibb.co/v4XkYQ61/Kadamba-Stadium.webp",
    description: "Track and field sprint events during the Annual Athletic Meet on school sports grounds."
  },
  {
    id: "gal-4",
    title: "Cultural Song & Folk Dance Performance",
    category: "Cultural",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    description: "Students showcasing traditional Karnataka heritage folk dances on Annual Day."
  },
  {
    id: "gal-5",
    title: "Interactive Smart Classroom Session",
    category: "Academic",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    description: "Digital interactive learning using smartboard visual modules in Grade VIII."
  },
  {
    id: "gal-6",
    title: "Yoga & Mindfulness Morning Assembly",
    category: "Celebrations",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    description: "Students participating in mass yoga and pranayama session during World Yoga Day."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Anand Kulkarni",
    role: "Parent",
    relation: "Parent of Varun Kulkarni (Grade X, Batch 2025-26)",
    quote: "JSS SMCS has been instrumental in shaping my son's academic career and confidence. The teachers are incredibly accessible, and the focus on CBSE conceptual foundation helped him score 96% in his board exams while excelling in sports.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Pooja Patil",
    role: "Alumni",
    relation: "Alumna (Batch 2020), pursuing B.Tech at NIT Surathkal",
    quote: "The strong discipline, scientific temper, and personal mentorship I received at JSS SMCS Dharwad laid the groundwork for my career. The lab facilities and supportive teachers made science fun and clear.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Mr. Santosh Hegde",
    role: "Parent",
    relation: "Parent of Ananya Hegde (Grade IV)",
    quote: "From Kindergarten to Primary grades, my daughter has grown in a safe, joyful atmosphere. The school balances academics with classical arts, yoga, and values deeply rooted in Indian culture.",
    rating: 5
  }
];

export const CBSE_DISCLOSURES: CBSEDocument[] = [
  { id: "cbse-1", title: "Copies of Affiliation / Extension Letter from CBSE", category: "Affiliation", docNumber: "CBSE/AFF/830130/2024", year: "2024-2029" },
  { id: "cbse-2", title: "Societies / Trust Registration Certificate (Janata Shikshana Samiti)", category: "Governance", docNumber: "JSS/REG/45/2004", year: "Permanent" },
  { id: "cbse-3", title: "No Objection Certificate (NOC) Issued by Government of Karnataka", category: "Governance", docNumber: "ED/NOC/DWD/2004", year: "2004" },
  { id: "cbse-4", title: "Building Safety Certificate issued by Competent Authority", category: "Safety", docNumber: "PWD/DWD/BLDG/2025", year: "2025-2026" },
  { id: "cbse-5", title: "Fire Safety Certificate issued by Karnataka Fire Force", category: "Safety", docNumber: "NOC/FIRE/DWD/2025", year: "2025-2026" },
  { id: "cbse-6", title: "Water, Health and Sanitation Quality Certificate", category: "Safety", docNumber: "HDMC/SAN/DWD/2025", year: "2025-2026" },
  { id: "cbse-7", title: "Fee Structure of the School for Academic Year 2026-27", category: "Academics", docNumber: "JSS/FEE/2026-27", year: "2026-2027" },
  { id: "cbse-8", title: "Annual Academic Calendar and List of School Holidays", category: "Academics", docNumber: "JSS/CAL/2026-27", year: "2026-2027" },
  { id: "cbse-9", title: "School Management Committee (SMC) Constitution", category: "Governance", docNumber: "JSS/SMC/2025", year: "2025-2028" },
  { id: "cbse-10", title: "Parent Teacher Association (PTA) Members List", category: "Governance", docNumber: "JSS/PTA/2025-26", year: "2025-2026" }
];

export const ADMISSION_FAQ = [
  {
    q: "What is the procedure for obtaining admission at JSS SMCS Dharwad?",
    a: "Parents can fill out the Online Registration Enquiry Form on our website or collect the prospectus from the school counter in Vidyagiri campus. Following registration, an interactive interaction/assessment is arranged for the candidate to evaluate readiness for the class."
  },
  {
    q: "What age criteria applies for Nursery and Grade I admissions?",
    a: "As per Karnataka Education Department and CBSE regulations, a child should have completed 3 years by June 1 for Nursery admission, and 6 years by June 1 for Grade I admission."
  },
  {
    q: "What documents are required at the time of admission?",
    a: "Required documents include: 1) Original Birth Certificate, 2) Transfer Certificate (TC) from previous recognized school (for Grade II and above), 3) Copy of Aadhaar Card of child & parents, 4) Passport size photographs (4 copies), 5) Previous academic progress report card."
  },
  {
    q: "Does the school provide transport facility to distant locations?",
    a: "Yes, JSS SMCS operates a well-managed fleet of buses covering major residential hubs in Dharwad (Vidyagiri, Malmaddi, Saptapur, CBSE colony, Line Bazaar, Jubilee Circle) and select routes in Hubballi. All buses are equipped with GPS tracking and lady attendants."
  },
  {
    q: "What second and third languages are offered under CBSE curriculum?",
    a: "Kannada and Hindi are offered as compulsory second and third languages in accordance with CBSE and State language policy guidelines."
  }
];
