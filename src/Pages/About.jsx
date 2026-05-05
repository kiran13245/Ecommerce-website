 
import StatsCardExported from "../components/About/StatsCard.jsx";
import Services from "../components/common/components/Services.jsx";
import ActiveLastBreadcrumb from "../components/common/components/Link.jsx";
const About = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-start mt-20">
        <div className="md:mx-40">
          <ActiveLastBreadcrumb
            path="Home/About"
          />
        </div>

        <div className="flex justify-center w-full md:mt-10 mx-auto my-24 md:mb-36 ">
          <div className="flex flex-col gap-10 items-center md:items-start justify-center mx-8 md:mx-40">
            <h1 className="text-5xl font-bold font-inter">
              Our Story
            </h1>
            <p className="text-base text-center md:text-start">
              Launched in 2026, Exclusive is online shopping marketplace with an active presence in India. Supported by a wide range of tailored marketing, data and service solutions, Exclusive has 10,500+ sellers and 300 categories representing 24M products across all categories.
            </p>
            <p className="text-base text-center md:text-start">
              Exclusive has more than 1 Million happy customers and 10,000+ sellers when it comes to different categories of products to choose from and with every passing day the assortment keeps growing.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-8">
        <StatsCardExported />
      </div>

      <Services />
    </>
  );
};
export default About;
