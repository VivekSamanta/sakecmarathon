import { check2 } from "../assets";
import { pricing } from "../constants";
import Button from "./Button";

const PricingList = () => {
  return (
    <div className="font-poppins flex gap-[1rem] max-lg:flex-wrap">
      {pricing.map((item) => (
        <div
          key={item.id}
          className="max-lg:w-full lg:w-[30rem] h-full lg:h-[60rem] px-6 py-8 max-sm:mx-8 max-sm:mt-8 bg-white border border-n-6 rounded-[2rem] z-50"
        >
          <h4 className="h4 mb-4 max-sm:text-[1.8rem]">{item.title}</h4>

          <p className="body-2 min-h-[2rem] mb-3 text-n-5">
            {item.description}
          </p>

          <div className="flex items-center h-[4.5rem] mb-6">
            {item.price && (
              <>
                <div className="h3">Rs.</div>
                <div className="text-[3.5rem] max-sm:text-[2.5rem] leading-none font-bold text-1">
                  {item.price}
                </div>
                <div className="h3">onwards</div>
              </>
            )}
          </div>

          <a
            href="https://www.townscript.com/e/sakec-marathon-2025-223303"
            target="blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full mb-6 text-sm">Register Now</Button>
          </a>

          <ul>
            {item.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start py-4 lg:py-5 border-t border-n-6"
              >
                <img
                  src={check2}
                  width={24}
                  height={24}
                  alt="Check"
                  className="bg-1 h-[24px] rounded-md"
                />
                <p className="body-2 ml-4">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PricingList;
