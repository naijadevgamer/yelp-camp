import FormItem from "./FormItem";
import Button from "../Button";

const SignInForm = () => {
  return (
    <main className="max-w-2xl min-[100rem]:my-auto">
      <form className="space-y-6">
        <h2 className="custom-form-head">
          Start exploring camps from all around the world
        </h2>
        <FormItem label={"Email"} error={false} name="username" />
        <FormItem label={"Password"} error={false} name="password" />
        <Button className="w-full">Login</Button>
      </form>

      <p className="mt-4 max-w-xl">
        <span>Not a user yet? </span>
        <a href="" className="text-blue-500 underline">
          Create an account
        </a>
      </p>
    </main>
  );
};

export default SignInForm;
