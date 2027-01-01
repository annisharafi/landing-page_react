import "./Button.css"
import {ComponentProps} from "react"

type ButtonProps = ComponentProps<"button"> & { 
  label: string;
  variant?: "primary" | "secondary";
};

export default function Button({ label, variant="secondary", ...rest }: ButtonProps) {
  return (
    <button className={`button button--${variant}`} {...rest}>
      {label}
    </button>
  );
}
