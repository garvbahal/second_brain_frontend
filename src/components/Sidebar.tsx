import { TwitterIcon } from "../icons/TwitterIcon";
import { SidebarItem } from "./ui/SidebarItem";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { BrainIcon } from "../icons/BrainIcon";

export const Sidebar = () => {
    return (
        <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-6 pt-4">
            <div className="flex text-2xl gap-2 items-center">
                <span className=" text-purple-300">
                    <BrainIcon />
                </span>
                Brainly
            </div>
            <div className="pt-4 pl-5">
                <SidebarItem text="Twitter" icon={<TwitterIcon />} />
                <SidebarItem text="Youtube" icon={<YoutubeIcon />} />
            </div>
        </div>
    );
};
