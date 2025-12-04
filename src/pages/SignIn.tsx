import FormItem from "../components/form/FormItem";
import Button from "../components/Button";

const SignIn = () => {
  return (
    <main className="container my-12 text-xl font-medium">
      <form className="mx-auto max-w-xl space-y-6">
        <h2 className="custom-form-head">
          Start exploring camps from all around the world
        </h2>
        <FormItem label={"Email"} error={false} name="username" />
        <FormItem label={"Password"} error={false} name="password" />
        <Button className="w-full">Login</Button>
      </form>

      <p className="mx-auto mt-4 max-w-xl">
        <span>Not a user yet? </span>
        <a href="" className="text-blue-500 underline">
          Sign up
        </a>
      </p>
    </main>
  );
};

export default SignIn;
