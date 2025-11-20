import Logo from "./Assets/Logo.svg";
import HeroImage from "./Assets/Hero Image.jpg";
import HeroImageSmall from "./Assets/Hero Image (Tablet and Mobile).jpg";
import Checkmark from "./Assets/Checkmark.svg";
import Button from "./components/Button";
import Airbnb from "./Assets/airbnb.svg";
import Booking from "./Assets/booking.svg";
import PlumGuide from "./Assets/Plum Guide.svg";

const FEATURES = [
  "Add your own camp suggestions.",
  "Leave reviews and experiences.",
  "See locations for all camps.",
];

const App = () => {
  return (
    <section className="bg-primay flex text-black">
      <div className="w-full py-10">
        <div className="mx-auto flex max-w-lg flex-col justify-center">
          {/* Logo  */}
          <div>
            <img src={Logo} alt="Logo" className="mb-35" />
          </div>

          {/* Contents */}
          <div className="space-y-5 text-xl font-medium text-neutral-600">
            <h1 className="text-6xl font-bold text-black">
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
              <div className="flex items-center gap-5">
                <img src={Airbnb} alt="Airbnb logo" />
                <img src={Booking} alt="Booking logo" />
                <img src={PlumGuide} alt="Plum Guide logo" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image  */}
      <img
        className=""
        src={HeroImage}
        srcSet={`${HeroImageSmall} 600w, ${HeroImage} 1200w`}
        sizes="(max-width: 600px) 600px, 1200px"
        alt="Hero Image"
        loading="eager"
      />
    </section>
  );
};

export default App;
