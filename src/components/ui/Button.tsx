import type { ReactElement } from "react";

export interface ButtonProps {
    variant: "primary" | "secondary";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    endIcon?: ReactElement;
    onClick: () => void;
}

const variantStyles = {
    //prettier-ignore
    "primary": "bg-purple-600 text-white",
    //prettier-ignore
    "secondary": "bg-purple-300 text-purple-600",
};

const defaultStyles = "flex cursor-pointer gap-2 items-center";

const sizeStyles = {
    //prettier-ignore
    "sm": "py-1 px-2 rounded-sm",
    //prettier-ignore
    "md": "py-2 px-4 rounded-md",
    //prettier-ignore
    "lg": "py-4 px-6 rounded-xl",
};

export const Button = (props: ButtonProps) => {
    return (
        <button
            className={`${variantStyles[props.variant]} ${defaultStyles} ${sizeStyles[props.size]}`}
        >
            {props.startIcon}
            {props.text} {props.endIcon}
        </button>
    );
};
