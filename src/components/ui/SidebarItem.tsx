import type { ReactElement } from "react";

export const SidebarItem = ({
    text,
    icon,
}: {
    text: string;
    icon: ReactElement;
}) => {
    return (
        <div className="flex items-center gap-2 py-2  hover:bg-gray-200 cursor-pointer rounded pl-4 max-w-48 transition duration-200">
            <div>{icon}</div>
            <div>{text}</div>
        </div>
    );
};
