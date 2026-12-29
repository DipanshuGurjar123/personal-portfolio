import { FiCalendar, FiMapPin } from "react-icons/fi";
import Section from "../components/Section";

const Education = () => (
  <Section id="education" label="My academic journey" title="My Education" intro="My educational background and academic journey.">
    <div className="border-l-2 border-accent pl-6 sm:pl-8">
      <p className="text-accent text-sm font-medium">Undergraduate Degree</p>
      <h3 className="text-2xl font-bold mt-1">B.Tech - CSE</h3>
      <p className="text-lg mt-2">Swami Vivekanand College of Engineering</p>
      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-text/65">
        <li>3rd Year</li>
        <li className="flex items-center gap-2"><FiCalendar className="text-accent" /> Expected Graduation: 2028</li>
        <li className="flex items-center gap-2"><FiMapPin className="text-accent" /> Indore, Madhya Pradesh</li>
      </ul>
    </div>
  </Section>
);

export default Education;
