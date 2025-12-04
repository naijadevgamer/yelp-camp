import Acknowledgement from "./components/layout/Acknowledgement";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FormItem from "./components/form/FormItem";
import Button from "./components/Button";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Coded by: */}
      <Acknowledgement />

      {/* Header */}
      <Header />

      {/* Main */}

      <main className="container my-12 text-xl font-medium">
        <div className="mx-auto max-w-xl">
          <h2 className="custom-form-head">Add new campground</h2>
          <form className="space-y-6">
            <FormItem
              label={"Campground Name"}
              error={false}
              name="campground-name"
            />
            <FormItem label={"Price"} error={false} name="price" />
            <FormItem label={"Image"} error={false} name="image" />
            <FormItem
              label={"Description"}
              inputType="textArea"
              error={false}
              name="description"
            />

            <Button className="w-full">Add Campground</Button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <div className="mt-auto"></div>
      <Footer />
    </div>
  );
};

export default App;
