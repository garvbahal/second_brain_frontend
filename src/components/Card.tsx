import { NavLink } from "react-router-dom";
import { ShareIcon } from "../icons/ShareIcon";

interface CardProps {
    title: string;
    link: string;
    type: "twitter" | "youtube";
}

const getTweetId = (url: string) => {
    const match = url.match(/status\/(\d+)/);
    return match?.[1] ?? null;
};

const getTwitterEmbedUrl = (url: string) => {
    const id = getTweetId(url);
    return id ? `https://platform.twitter.com/embed/Tweet.html?id=${id}` : null;
};

export const Card = ({ title, link, type }: CardProps) => {
    return (
        <div className=" bg-white rounded-md shadow-md outline-slate-100 p-8 w-full max-w-sm border-slate-200 border-[1px] h-auto">
            {/* Navbar */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-md">
                    <div className="text-gray-500">
                        <ShareIcon size="md" />
                    </div>
                    {title}
                </div>
                <div className="flex gap-2 items-center text-gray-500">
                    <NavLink to={link} target="_blank">
                        <ShareIcon size="md" />
                    </NavLink>
                    <ShareIcon size="md" />
                </div>
            </div>

            {/* Content */}

            <div className=" pt-4 w-full">
                {type === "youtube" && (
                    <iframe
                        width="100%"
                        src={`${link.replace("watch?v=", "embed/")}`}
                        title="Youtube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                )}

                {type === "twitter" &&
                    (() => {
                        const embedUrl = getTwitterEmbedUrl(link);
                        if (!embedUrl)
                            return (
                                <p className="text-sm text-red-500">
                                    Invalid tweet link
                                </p>
                            );
                        return (
                            <iframe
                                src={`${embedUrl}`}
                                className="h-[360px] sm:h-[420px] w-full"
                                frameBorder="0"
                                allowFullScreen
                            />
                        );
                    })()}
            </div>
        </div>
    );
};
