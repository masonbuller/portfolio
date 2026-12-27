
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCode,
    faScrewdriverWrench,
    faLaptopCode
} from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const programmingLanguages = [
    "C#",
    "VB.NET",
    "SQL",
    "HTML",
    "CSS"
];

const toolsTechnologies = [
    "GitHub",
    "Jenkins",
    "GitHub Actions",
    "Visual Studio",
    "Fortify",
    "Sonatype"
];

const softwareEngineering = [
    "Unit Testing",
    "Regression Testing",
    "Debugging",
    "Log Analysis",
    "Troubleshooting",
    "CI/CD",
    "Dependency Management",
    "Security Vulnerability Remediation"
];

function Expertise() {
    return (
        <div className="container" id="skills">
            <div className="skills-container">
                <h1>Skills</h1>

                <div className="skills-grid">
                    <div className="skill">
                        <FontAwesomeIcon icon={faCode} size="3x"/>
                        <h3>Programming Languages</h3>
                        <div className="flex-chips">
                            {programmingLanguages.map((label) => (
                                <Chip key={label} className="chip" label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="skill">
                        <FontAwesomeIcon icon={faScrewdriverWrench} size="3x"/>
                        <h3>Tools & Technologies</h3>
                        <div className="flex-chips">
                            {toolsTechnologies.map((label) => (
                                <Chip key={label} className="chip" label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="skill">
                        <FontAwesomeIcon icon={faLaptopCode} size="3x"/>
                        <h3>Software Engineering</h3>
                        <div className="flex-chips">
                            {softwareEngineering.map((label) => (
                                <Chip key={label} className="chip" label={label} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Expertise;