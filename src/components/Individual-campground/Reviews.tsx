import Button from "../Button";
import ChatIcon from "../../Assets/Chat Bubble.svg";

const CampgroundReviews = () => {
  return (
    <div>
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
            Honestly one of the best experiences ever, took us a while to figure
            out how to get there but it was amazing!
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
            Honestly one of the best experiences ever, took us a while to figure
            out how to get there but it was amazing!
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
            Honestly one of the best experiences ever, took us a while to figure
            out how to get there but it was amazing!
          </p>
        </div>

        <Button className="mr-auto flex items-center gap-4 lg:mr-0 lg:ml-auto">
          <img src={ChatIcon} alt="Map" />
          Leave a Review
        </Button>
      </div>
    </div>
  );
};

export default CampgroundReviews;
