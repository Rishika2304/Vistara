import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { startInterview, submitAnswer } from '../services/vistaraService.js';
import InterviewSetup from '../components/interview/InterviewSetup.jsx';
import QuestionRunner from '../components/interview/QuestionRunner.jsx';
import RubricFeedbackCard from '../components/interview/RubricFeedbackCard.jsx';

export default function InterviewPage() {
  const location = useLocation();
  const initialCompany = ['Infosys', 'TCS', 'Cognizant'].includes(location.state?.company)
    ? location.state.company
    : 'Infosys';

  const [company, setCompany] = useState(initialCompany);
  const [roundType, setRoundType] = useState('All');
  const [session, setSession] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleStart = async () => {
    setLoading(true);
    setFeedback(null);
    setAnswerText('');
    try {
      const res = await startInterview({ company, role: 'Software Engineer', roundType });
      setSession(res);
      setCurrentIndex(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!session) return;
    setSubmitting(true);
    try {
      const res = await submitAnswer({
        sessionId: session.sessionId,
        question: session.questions[currentIndex],
        answerText
      });
      setFeedback(res);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    setCurrentIndex((prev) => prev + 1);
    setAnswerText('');
    setFeedback(null);
  };

  return (
    <div className="space-y-5">
      <InterviewSetup
        company={company}
        setCompany={setCompany}
        roundType={roundType}
        setRoundType={setRoundType}
        onStart={handleStart}
        loading={loading}
      />

      {session && (
        <>
          <QuestionRunner
            question={session.questions[currentIndex]}
            index={currentIndex}
            total={session.questions.length}
            answerText={answerText}
            setAnswerText={setAnswerText}
            onSubmitAnswer={handleSubmitAnswer}
            onNextQuestion={handleNextQuestion}
            submitting={submitting}
            hasFeedback={Boolean(feedback)}
          />
          <RubricFeedbackCard feedback={feedback} />
        </>
      )}
    </div>
  );
}
