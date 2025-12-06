import type { ReactNode } from "react";
import { cn } from "../../libs/utils";
import type { ClassNameValue } from "tailwind-merge";

interface InputProps {
  inputType?: "text" | "textArea" | "password";
  error: boolean;
  className?: ClassNameValue;
  name: string;
}

const RenderInput = ({
  error,
  inputType,
  className,
  name,
}: InputProps): ReactNode => {
  switch (inputType) {
    case "text":
      return (
        <input
          type="text"
          id={name}
          className={cn(error && "ring ring-red-500", className)}
          name={name}
        />
      );

    case "textArea":
      return (
        <textarea
          id={"campground-name"}
          className={cn("h-50", error && "ring ring-red-500", className)}
        />
      );

    default:
      break;
  }
};

const FormItem = ({
  inputType = "text",
  label,
  error = false,
  name,
}: {
  inputType?: "text" | "textArea" | "password";
  label: String;
  error: boolean;
  name: string;
}) => {
  return (
    <div className="text-lg font-medium sm:text-xl">
      <div className="space-y-4">
        <label htmlFor={name} className="block">
          {label}
        </label>
        <RenderInput
          error={error}
          inputType={inputType}
          name={name}
          className="bg-secondary text-muted-foreground w-full rounded px-6 py-4 outline-none"
        />
      </div>

      {error && <span className="text-sm text-red-500">Possible error</span>}
    </div>
  );
};

export default FormItem;
