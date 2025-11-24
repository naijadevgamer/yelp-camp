import { useState } from "react";
import { cn } from "../../libs/utils";
import Close from "../../Assets/Close.svg";

const Acknowledgement = () => {
  const [closeAuthor, setCloseAuthor] = useState(false);

  return (
    <aside
      className={cn(
        "grid grid-rows-1 overflow-x-hidden bg-black text-center text-lg text-white transition duration-1000",
        closeAuthor ? "col-0 h-0" : "col-[1fr] h-18 sm:h-12",
      )}
    >
      <div className="container flex items-center justify-center gap-5">
        <p>This project was made by naijadevgamer and designed by codewell</p>
        <img
          src={Close}
          alt="Close icon"
          className="cursor-pointer"
          onClick={() => setCloseAuthor((prev) => !prev)}
        />
      </div>
    </aside>
  );
};

export default Acknowledgement;
