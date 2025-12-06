import { useState } from "react";
import Logo from "../../Assets/Logo.svg";
import HamburgerMenuIcon from "../../Assets/Hamburger Menu.svg";
import Button from "../Button";

const Header = () => {
  const [isloggedIn] = useState(true);

  return (
    <header className="container flex h-30 items-center justify-between text-lg font-medium">
      {/* Logo  */}
      <div className="flex items-center gap-10">
        <img src={Logo} alt="Logo" />
        <button className="hover:text-muted-foreground hidden transition lg:inline">
          Home
        </button>
      </div>

      <div className="hidden items-center gap-10 lg:flex">
        {isloggedIn ? (
          <>
            <button className="hover:text-muted-foreground font-bold">
              John doe
            </button>
            <button className="hover:text-muted-foreground transition">
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="hover:text-muted-foreground transition">
              Login
            </button>

            <Button>Create an account</Button>
          </>
        )}
      </div>

      {/* Mobile Nav  */}
      <button className="bg-primary block cursor-pointer p-2.5 hover:animate-pulse lg:hidden">
        <img src={HamburgerMenuIcon} alt="Hamburger Menu Icon" />
      </button>
    </header>
  );
};

export default Header;
