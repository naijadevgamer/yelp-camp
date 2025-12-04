import FormItem from "../components/form/FormItem";
import Button from "../components/Button";

const SignUp = () => {
  return (
    <main className="container my-12 text-xl font-medium">
      <form className="mx-auto max-w-xl space-y-6">
        <h2 className="custom-form-head">
          Start exploring camps from all around the world
        </h2>
        <FormItem label={"First Name"} error={false} name="first-name" />
        <FormItem label={"Last Name"} error={false} name="last-name" />
        <FormItem label={"Username"} error={false} name="username" />
        <FormItem label={"Email"} error={false} name="username" />
        <FormItem label={"Password"} error={false} name="password" />
        <FormItem
          label={"Confirm Password"}
          error={false}
          name="confirm-password"
        />

        <Button className="w-full">Create an account</Button>
      </form>

      <p className="mx-auto mt-4 max-w-xl">
        <span>Already a user? </span>
        <a href="" className="text-blue-500 underline">
          Sign in
        </a>
      </p>
    </main>
  );
};

export default SignUp;
