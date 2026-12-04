import React from 'react';

export default function RankedDrivesTable({ drives, selectedDriveId, onSelectDrive }) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-rule px-5 py-3.5">
        <h2 className="font-serif text-lg text-ink">Drives, ranked</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-ink-faint">
            <tr className="border-b border-rule">
              <th className="px-4 py-2.5 font-medium">#</th>
              <th className="px-4 py-2.5 font-medium">Company</th>
              <th className="px-4 py-2.5 font-medium">CTC</th>
              <th className="px-4 py-2.5 font-medium">Gaps</th>
              <th className="px-4 py-2.5 text-right font-medium">Fit</th>
            </tr>
          </thead>
          <tbody>
            {drives.map((drive, index) => {
              const isSelected = drive.driveId === selectedDriveId;
              return (
                <tr
                  key={drive.driveId}
                  onClick={() => onSelectDrive(drive)}
                  className={`cursor-pointer border-b border-rule last:border-b-0 transition-colors ${
                    isSelected
                      ? 'border-l-2 border-l-accent bg-accent-soft/40'
                      : 'border-l-2 border-l-transparent hover:bg-paper/60'
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-ink-faint tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{drive.company}</p>
                    <p className="text-[11px] text-ink-faint">{drive.role}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-ink-soft tabular-nums">{drive.ctc}</td>
                  <td className="px-4 py-3 font-mono text-ink-soft tabular-nums">
                    {drive.missingSkills.length}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-serif text-lg text-ink tabular-nums">
                      {drive.totalScore}
                      <span className="ml-0.5 font-sans text-[10px] text-ink-faint">%</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}