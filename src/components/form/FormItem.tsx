// const renderInput = ({ type }: { type: string }) => {
//   switch (type) {
//     case "text":
//       <input type="text" name={} id={} />;
//       break;
//    case "textArea"
//     default:
//       break;
//   }
// };

const FormItem = () => {
  return (
    <div className="">
      <div className="space-y-4">
        <label htmlFor={"campground-name"} className="block">
          Campground Name
        </label>
        <input
          type=""
          id={"campground-name"}
          className="bg-secondary w-full rounded px-6 py-4 ring ring-red-500 outline-none"
        />
      </div>
      <span className="hidden text-sm text-red-500">Possible error</span>
    </div>
  );
};

export default FormItem;
