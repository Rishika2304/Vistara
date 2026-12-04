# Vistara match score specification (v1)

Final score = 0.40 x SkillsCoverage + 0.35 x TextSimilarity + 0.25 x KeywordSectionCoverage

Each part is 0 to 100. The final score is rounded to a whole number.
Fit levels: 75 and above = strong, 60 to 74 = moderate, below 60 = weak.

## 1. SkillsCoverage (40%)
- Required skills: skills from data/skills.json found in the job description (any synonym counts).
- Matched: required skills also found in the resume.
- SkillsCoverage = 100 x matched / required.
- If no required skills are found, use 0 and tell the student the job description is too generic.

## 2. TextSimilarity (35%)
- TF-IDF vectors of the resume and job description, after lowercasing and removing stop words.
- Cosine similarity c is between 0 and 1.
- TextSimilarity = min(100, 100 x c / k). Starting value k = 0.5. Nupur calibrates k using the evaluation pairs.

## 3. KeywordSectionCoverage (25%)
- 75% keyword coverage (top 25 job description words found in the resume) plus 25% section coverage
  (Education, Skills, Projects, Experience present). Implemented by KeywordCoverageService.

## Validation
Test on 20 to 30 resume and job description pairs rated by seniors. Report the rank correlation
(Spearman) between our score and the human ratings, and list the pairs where we disagree most.
Weights and k are starting values and may change after this study.