import FormItem from "../components/form/FormItem";
import Button from "../components/Button";

const AddNewCampground = () => {
  return (
    <main className="container my-12 text-xl font-medium">
      <form className="mx-auto max-w-xl space-y-6">
        <h2 className="custom-form-head">Add new campground</h2>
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
    </main>
  );
};

export default AddNewCampground;
