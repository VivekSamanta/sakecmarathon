import { companyLogos } from "../constants";
import Heading from "./Heading";

const CompanyLogos = ({ className }) => {
  return (
    <div className={`${className} px-8`}>
      <Heading className="text-center" title="Sponsors" />
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {companyLogos.map((logo, index) => (
          <li key={index} className="flex items-center justify-center">
            <img
              src={logo}
              alt={`Sponsor ${index + 1}`}
              className="max-w-[120px] sm:max-w-[140px] md:max-w-[150px] lg:max-w-[200px]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompanyLogos;
