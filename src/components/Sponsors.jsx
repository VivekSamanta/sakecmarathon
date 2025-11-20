import Section from "./Section";
import CompanyLogos from "./CompanyLogos";

const Sponsors = () => {
  return (
    <Section className="overflow-hidden bg-5 rounded-3xl" id="sponsors">
      <CompanyLogos className="relative z-10 mt-20 lg:block" />
    </Section>
  );
};

export default Sponsors;
