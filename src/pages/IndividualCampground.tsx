import CampImage from "../Assets/Camp Images/High Quality Images/Mount Ulap.png";
import MapImage from "../Assets/Map.png";
import CampgroundReviews from "../components/Individual-campground/Reviews";

const IndividualCampground = () => {
  return (
    <div className="container flex flex-col-reverse items-start gap-10 py-10 text-lg font-medium lg:flex-row">
      {/* Map */}
      <div className="custom-ring top-10 w-full flex-[0.3] p-6 sm:p-10 lg:sticky lg:w-auto lg:p-15">
        <img src={MapImage} alt="Map" className="mx-auto block w-full" />
      </div>

      {/* Description and Reviews */}
      <div className="flex-[0.7] space-y-10">
        {/* Description */}
        <div className="custom-ring space-y-5 p-6 sm:p-10 lg:p-15">
          <img src={CampImage} alt="Map" className="block w-full" />

          <div className="flex items-center justify-between">
            <h2 className="text-bold text-2xl font-bold text-black">
              Mount Ulap
            </h2>
            <p className="text-black">$104.99/night</p>
          </div>

          <p>
            Mount Ulap is a 7.7 kilometer moderately trafficked point-to-point
            trail located near Tuba, Benguet, Philipphines that offers the
            chance to see wildlife and is rated as moderate. The trail is
            primarily used for hiking.
          </p>

          <p className="italic">Submitted by Andrew Mike</p>
        </div>

        {/* Reviews */}
        <CampgroundReviews />
      </div>
    </div>
  );
};

export default IndividualCampground;
