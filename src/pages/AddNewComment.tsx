import FormItem from "../components/form/FormItem";
import Button from "../components/Button";

const AddNewComment = () => {
  return (
    <main className="container my-12 text-xl font-medium">
      <form className="mx-auto max-w-xl space-y-6">
        <h2 className="custom-form-head">Add new comment</h2>
        <FormItem
          label={"Description"}
          inputType="textArea"
          error={false}
          name="description"
        />
        <Button className="w-full">Post Comment</Button>
      </form>
    </main>
  );
};

export default AddNewComment;
