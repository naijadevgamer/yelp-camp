import FormItem from "./FormItem";
import Button from "../Button";

const SignUpForm = () => {
  return (
    <main className="max-w-2xl min-[100rem]:my-auto">
      <form className="space-y-6">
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

      <p className="mt-4 max-w-xl">
        <span>Already a user? </span>
        <a href="" className="text-blue-500 underline">
          Sign in
        </a>
      </p>
    </main>
  );
};

export default SignUpForm;
