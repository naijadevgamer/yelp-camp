import Button from "../Button";
import SearchIcon from "../../Assets/Search Icon.svg";

const Dashboard = () => {
  return (
    <section className="container">
      {" "}
      <div className="bg-primay w-full space-y-4 rounded-xs px-6 py-15 sm:px-10 sm:py-20">
        <div className="max-w-md space-y-2">
          <h2 className="text-4xl font-bold text-black">
            Welcome to YelpCamp!
          </h2>
          <p>
            View our hand-picked campgrounds from all over the world, or add
            your own.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="custom-ring flex h-auto max-w-xl items-center gap-4 bg-white px-4 py-4 sm:w-2xs sm:py-0">
            <img src={SearchIcon} alt="Search icon" />
            <input
              type="text"
              name=""
              id=""
              placeholder="Search for camps"
              className="size-full text-inherit outline-0"
            />
          </div>

          <Button>Search</Button>
        </div>

        <p className="cursor-pointer underline">Or add your own campground</p>
      </div>
    </section>
  );
};

export default Dashboard;
