import '@fortawesome/free-regular-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const workExperience = [
  {
    title: "Technology Analyst II",
    company: "Fiserv",
    period: "July 2026 – Present",
    description:
      "Investigate client-reported application issues, including system freezing, by analyzing application logs, troubleshooting potential causes, and identifying software defects. Develop code enhancements and contribute to feature development within the Cleartouch core banking system. Remediate security vulnerabilities through dependency updates and package version upgrades, and develop unit tests and perform manual regression testing to validate application functionality.",
    skills: [
      "C#",
      "VB.NET",
      "Unit Testing",
      "Regression Testing",
      "Debugging",
      "Security Remediation",
      "GitHub Actions"
    ],
  },
  {
    title: "Technology Analyst I",
    company: "Fiserv",
    period: "June 2025 – July 2026",
    description:
      "Supported software development and maintenance of the Premier core banking system. Updated regression tests for inquiry and maintenance programs to validate functionality and ensure accurate data display. Developed a script to automate the migration of application repositories from Jenkins to GitHub, streamlining the CI/CD migration process.",
    skills: [
      "C#",
      "VB.NET",
      "Regression Testing",
      "GitHub",
      "CI/CD",
      "Automation",
    ],
  },
  {
    title: "General Clerk I",
    company: "ITC Federal",
    period: "July 2022 – May 2025",
    description:
      "Supported the Department of Homeland Security and U.S. Citizenship and Immigration Services through federal contract work. Maintained applicant records and database information to improve data accuracy and support reliable information retrieval. Assigned alien registration numbers and assisted coworkers with training and clarification of work processes and standards.",
    skills: [
      "Database Management",
      "Problem-Solving",
      "Collaboration",
      "Training",
      "Data Accuracy",
    ],
  },
];

function Timeline() {
  return (
    <div className="container" id="experience">
      <div className="skills-container">
        <h1>Work Experience</h1>

        <div className="timeline">
          <div className="timeline-line" />

          <div className="timeline-row">
            {workExperience.map((job, index) => (
              <div className="timeline-item" key={index}>
                <div className="work-card">
                  <h3>{job.title}</h3>
                  <p className="company">
                    {job.company} <span>{job.period}</span>
                  </p>

                  <p className="description">{job.description}</p>

                  <div className="flex-chips">
                    {job.skills.map((skill) => (
                      <Chip
                        key={skill}
                        className="chip"
                        label={skill}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;