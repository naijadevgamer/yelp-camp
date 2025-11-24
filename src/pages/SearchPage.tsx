import Dashboard from "../components/SearchPage/Dashboard";
import MountUlap from "../Assets/Camp Images/High Quality Images/Mount Ulap.png";

const SearchPage = () => {
  return (
    <main className="space-y-20 text-lg font-semibold">
      {/* Search dashboard: */}
      <Dashboard />

      {/* Camp listings */}
      <section className="container">
        {/* card  */}
        <div className="custom-ring flex w-2xs flex-col p-4">
          <img src={MountUlap} alt="Camp image" />
          {/* name  */}
          <h3 className="my-4 font-bold text-black">Mount Ulap</h3>

          <p className="mb-6">
            One of the most famous hikes in Benguet is Mt Ulap in Itogon.
          </p>

          <button className="custom-ring mt-auto py-4 font-bold text-black transition hover:bg-black hover:text-white">
            View campground
          </button>
        </div>
      </section>
    </main>
  );
};

export default SearchPage;
