import React from 'react';
import { Send, ChevronRight } from 'lucide-react';

export default function QuestionRunner({
  question,
  index,
  total,
  answerText,
  setAnswerText,
  onSubmitAnswer,
  onNextQuestion,
  submitting,
  hasFeedback
}) {
  if (!question) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-teal-50 px-2.5 py-1 font-mono-num text-xs font-semibold text-teal-800">
            Question {index + 1} of {total}
          </span>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {question.type} · {question.topic}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm font-medium leading-relaxed text-slate-900">{question.question}</p>

      <textarea
        rows={5}
        value={answerText}
        onChange={(e) => setAnswerText(e.target.value)}
        placeholder="Structure your answer clearly: define the concept, explain how it works, and give a brief example..."
        className="mt-4 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 focus:border-teal-600 focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-slate-400">
          Tip: Include concrete examples and trade-offs for higher rubric depth scores.
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSubmitAnswer}
            disabled={submitting || !answerText.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? 'Evaluating on Rubric...' : 'Submit for Rubric Grading'}
          </button>

          {hasFeedback && index + 1 < total && (
            <button
              type="button"
              onClick={onNextQuestion}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Next Question
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
