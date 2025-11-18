import Logo from "./Assets/Logo.svg";
import HeroImage from "./Assets/Hero Image.jpg";
import HeroImageSmall from "./Assets/Hero Image (Tablet and Mobile).jpg";

const App = () => {
  return (
    <section className="bg-primay">
      <div className="container">
        <div>
          <img src={Logo} alt="Logo" />
          <h1 className="text-3xl font-bold underline">Hello world!</h1>
        </div>

        {/* <img src={HeroImage} alt="" /> */}

        <img
          src={HeroImage}
          srcSet={`${HeroImageSmall} 600w, ${HeroImage} 1200w`}
          sizes="(max-width: 600px) 600px, 1200px"
          alt="Hero Image"
        />
      </div>
    </section>
  );
};

export default App;
