/**
 * ============================================================================
 * SUBHASH KUMAR — PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * HOW TO UPDATE YOUR PORTFOLIO ANYTIME:
 *   1. Add a new semester? Copy a semester block inside `bcaProgram.semesters`.
 *      CGPA, total credits, progress bar, and SGPA chart update automatically!
 *   2. Add a new project or video? Add an object to `projects`.
 *   3. Add a new certificate? Add an object to `certifications`.
 *   4. Add a new skill? Add an entry to `skills.categories`.
 * ============================================================================
 */

export const portfolioData = {
  profile: {
    name: 'Subhash Kumar',
    shortName: 'Subhash',
    monogram: 'SK',
    headline: 'BCA Student • Web Developer • Content Creator & Video Editor',
    roles: [
      'Web apps',
      '3D interfaces',
      'Reels & video edits',
      'Java & Node.js logic',
    ],
    badge: 'BCA Batch 2025–2028 • Open to Internships & Collabs',
    avatar: './assets/images/subhash-profile.jpg',
    currentLocation: 'Gurugram, Haryana',
    hometown: 'Darbhanga, Bihar',
    bio: 'BCA undergraduate at DPG Degree College (MDU Rohtak) bridging full-stack web engineering with visual storytelling. Strong academic momentum (8.29 SGPA in Sem 2 with A+ in Java, Data Structures & Web Technologies) paired with hands-on video shooting, editing, and digital content creation.',
    highlights: [
      {
        label: 'Focus',
        value: 'Full-Stack Web & Visual Media',
      },
      {
        label: 'University',
        value: 'MDU, Rohtak (DPG Degree College)',
      },
      {
        label: 'Base',
        value: 'Gurugram, HR · From Darbhanga, BR',
      },
    ],
  },

  contact: {
    email: 'Subhashgami91821@gmail.com',
    github: 'https://github.com/subhash22158',
    githubHandle: 'subhash22158',
    repoUrl: 'https://github.com/subhash22158/Subhash-portfolio',
    linkedin: 'https://www.linkedin.com/in/subash-kumar-255015380',
    instagram: 'https://www.instagram.com/its_subhash__45',
    instagramHandle: '@its_subhash__45',
    whatsapp: {
      number: '916200774545',
      displayNumber: '+91 62007 74545',
      defaultMessage:
        'Hi Subhash! I saw your portfolio and would like to discuss a project or collaboration.',
    },
  },

  workshops: [
    {
      id: 'web-workshop',
      label: 'Web development',
      shortTitle: 'Web Dev',
      doorColor: 'blue',
      icon: 'code',
      headline: 'Web Development & Interactive UI',
      summary:
        'Responsive frontend architectures, Node.js backends, and interactive 3D web experiences engineered with clean, modular code.',
      highlights: [
        'Interactive 3D Personal Portfolio (Three.js + Modular ESM)',
        'SPARKATHON SRIJAN 1.0 Rapid Prototype (DPG College)',
        'HTML5, CSS3, JavaScript (ES6+), Node.js & Git',
      ],
      mockupTitle: 'Subhash-portfolio · 3D Modular Web App',
      mockupSubtitle: 'Zero-build ESM + Three.js + Live Academic Engine',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Three.js', 'Git'],
      ctaLabel: 'Open GitHub Repo',
      ctaUrl: 'https://github.com/subhash22158/Subhash-portfolio',
    },
    {
      id: 'video-workshop',
      label: 'Content & Video',
      shortTitle: 'Video Lab',
      doorColor: 'emerald',
      icon: 'video',
      headline: 'Video Shooting, Editing & Storytelling',
      summary:
        'End-to-end visual production from concept planning and camera framing to rhythmic cuts, transitions, and engaging short-form reels.',
      highlights: [
        'Short-Form Instagram Reels & Creator Edits (@its_subhash__45)',
        'On-Location Video Shooting & Visual Framing',
        'Audio Sync, Pacing & Retention-Focused Storytelling',
      ],
      mockupTitle: '@its_subhash__45 · Creator Studio',
      mockupSubtitle: 'Video Shooting · Post-Production · Visual Reels',
      tags: ['Video Shooting', 'Video Editing', 'Content Creation', 'Storytelling'],
      ctaLabel: 'Watch on Instagram',
      ctaUrl: 'https://www.instagram.com/its_subhash__45',
    },
    {
      id: 'cs-workshop',
      label: 'Programming & CS',
      shortTitle: 'CS Core',
      doorColor: 'indigo',
      icon: 'terminal',
      headline: 'Computer Science Core & Problem Solving',
      summary:
        'Strong BCA academic foundation with A+ practical & theory grades across Object-Oriented Programming in Java, Data Structures, and Operating Systems.',
      highlights: [
        '8.29 SGPA in BCA Semester 2 (+1.24 jump from Sem 1)',
        'A+ in OOP using Java, Data Structures & Web Technologies',
        'Python Scripting, Basic DSA, DBMS & C/C++',
      ],
      mockupTitle: 'BCA Sem 2 Transcript · 8.29 SGPA',
      mockupSubtitle: 'A+ in Java OOP · Data Structures · Web Tech',
      tags: ['Java (OOP)', 'Data Structures', 'Python', 'DBMS', 'C / C++', 'OS'],
      ctaLabel: 'View Academic Tracker',
      ctaUrl: '#academics',
    },
    {
      id: 'design-workshop',
      label: 'Graphic & DTP',
      shortTitle: 'Design Studio',
      doorColor: 'amber',
      icon: 'layers',
      headline: 'Graphic Design, Thumbnails & DTP',
      summary:
        'High-clarity creator thumbnails, college event posters, and structured print/digital graphics backed by 1-year ADCA certification.',
      highlights: [
        'ADCA Diploma (75% Grade A) — 85/100 in Capstone Project',
        'Adobe Photoshop, CorelDraw & PageMaker Layouts',
        'Creator Cover Art, Banners & Documentation Systems',
      ],
      mockupTitle: 'ADCA Design & DTP Suite · 75% Grade A',
      mockupSubtitle: 'Photoshop · CorelDraw · PageMaker · MS Office',
      tags: ['Photoshop', 'CorelDraw', 'PageMaker', 'DTP', 'Thumbnails'],
      ctaLabel: 'Discuss Design Project',
      ctaUrl: 'https://wa.me/916200774545',
    },
  ],

  timeline: [
    {
      year: '2026',
      items: [
        {
          tag: 'Hackathon · Oct 2026',
          title: 'SPARKATHON at SRIJAN 1.0',
          org: 'DPG Degree College, Gurugram',
          description:
            'Participated in the 2-day SPARKATHON tech & innovation sprint during BCA 3rd Semester, building and presenting rapid technical solutions.',
          certId: 'sparkathon-2026',
        },
        {
          tag: 'BCA Semester 2 · May 2026',
          title: 'Jumped to 8.29 SGPA (7.70 CGPA)',
          org: 'DPG Degree College (MDU, Rohtak)',
          description:
            'Scored A+ in OOP using Java, Data Structures, Web Technologies, and Operating Systems Practicals — a +1.24 SGPA boost over Semester 1.',
          anchor: '#academics',
        },
        {
          tag: 'BCA Semester 1 · Dec 2025 (Pub. Feb 2026)',
          title: '7.05 SGPA & A+ in CS Labs',
          org: 'DPG Degree College (MDU, Rohtak)',
          description:
            'Built foundational fluency in Computer Architecture and Problem Solving Techniques with A+ in both practical labs.',
          anchor: '#academics',
        },
      ],
    },
    {
      year: '2025',
      items: [
        {
          tag: 'Higher Education · 2025–2028',
          title: 'Started BCA in Gurugram',
          org: 'DPG Degree College, Sector-34, Gurugram',
          description:
            'Moved from Darbhanga, Bihar to Gurugram, Haryana to pursue Bachelor of Computer Applications alongside web development and video creation.',
          anchor: '#academics',
        },
        {
          tag: 'Class 12th · Mar 2025',
          title: 'Intermediate — 1st Division (67.6%)',
          org: 'Marwari College, Darbhanga (BSEB, Patna)',
          description:
            'Completed Class 12th (338/500) with Distinction (D) in Geography (77/100).',
          anchor: '#academics',
        },
      ],
    },
    {
      year: '2024',
      items: [
        {
          tag: 'Diploma · Jun 2023 – May 2024',
          title: 'ADCA — 75% (Grade A)',
          org: 'Smart Move Computer Classes, Darbhanga',
          description:
            'Completed 1-year Advanced Diploma in Computer Application (675/900) covering C/C++, HTML, DTP (Photoshop, CorelDraw, PageMaker), Tally, and 85/100 in Project.',
          certId: 'adca-2024',
        },
      ],
    },
    {
      year: '2023',
      items: [
        {
          tag: 'Class 10th · Mar 2023',
          title: 'Matriculation — 1st Division (65.8%)',
          org: 'Raj High School, Darbhanga (BSEB, Patna)',
          description:
            'Completed Secondary School Examination (329/500, 1st Division) and began formal computer studies.',
          anchor: '#academics',
        },
      ],
    },
  ],

  services: [
    {
      id: 'web-dev',
      title: 'Web Development & 3D UI',
      icon: 'code',
      accent: 'cyan',
      tag: 'Frontend & Node.js',
      description:
        'Clean, responsive websites, interactive 3D landing pages, and modular JavaScript / Node.js web apps built for speed and easy updates.',
      deliverables: [
        'Responsive Portfolio & Business Sites',
        'Interactive 3D / Glassmorphism UI',
        'JavaScript & Node.js Logic + Git Setup',
      ],
    },
    {
      id: 'video-editing',
      title: 'Video Editing & Content Creation',
      icon: 'video',
      accent: 'emerald',
      tag: 'Reels & YouTube',
      description:
        'End-to-end production from camera shooting to crisp post-production edits tailored for Instagram Reels, Shorts, and creator storytelling.',
      deliverables: [
        'Short-Form Reels & YouTube Edits',
        'On-Location Video Shooting & Framing',
        'Pacing, Transitions & Audio Sync',
      ],
    },
    {
      id: 'graphic-dtp',
      title: 'Graphic & DTP Design',
      icon: 'layers',
      accent: 'indigo',
      tag: 'Photoshop & CorelDraw',
      description:
        'Eye-catching creator thumbnails, college event posters, and structured print/digital layouts backed by ADCA DTP training.',
      deliverables: [
        'YouTube & Reel Cover Thumbnails',
        'Event Posters, Banners & Flyers',
        'PageMaker & CorelDraw Layouts',
      ],
    },
  ],

  bcaProgram: {
    degree: 'Bachelor of Computer Applications (BCA)',
    transcriptTitle: 'Bachelor of Computer Science / BCA',
    college: 'DPG Degree College, Gurugram',
    affiliation: 'Affiliated to Maharshi Dayanand University (MDU), Rohtak',
    accreditation: "Autonomous • AICTE & NCTE Approved • NAAC 'A' Grade",
    batch: '2025 – 2028',
    totalSemesters: 6,
    semesters: [
      {
        id: 'sem-1',
        semesterNumber: 1,
        label: 'Semester 1',
        examSession: 'DEC 2025',
        publishedDate: 'Feb 24, 2026',
        sgpa: 7.05,
        credits: 19,
        creditPoints: 134,
        marksObtained: 301,
        maxMarks: 475,
        status: 'PASS',
        subjects: [
          { name: 'Computer Architecture Lab', grade: 'A+', marks: '43/50' },
          { name: 'Problem Solving Tech Lab', grade: 'A+', marks: '38/50' },
          { name: 'Computer Architecture', grade: 'A', marks: '56/75' },
          { name: 'Problem Solving Techniques', grade: 'A', marks: '51/75' },
          { name: 'Mathematics', grade: 'B', marks: '41/75' },
          { name: 'Environmental Studies (EVS)', grade: 'B', marks: '26/50' },
          { name: 'Indian Knowledge System', grade: 'C', marks: '24/50' },
          { name: 'English', grade: 'C', marks: '22/50' },
        ],
      },
      {
        id: 'sem-2',
        semesterNumber: 2,
        label: 'Semester 2',
        examSession: 'MAY 2026',
        publishedDate: 'Jul 6, 2026',
        sgpa: 8.29,
        credits: 21,
        creditPoints: 174,
        marksObtained: 389,
        maxMarks: 525,
        status: 'PASS',
        subjects: [
          { name: 'OOP using Java', grade: 'A+', marks: '64/75' },
          { name: 'OOP using Java (Practical)', grade: 'A+', marks: '40/50' },
          { name: 'Data Structures', grade: 'A+', marks: '57/75' },
          { name: 'Data Structures (Practical)', grade: 'A+', marks: '39/50' },
          { name: 'Web Technologies', grade: 'A+', marks: '20/25' },
          { name: 'Web Technologies (Practical)', grade: 'A+', marks: '20/25' },
          { name: 'Operating Systems (Practical)', grade: 'A+', marks: '19/25' },
          { name: 'Indian Constitution', grade: 'A+', marks: '40/50' },
          { name: 'Math Foundations to CS-II', grade: 'B+', marks: '49/75' },
          { name: 'Operating Systems', grade: 'B', marks: '41/75' },
        ],
      },
      /*
       * ADD NEW SEMESTER HERE WHEN RESULTS ARRIVE:
       * {
       *   id: 'sem-3',
       *   semesterNumber: 3,
       *   label: 'Semester 3',
       *   examSession: 'DEC 2026',
       *   publishedDate: 'Feb 2027',
       *   sgpa: 8.5,
       *   credits: 20,
       *   creditPoints: 170,
       *   marksObtained: 400,
       *   maxMarks: 500,
       *   status: 'PASS',
       *   subjects: [
       *     { name: 'DBMS', grade: 'A+', marks: '65/75' },
       *   ],
       * },
       */
    ],
  },

  schooling: [
    {
      id: 'class-12',
      level: 'Intermediate (Class 12th)',
      stream: 'Arts (English, Hindi, History, Political Science, Geography)',
      institution: 'Marwari College, Darbhanga',
      board: 'Bihar School Examination Board (BSEB), Patna',
      year: '2025',
      score: '338 / 500 (67.6%)',
      division: '1st Division',
      highlight: 'Distinction in Geography (77/100)',
    },
    {
      id: 'class-10',
      level: 'Matriculation (Class 10th)',
      stream: 'Secondary School Examination',
      institution: 'Raj High School, Darbhanga',
      board: 'Bihar School Examination Board (BSEB), Patna',
      year: '2023',
      score: '329 / 500 (65.8%)',
      division: '1st Division',
      highlight: 'Strong foundation in Hindi, Sanskrit, Social Science & Science',
    },
  ],

  skills: {
    categories: [
      {
        id: 'web',
        title: 'Web Development',
        subtitle: 'Building responsive, interactive frontends and Node.js backends',
        accent: 'cyan',
        items: [
          { name: 'HTML5', tag: 'Core' },
          { name: 'CSS3', tag: 'Core' },
          { name: 'JavaScript (ES6+)', tag: 'Interactive UI' },
          { name: 'Node.js', tag: 'Backend Runtime' },
          { name: 'Git & GitHub', tag: 'Version Control' },
        ],
      },
      {
        id: 'programming',
        title: 'Programming & CS Core',
        subtitle: 'Strong academic grades (A+ in Java, DSA & Problem Solving)',
        accent: 'indigo',
        items: [
          { name: 'Java (OOP)', tag: 'Sem 2 A+' },
          { name: 'Data Structures', tag: 'Basic DSA · A+' },
          { name: 'Python', tag: 'Scripting & Logic' },
          { name: 'DBMS', tag: 'Database Concepts' },
          { name: 'C / C++', tag: 'ADCA Foundation' },
          { name: 'Operating Systems', tag: 'CS Core' },
        ],
      },
      {
        id: 'creative',
        title: 'Content Creation & Editing',
        subtitle: 'End-to-end shooting, editing, visual design & social storytelling',
        accent: 'emerald',
        items: [
          { name: 'Video Shooting', tag: 'Production' },
          { name: 'Video Editing', tag: 'Post-Production' },
          { name: 'Content Creation', tag: 'Reels & Digital' },
          { name: 'Adobe Photoshop', tag: 'DTP & Graphics' },
          { name: 'CorelDraw', tag: 'Vector Design' },
          { name: 'PageMaker & MS Office', tag: 'Documentation' },
        ],
      },
    ],
  },

  certifications: [
    {
      id: 'adca-2024',
      title: 'Advanced Diploma in Computer Application (ADCA)',
      issuer: 'Smart Move Computer Classes, Milan Chowk, Darbhanga',
      credentialMeta: 'MSME Govt. of India Regd. • ISO 9001:2015 Certified',
      period: 'Jun 2023 – May 2024',
      issueDate: '10 Jun 2024',
      badge: '75% • Grade A',
      marksSummary: '675 / 900 Marks',
      category: 'Diploma',
      regNo: 'SMCC/ADCA/06-23/584',
      image: '',
      details: [
        'Project / Assignment: 85/100',
        'MS-Windows: 83/100',
        'Internet: 78/100',
        'Computer Fundamental & MS-Office: 75/100',
        'DTP (PageMaker, CorelDraw, Photoshop): 74/100',
        'HTML: 71/100 • Tally: 70/100 • C/C++: 64/100',
      ],
      modules: [
        { name: 'Computer Fundamental', max: 100, obtained: 75 },
        { name: 'MS-Windows', max: 100, obtained: 83 },
        { name: 'MS-Office (Word, Excel, PowerPoint, Access)', max: 100, obtained: 75 },
        { name: 'Internet', max: 100, obtained: 78 },
        { name: 'Tally', max: 100, obtained: 70 },
        { name: 'DTP (PageMaker, CorelDraw, Photoshop)', max: 100, obtained: 74 },
        { name: 'HTML', max: 100, obtained: 71 },
        { name: 'C / C++', max: 100, obtained: 64 },
        { name: 'Project / Assignment', max: 100, obtained: 85 },
      ],
    },
    {
      id: 'sparkathon-2026',
      title: 'SPARKATHON — SRIJAN 1.0',
      issuer: 'DPG Degree College, Sector-34, Gurugram',
      credentialMeta: 'Certificate of Participation • BCA 3rd Sem',
      period: '30 – 31 Oct 2026',
      issueDate: 'Oct 2026',
      badge: 'Hackathon',
      marksSummary: '2-Day Tech & Innovation Event',
      category: 'Hackathon',
      regNo: 'SRIJAN 1.0 • DPG Degree College',
      image: '',
      details: [
        'Participated in SPARKATHON under SRIJAN 1.0 at DPG Degree College',
        'Collaborated on rapid problem solving and technical presentation',
      ],
      modules: [],
    },
    /*
     * ADD NEW CERTIFICATE HERE:
     * {
     *   id: 'cert-id',
     *   title: 'Certificate Name',
     *   issuer: 'Organization',
     *   credentialMeta: 'Verified / Online',
     *   period: 'Month Year',
     *   issueDate: 'Date',
     *   badge: 'Completed',
     *   marksSummary: 'Details',
     *   category: 'Course',
     *   details: ['Key takeaway 1', 'Key takeaway 2'],
     * },
     */
  ],

  projects: [
    {
      id: 'kharchsetu', title: 'KharchSetu', category: 'web', categoryLabel: 'Personal Finance', status: 'Project', year: '2026',
      summary: 'A personal finance project focused on tracking and organizing everyday expenses.',
      tech: ['Web Development', 'JavaScript'], links: [{ label: 'GitHub Repo', url: 'https://github.com/subhash22158/KharchSetu', primary: true }],
    },
    {
      id: 'scamshieldai', title: 'ScamShieldAI', category: 'web', categoryLabel: 'AI & Security', status: 'Project', year: '2026',
      summary: 'An AI focused project exploring ways to identify and guard against online scams.',
      tech: ['AI', 'Web Development'], links: [{ label: 'GitHub Repo', url: 'https://github.com/subhash22158/ScamShieldAI', primary: true }],
    },
    {
      id: 'airfarex', title: 'AirFareX', category: 'web', categoryLabel: 'Travel Technology', status: 'Project', year: '2026',
      summary: 'A travel focused web project centered on air fare discovery and comparison.',
      tech: ['Web Development', 'JavaScript'], links: [{ label: 'GitHub Repo', url: 'https://github.com/subhash22158/AirFareX', primary: true }],
    },
    {
      id: 'modular-3d-portfolio',
      title: 'Interactive 3D Personal Portfolio',
      category: 'web',
      categoryLabel: 'Web Development',
      status: 'Live Code',
      year: '2026',
      summary:
        'A modular, data-driven 3D portfolio built with Three.js and native ES modules. Engineered with a single central data file so new semesters, CGPA calculations, certificates, and projects update automatically.',
      tech: ['Three.js', 'JavaScript', 'CSS3', 'HTML5', 'Git'],
      links: [
        {
          label: 'GitHub Repo',
          url: 'https://github.com/subhash22158/Subhash-portfolio',
          primary: true,
        },
      ],
    },
    {
      id: 'sparkathon-srijan',
      title: 'SPARKATHON Build @ SRIJAN 1.0',
      category: 'web',
      categoryLabel: 'Hackathon',
      status: 'DPG College',
      year: '2026',
      summary:
        'Built and pitched during the 2-day SPARKATHON innovation sprint at DPG Degree College (30–31 Oct 2026), applying problem-solving, web technologies, and rapid prototyping.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'Problem Solving'],
      links: [
        {
          label: 'GitHub Profile',
          url: 'https://github.com/subhash22158',
          primary: false,
        },
      ],
    },
    {
      id: 'adca-capstone',
      title: 'ADCA Software & DTP Capstone',
      category: 'web',
      categoryLabel: 'Academic Capstone',
      status: 'Scored 85/100',
      year: '2024',
      summary:
        'Completed as the final practical evaluation for the 1-year ADCA diploma, combining foundational C/C++ logic, structured HTML pages, and desktop publishing assets in Photoshop & CorelDraw.',
      tech: ['HTML', 'C / C++', 'Photoshop', 'CorelDraw'],
      links: [],
    },
    {
      id: 'content-editing-reel',
      title: 'Content Creation & Video Editing Showcase',
      category: 'creative',
      categoryLabel: 'Content & Video',
      status: 'Ongoing',
      year: '2025–2026',
      summary:
        'End-to-end visual content workflow covering concept planning, camera shooting, pacing, transitions, color polish, and audio sync for short-form reels and creator edits.',
      tech: ['Video Shooting', 'Video Editing', 'Storytelling', 'Photoshop'],
      links: [
        {
          label: 'Instagram (@its_subhash__45)',
          url: 'https://www.instagram.com/its_subhash__45',
          primary: true,
        },
      ],
    },
    /*
     * ADD NEW PROJECT OR REEL HERE:
     * {
     *   id: 'my-new-project',
     *   title: 'Project Title',
     *   category: 'web', // 'web' or 'creative'
     *   categoryLabel: 'Full Stack App',
     *   status: 'Completed',
     *   year: '2027',
     *   summary: 'Short 2-line description of what you built and the tech used.',
     *   tech: ['Node.js', 'DBMS', 'JavaScript'],
     *   links: [
     *     { label: 'GitHub', url: 'https://github.com/subhash22158/...', primary: true },
     *   ],
     * },
     */
  ],
};
