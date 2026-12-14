/**
 * Dynamically computes cumulative BCA metrics from `bcaProgram.semesters`.
 * Whenever a new semester is added in `src/data/portfolioData.js`, CGPA,
 * progress percentage, credit totals, and SGPA delta update automatically.
 */
export function calculateAcademicStats(bcaProgram) {
  const semesters = Array.isArray(bcaProgram?.semesters)
    ? [...bcaProgram.semesters].sort((a, b) => a.semesterNumber - b.semesterNumber)
    : [];

  const totalSemesters = Number(bcaProgram?.totalSemesters) || 6;
  const completedSemesters = semesters.length;

  let totalCredits = 0;
  let totalCreditPoints = 0;
  let totalMarksObtained = 0;
  let totalMaxMarks = 0;

  for (const sem of semesters) {
    const credits = Number(sem.credits) || 0;
    const creditPoints =
      typeof sem.creditPoints === 'number'
        ? sem.creditPoints
        : (Number(sem.sgpa) || 0) * credits;

    totalCredits += credits;
    totalCreditPoints += creditPoints;
    totalMarksObtained += Number(sem.marksObtained) || 0;
    totalMaxMarks += Number(sem.maxMarks) || 0;
  }

  const cgpa = totalCredits > 0 ? Number((totalCreditPoints / totalCredits).toFixed(2)) : 0;
  const latestSem = semesters[semesters.length - 1] || null;
  const prevSem = semesters.length >= 2 ? semesters[semesters.length - 2] : null;
  const sgpaDelta =
    latestSem && prevSem
      ? Number((latestSem.sgpa - prevSem.sgpa).toFixed(2))
      : 0;

  const overallPercentage =
    totalMaxMarks > 0
      ? Number(((totalMarksObtained / totalMaxMarks) * 100).toFixed(1))
      : 0;

  const progressPercent = Math.min(
    100,
    Math.round((completedSemesters / totalSemesters) * 100)
  );

  return {
    semesters,
    completedSemesters,
    totalSemesters,
    progressPercent,
    totalCredits,
    totalCreditPoints,
    cgpa: cgpa.toFixed(2),
    latestSgpa: latestSem ? latestSem.sgpa.toFixed(2) : '0.00',
    sgpaDelta,
    totalMarksObtained,
    totalMaxMarks,
    overallPercentage: overallPercentage.toFixed(1),
  };
}
