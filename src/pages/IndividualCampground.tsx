import MapImage from "../Assets/Map.png";
import CampImage from "../Assets/Camp Images/High Quality Images/Mount Ulap.png";
import ChatIcon from "../Assets/Chat Bubble.svg";
import Button from "../components/Button";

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
        <div className="custom-ring space-y-6 p-6 sm:p-10 lg:p-15">
          {/* Review */}
          <div className="border-muted-foreground space-y-5 border-b pb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-bold text-xl font-bold text-black">
                Adam Jones
              </h2>
              <p className="">13h ago</p>
            </div>

            <p>
              Honestly one of the best experiences ever, took us a while to
              figure out how to get there but it was amazing!
            </p>
          </div>

          {/* Review */}
          <div className="border-muted-foreground space-y-5 border-b pb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-bold text-xl font-bold text-black">
                Adam Jones
              </h2>
              <p className="">13h ago</p>
            </div>

            <p>
              Honestly one of the best experiences ever, took us a while to
              figure out how to get there but it was amazing!
            </p>
          </div>

          {/* Review */}
          <div className="border-muted-foreground space-y-5 border-b pb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-bold text-xl font-bold text-black">
                Adam Jones
              </h2>
              <p className="">13h ago</p>
            </div>

            <p>
              Honestly one of the best experiences ever, took us a while to
              figure out how to get there but it was amazing!
            </p>
          </div>

          <Button className="mr-auto flex items-center gap-4 lg:mr-0 lg:ml-auto">
            <img src={ChatIcon} alt="Map" />
            Leave a Review
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IndividualCampground;
