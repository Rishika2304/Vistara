import { ENV } from '../config/env.js';
import { apiRequest, setSessionAuth } from './apiClient.js';
import {
  COMPANY_QUESTION_BANK,
  INITIAL_RANKED_DRIVES,
  INITIAL_RESUME,
  MOCK_DASHBOARD,
  MOCK_USER,
} from './mockData.js';

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock-only scoring helper. In mock mode the backend doesn't exist, so we
 * synthesize a plausible score from the resume's known skills and the JD text.
 * In real mode this function is never called — Spring Boot computes the score
 * from { resumeId, jdText } as documented on slide 6.
 */
function computeScoreFromText(resumeSkills, jdText, company, role, ctc) {
  const lowerJd = jdText.toLowerCase();
  const catalog = [
    'Java',
    'Spring Boot',
    'React.js',
    'JavaScript',
    'Python',
    'SQL',
    'MySQL',
    'REST APIs',
    'Data Structures & Algorithms',
    'Git & GitHub',
    'Docker',
    'AWS',
    'System Design',
    'JUnit',
    'Microservices',
  ];

  const jdRequired = catalog.filter((skill) =>
    lowerJd.includes(skill.toLowerCase().split(' ')[0])
  );
  const effectiveRequired =
    jdRequired.length > 0 ? jdRequired : ['Java', 'SQL', 'REST APIs', 'Docker', 'System Design'];

  const matchedSkills = effectiveRequired.filter((req) =>
    resumeSkills.some((rs) => rs.toLowerCase().includes(req.toLowerCase().split(' ')[0]))
  );
  const missingSkills = effectiveRequired.filter((req) => !matchedSkills.includes(req));

  const skillsCoverage = Math.round((matchedSkills.length / effectiveRequired.length) * 100);
  const semanticSimilarity = Math.min(95, Math.max(48, skillsCoverage - 4 + (jdText.length % 11)));
  const keywordSectionCoverage = Math.min(94, Math.max(45, skillsCoverage - 8 + (jdText.length % 9)));
  const totalScore = Math.round(
    skillsCoverage * 0.4 + semanticSimilarity * 0.35 + keywordSectionCoverage * 0.25
  );

  return {
    driveId: Date.now() + Math.floor(Math.random() * 1000),
    company: company || 'Target Drive',
    role: role || 'Software Engineer Trainee',
    ctc: ctc || '6.5 LPA',
    deadline: '05 Dec 2026',
    totalScore,
    breakdown: {
      skillsCoverage,
      semanticSimilarity,
      keywordSectionCoverage,
    },
    matchedSkills,
    missingSkills,
    jdSnippet: jdText.slice(0, 180) + (jdText.length > 180 ? '...' : ''),
  };
}

export async function loginUser({ email, password }) {
  if (ENV.USE_MOCK) {
    await delay(300);
    if (!email || !password) {
      throw new Error('Please enter both email/roll number and password.');
    }
    const user = { ...MOCK_USER, email };
    setSessionAuth('mock-jwt-token-vistara', user);
    return { token: 'mock-jwt-token-vistara', user };
  }

  const res = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setSessionAuth(res.token, res.user);
  return res;
}

/**
 * Uploads the resume and returns a normalized object whose `resumeId`
 * is ALWAYS present. Callers pass this resumeId to analyzeMatch.
 */
export async function uploadResume({ file, rawText }) {
  if (ENV.USE_MOCK) {
    await delay(450);
    if (file) {
      return {
        ...INITIAL_RESUME,
        resumeId: INITIAL_RESUME.resumeId,
        fileName: file.name,
        uploadedAt: 'Just now',
      };
    }
    if (rawText && rawText.trim().length >= 30) {
      const detected = ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Python', 'C++', 'SQL', 'Git', 'DSA'].filter(
        (s) => rawText.toLowerCase().includes(s.toLowerCase())
      );
      return {
        resumeId: Date.now(),
        fileName: 'Pasted_Resume_Text.txt',
        uploadedAt: 'Just now',
        extractedSkills: detected.length > 0 ? detected : ['Java', 'SQL', 'Problem Solving'],
        summary: rawText.trim().slice(0, 180) + '...',
      };
    }
    throw new Error('Upload a valid PDF resume or paste at least 30 characters of resume text.');
  }

  if (file) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiRequest('/resume/upload', { method: 'POST', body: formData });
    return res; // { resumeId, parsedText, extractedSkills, ... } from Spring Boot
  }

  return apiRequest('/resume/upload', {
    method: 'POST',
    body: JSON.stringify({ rawText }),
  });
}

