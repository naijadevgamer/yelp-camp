import Logo from "../Assets/Logo.svg";
import HeroImage from "../Assets/Hero Image.jpg";
import HeroImageSmall from "../Assets/Hero Image (Tablet and Mobile).jpg";
import Checkmark from "../Assets/Checkmark.svg";
import Airbnb from "../Assets/airbnb.svg";
import Booking from "../Assets/booking.svg";
import PlumGuide from "../Assets/Plum Guide.svg";
import Button from "../components/Button";

const FEATURES = [
  "Add your own camp suggestions.",
  "Leave reviews and experiences.",
  "See locations for all camps.",
];

const LandingPage = () => {
  return (
    <section className="bg-primary flex min-h-screen flex-col text-black lg:flex-row">
      {/* Header for Tab Mobile  */}
      <div className="container flex h-30 items-center lg:hidden">
        <img src={Logo} alt="Logo" />
      </div>

      {/* Left Side Destop/Top Tab Mobile  */}
      <div className="order-2 container w-full py-12 lg:order-1 min-[100rem]:min-h-full">
        <div className="flex flex-col justify-center lg:mx-auto lg:max-w-xl min-[100rem]:h-full">
          {/* Header for big screen  */}
          <div className="hidden lg:block">
            <img src={Logo} alt="Logo" className="mb-35" />
          </div>

          {/* Contents */}
          <div className="space-y-5 text-lg font-medium text-neutral-600 sm:text-xl min-[100rem]:my-auto">
            <h1 className="text-4xl font-bold text-black sm:text-5xl md:text-6xl">
              Explore the best camps on Earth.
            </h1>
            <p>
              YelpCamp is a curated list of the best camping spots on Earth.
              Unfiltered and unbiased reviews.
            </p>

            {/* Features  */}
            <div className="space-y-4">
              {FEATURES.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <img
                    src={Checkmark}
                    alt="Checkmark icon"
                    className="h-6 w-6"
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Button  */}
            <div className="mt-7">
              <Button onClick={() => alert("Explore Camps clicked!")}>
                View Campgrounds
              </Button>
            </div>

            {/* Partners  */}
            <div className="mt-10 space-y-4">
              <p>Partnered with:</p>
              <div className="flex flex-wrap items-center gap-5">
                <img src={Airbnb} alt="Airbnb logo" />
                <img src={Booking} alt="Booking logo" />
                <img src={PlumGuide} alt="Plum Guide logo" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side Image Desktop*/}
      <img
        className="order-1 hidden bg-center object-cover lg:inline-block lg:h-auto lg:w-[50vw] xl:w-auto min-[100rem]:w-full"
        src={HeroImage}
        // srcSet={`${HeroImageSmall} 1000w, ${HeroImage} 1200w`}
        sizes="(max-width: 600px) 600px, 1200px"
        alt="Hero Image"
        loading="eager"
      />

      {/*  Top Image Tab Mobile  */}
      <img
        className="order-1 bg-center object-cover lg:hidden lg:h-auto lg:w-[50vw] xl:w-auto"
        src={HeroImageSmall}
        // srcSet={`${HeroImageSmall} 1000w, ${HeroImage} 1200w`}
        sizes="(max-width: 600px) 600px, 1200px"
        alt="Hero Image"
        loading="eager"
      />
    </section>
  );
};

export default LandingPage;
