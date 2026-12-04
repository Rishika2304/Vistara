import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Inbox } from 'lucide-react';
import {
  INITIAL_RESUME,
  INITIAL_RANKED_DRIVES,
  uploadResume,
  analyzeMatch,
  rankDrives,
} from '../services/vistaraService.js';
import ResumeUploadCard from '../components/resume/ResumeUploadCard.jsx';
import JdInputCard from '../components/resume/JdInputCard.jsx';
import RankedDrivesTable from '../components/resume/RankedDrivesTable.jsx';
import MatchBreakdownCard from '../components/resume/MatchBreakdownCard.jsx';

function EmptyDrivesState() {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-12 text-center">
      <Inbox className="h-6 w-6 text-ink-faint" />
      <p className="mt-3 font-serif text-lg text-ink">No drives ranked yet</p>
      <p className="mt-1 max-w-xs text-xs text-ink-soft">
        Add a drive with the form on the left to see how your resume compares — the drives you
        match best will appear here.
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-[11px] text-ink-faint">
        <ArrowRight className="h-3 w-3 rotate-180" /> Add a drive
      </span>
    </div>
  );
}

export default function MatchRankPage() {
  const navigate = useNavigate();
  const [resume, setResume] = useState(INITIAL_RESUME);
  const [drives, setDrives] = useState(INITIAL_RANKED_DRIVES);
  const [selectedDrive, setSelectedDrive] = useState(INITIAL_RANKED_DRIVES[0] ?? null);
  const [uploading, setUploading] = useState(false);
  const [scoring, setScoring] = useState(false);

  const handleUploadResume = async (payload) => {
    setUploading(true);
    try {
      const updated = await uploadResume(payload);
      setResume(updated);
    } finally {
      setUploading(false);
    }
  };

  const handleAddDrive = async (jdPayload) => {
    if (scoring) return; // guard against double-submit
    setScoring(true);
    try {
      // Backend contract: resumeId + jdText.
      // resumeSkills is used only by the mock adapter, which the service
      // decides based on ENV.USE_MOCK. In real mode Spring Boot ignores it.
      const scored = await analyzeMatch({
        resumeId: resume.resumeId,
        jdText: jdPayload.jdText,
        company: jdPayload.company,
        role: jdPayload.role,
        ctc: jdPayload.ctc,
        resumeSkills: resume.extractedSkills,
      });
      const ranked = await rankDrives([scored, ...drives]);
      setDrives(ranked);
      setSelectedDrive(scored);
    } finally {
      setScoring(false);
    }
  };

  const handlePracticeInterview = (drive) => {
    navigate('/interview', { state: { company: drive.company, role: drive.role } });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl text-ink">Resume &amp; drives</h2>
        <p className="mt-1 text-xs text-ink-soft">
          Upload your resume, add a drive, and see which ones you are most likely to clear.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-4">
          <ResumeUploadCard
            resume={resume}
            onUploadResume={handleUploadResume}
            loading={uploading}
          />
          <JdInputCard onAddDrive={handleAddDrive} loading={scoring} />
        </div>

        <div className="space-y-5 xl:col-span-8 self-start">
          {drives.length === 0 ? (
            <EmptyDrivesState />
          ) : (
            <>
              <RankedDrivesTable
                drives={drives}
                selectedDriveId={selectedDrive?.driveId}
                onSelectDrive={setSelectedDrive}
              />
              {selectedDrive ? (
                <MatchBreakdownCard
                  drive={selectedDrive}
                  onPracticeInterview={handlePracticeInterview}
                />
              ) : (
                <div className="card card-pad text-xs text-ink-faint">
                  Select a drive above to see the score breakdown.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}