/**
 * Match analysis.
 *
 * Contract (slide 6): POST /analysis/match with { resumeId, jdText }.
 * The backend derives the resume's skills from the stored resumeId —
 * the client never sends computed skills.
 *
 * In mock mode we synthesize the score locally, because there is no
 * backend to ask. The resume's skills are supplied by the caller for the
 * mock path only (see MatchRankPage: it passes the loaded resume).
 */
export async function analyzeMatch({ resumeId, jdText, company, role, ctc, resumeSkills }) {
  if (ENV.USE_MOCK) {
    await delay(400);
    return computeScoreFromText(resumeSkills || [], jdText, company, role, ctc);
  }
  return apiRequest('/analysis/match', {
    method: 'POST',
    body: JSON.stringify({ resumeId, jdText }),
  });
}

export async function rankDrives(drives) {
  if (ENV.USE_MOCK) {
    await delay(200);
    return [...drives].sort((a, b) => b.totalScore - a.totalScore);
  }
  return apiRequest('/analysis/rank', {
    method: 'POST',
    body: JSON.stringify({ drives }),
  });
}

export async function getCompanyQuestions(companyName) {
  if (ENV.USE_MOCK) {
    await delay(250);
    return COMPANY_QUESTION_BANK[companyName] || COMPANY_QUESTION_BANK.Infosys;
  }
  return apiRequest(`/questions/company/${encodeURIComponent(companyName)}`);
}

export async function startInterview({ company, role, roundType }) {
  if (ENV.USE_MOCK) {
    await delay(300);
    const baseQuestions = COMPANY_QUESTION_BANK[company] || COMPANY_QUESTION_BANK.Infosys;
    const filtered =
      roundType === 'All'
        ? baseQuestions
        : baseQuestions.filter((q) => q.type.toLowerCase() === roundType.toLowerCase());
    return {
      sessionId: `SES-${Date.now()}`,
      company,
      role,
      questions: filtered.length > 0 ? filtered : baseQuestions,
    };
  }
  return apiRequest('/interview/start', {
    method: 'POST',
    body: JSON.stringify({ company, role, roundType }),
  });
}

export async function submitAnswer({ sessionId, question, answerText }) {
  if (ENV.USE_MOCK) {
    await delay(500);
    const words = answerText.trim().split(/\s+/).filter(Boolean).length;
    const base = words >= 35 ? 8.2 : words >= 18 ? 7.0 : 5.2;

    return {
      sessionId,
      overallScore: base,
      rubric: {
        correctness: Math.min(10, Number((base + 0.4).toFixed(1))),
        completeness: Math.min(10, Number((base - 0.3).toFixed(1))),
        clarity: Math.min(10, Number((base + 0.2).toFixed(1))),
        examplesAndDepth: Math.min(10, Number((base - 0.5).toFixed(1))),
      },
      missingConcepts:
        words >= 35
          ? ['Mention time/space trade-offs explicitly', 'Include one production edge case']
          : [
              'Give a concrete real-world or project example',
              'Explain internal working step-by-step',
              'State complexity/trade-offs',
            ],
      improvedSampleAnswer:
        'A strong response defines the core mechanism clearly first, contrasts it with the alternative approach, explains internal behavior (such as lifecycle, indexing, or memory trade-offs), and finishes with a concise example from a real project or query.',
    };
  }

  return apiRequest('/interview/answer', {
    method: 'POST',
    body: JSON.stringify({ sessionId, questionId: question.questionId, answerText }),
  });
}

export async function getDashboard() {
  if (ENV.USE_MOCK) {
    await delay(250);
    return MOCK_DASHBOARD;
  }
  return apiRequest('/dashboard');
}

export { INITIAL_RESUME, INITIAL_RANKED_DRIVES };