import Logo from "../../Assets/Logo.svg";

const Footer = () => {
  return (
    <footer className="container mt-10 flex items-center justify-between py-8 text-lg font-semibold">
      {/* <div className="flex items-center gap-10"> */}
      <img src={Logo} alt="Logo" />

      <p>All rights reserved</p>

      {/* </div> */}
    </footer>
  );
};

export default Footer;
