import Logo from "../Assets/Logo.svg";
import SignInForm from "../components/form/SignInForm";
import SideQuote from "../components/SideQuote";

const SignInPage = () => {
  return (
    <section className="flex min-h-screen flex-col lg:flex-row">
      {/* Header for Tab Mobile  */}
      <div className="text-md container flex h-24 items-center justify-between font-medium sm:text-lg md:h-30 lg:hidden">
        <img src={Logo} alt="Logo" />
        <button className="hover:text-muted-foreground transition">
          Back to Campgrounds
        </button>
      </div>

      {/* Left Side Destop/Top Tab Mobile  */}
      <div className="container w-full py-8 font-medium md:py-12 min-[100rem]:min-h-full">
        <div className="flex flex-col justify-center lg:mx-auto lg:max-w-xl min-[100rem]:h-full">
          {/* Header for big screen  */}
          <div className="text-md mb-35 hidden items-center justify-between font-medium sm:text-lg lg:flex">
            <img src={Logo} alt="Logo" />
            <button className="hover:text-muted-foreground transition">
              Back to Campgrounds
            </button>
          </div>

          {/* Contents */}
          <SignInForm />
        </div>
      </div>

      {/* Right side Quote Desktop/Bottom Tab Mobile */}
      <SideQuote />
    </section>
  );
};

export default SignInPage;
