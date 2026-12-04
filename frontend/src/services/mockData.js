export const MOCK_USER = {
  id: 1,
  name: 'Divya Mani Tiwari',
  rollNo: '2315000771',
  email: 'divyamanitiwari01@gmail.com',
  branch: 'B.Tech CSE (2023–2027)',
  university: 'GLA University'
};

export const INITIAL_RESUME = {
  resumeId: 101,
  fileName: 'Divya_Mani_Tiwari_Resume.pdf',
  uploadedAt: '2026-11-24 20:15',
  extractedSkills: [
    'Java',
    'Spring Boot',
    'React.js',
    'JavaScript',
    'SQL',
    'MySQL',
    'Data Structures & Algorithms',
    'Git & GitHub',
    'REST APIs',
    'HTML5 & CSS3'
  ],
  summary:
    'B.Tech CSE undergraduate experienced in Java, Spring Boot REST APIs, React.js frontends, MySQL schema design, and algorithmic problem-solving.'
};

export const INITIAL_RANKED_DRIVES = [
  {
    driveId: 1,
    company: 'Infosys',
    role: 'Specialist Programmer (Full-Stack)',
    ctc: '9.5 LPA',
    deadline: '28 Nov 2026',
    totalScore: 81,
    breakdown: {
      skillsCoverage: 85,
      semanticSimilarity: 80,
      keywordSectionCoverage: 76
    },
    matchedSkills: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'MySQL', 'Data Structures & Algorithms'],
    missingSkills: ['Docker', 'Unit Testing (JUnit)'],
    jdSnippet:
      'Seeking CS graduates strong in DSA, Java/Spring Boot microservices, React frontends, relational databases (MySQL), and automated testing.'
  },
  {
    driveId: 2,
    company: 'TCS',
    role: 'TCS Digital — Software Engineer',
    ctc: '7.0 LPA',
    deadline: '30 Nov 2026',
    totalScore: 72,
    breakdown: {
      skillsCoverage: 80,
      semanticSimilarity: 70,
      keywordSectionCoverage: 60
    },
    matchedSkills: ['Java', 'SQL', 'JavaScript', 'Git & GitHub', 'Data Structures & Algorithms'],
    missingSkills: ['Cloud Basics (AWS/Azure)', 'System Design', 'Agile CI/CD'],
    jdSnippet:
      'Looking for developers proficient in core Java or Python, SQL queries, web development fundamentals, and cloud-ready application design.'
  },
  {
    driveId: 3,
    company: 'Cognizant',
    role: 'GenC Next — Cloud & Backend Engineer',
    ctc: '6.75 LPA',
    deadline: '03 Dec 2026',
    totalScore: 63,
    breakdown: {
      skillsCoverage: 65,
      semanticSimilarity: 64,
      keywordSectionCoverage: 58
    },
    matchedSkills: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    missingSkills: ['Kubernetes', 'AWS EC2/S3', 'Kafka', 'Microservices Security'],
    jdSnippet:
      'Build scalable backend services using Java Spring Boot, relational databases, AWS cloud deployments, and containerized workflows.'
  }
];

export const COMPANY_QUESTION_BANK = {
  Infosys: [
    {
      questionId: 'INF-1',
      type: 'Technical',
      topic: 'Spring Boot & REST',
      question:
        'How does Spring Boot handle dependency injection, and why is constructor injection preferred over field injection?'
    },
    {
      questionId: 'INF-2',
      type: 'Technical',
      topic: 'MySQL & Indexing',
      question:
        'Explain how a B-Tree index speeds up SELECT queries in MySQL and when adding too many indexes hurts performance.'
    },
    {
      questionId: 'INF-3',
      type: 'HR',
      topic: 'Behavioral',
      question:
        'Describe a project where your team had a tight deadline. How did you divide tasks and verify integration?'
    }
  ],
  TCS: [
    {
      questionId: 'TCS-1',
      type: 'Technical',
      topic: 'Core Java & OOP',
      question:
        'What is the difference between HashMap and ConcurrentHashMap in Java, and how do collisions work internally?'
    },
    {
      questionId: 'TCS-2',
      type: 'Technical',
      topic: 'Data Structures',
      question:
        'How would you detect a cycle in a directed graph, and what is the time and space complexity of your approach?'
    },
    {
      questionId: 'TCS-3',
      type: 'HR',
      topic: 'Adaptability',
      question:
        'If assigned to a tech stack you have not used before on a client project, how would you ramp up in the first two weeks?'
    }
  ],
  Cognizant: [
    {
      questionId: 'CTS-1',
      type: 'Technical',
      topic: 'Databases & Transactions',
      question:
        'Explain ACID properties in MySQL with a practical example of how a transaction prevents partial updates.'
    },
    {
      questionId: 'CTS-2',
      type: 'Technical',
      topic: 'REST & Security',
      question:
        'How does stateless JWT authentication work between a React frontend and a Spring Boot backend?'
    }
  ]
};

export const MOCK_DASHBOARD = {
  kpis: {
    topDriveFit: 81,
    topDriveCompany: 'Infosys (Specialist Programmer)',
    avgInterviewScore: 7.6,
    completedSessions: 6,
    prioritySkillGap: 'Docker & JUnit Testing'
  },
  scoreTrends: [
    { session: 'S1 · TCS', interviewScore: 6.4, matchScore: 68 },
    { session: 'S2 · Wipro', interviewScore: 6.9, matchScore: 70 },
    { session: 'S3 · TCS', interviewScore: 7.3, matchScore: 72 },
    { session: 'S4 · Cognizant', interviewScore: 7.5, matchScore: 63 },
    { session: 'S5 · Infosys', interviewScore: 7.9, matchScore: 81 },
    { session: 'S6 · Infosys', interviewScore: 8.2, matchScore: 81 }
  ],
  strengths: [
    { topic: 'Core Java & OOP', score: 86 },
    { topic: 'REST API Design (Spring Boot)', score: 82 },
    { topic: 'SQL Joins & Schema Normalization', score: 79 }
  ],
  weakTopics: [
    { topic: 'Containerization (Docker Basics)', score: 45 },
    { topic: 'Unit Testing (JUnit / Mockito)', score: 52 },
    { topic: 'System Design Trade-offs', score: 58 }
  ],
  skillsToLearn: ['Docker & Compose', 'JUnit 5 + Mockito', 'AWS Core Services (EC2, RDS)', 'JWT Security Filters'],
  projectIdeas: [
    {
      title: 'Containerize Vistara with Docker Compose',
      reason: 'Closes the Docker skill gap while packaging React, Spring Boot, and MySQL cleanly for deployment.'
    },
    {
      title: 'Add JUnit Integration Tests to Match Engine',
      reason: 'Demonstrates automated verification of the 40/35/25 weighted scoring formula during interviews.'
    }
  ],
  learningResources: [
    { title: 'Spring Boot Official Guides — Building REST Services', tag: 'Backend' },
    { title: 'MySQL Indexing & EXPLAIN Query Plan Handbook', tag: 'Database' },
    { title: 'Docker Getting Started for Java & React Apps', tag: 'DevOps' }
  ]
};
