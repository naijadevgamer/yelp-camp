import UserTestimonial from "../Assets/User Testimonial.svg";

const SideQuote = () => {
  return (
    <div className="bg-primary mt-auto flex items-center justify-center font-bold lg:mt-0 lg:min-h-230 lg:w-full xl:w-[80%] min-[100rem]:w-full">
      <div className="container space-y-6 py-8 md:py-12 lg:max-w-sm">
        <blockquote className="text-2xl leading-loose text-black">
          "YelpCamp has honestly saved me hours of research time, and the camps
          on here are definitely well picked and added."
        </blockquote>

        <div className="flex items-center gap-4">
          <img src={UserTestimonial} alt="Testimony Owner" />

          <div className="leading-snug">
            <p className="text-black">May Andrews</p>
            <p className="">Professional Hiker</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideQuote;
