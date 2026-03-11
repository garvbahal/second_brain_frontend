import { useRef, useState } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

interface CreateContentModalProps {
    open: boolean;
    onClose: () => void;
}

enum ContentType {
    Youtube = "youtube",
    Twitter = "twitter",
}

export const CreateContentModal = ({
    open,
    onClose,
}: CreateContentModalProps) => {
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState(ContentType.Youtube);

    async function addContent() {
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        await axios.post(
            `${BACKEND_URL}/api/v1/content`,
            {
                link,
                type,
                title,
            },
            {
                headers: {
                    Authorization: localStorage.getItem("token"),
                },
            },
        );
    }
    return (
        <div>
            {open && (
                <div className="w-screen h-screen fixed top-0 left-0 backdrop-blur-sm flex justify-center items-center">
                    <div className="bg-blue-300 p-4 rounded ">
                        <div className="flex justify-end mb-4">
                            <span onClick={onClose}>
                                <CrossIcon />
                            </span>
                        </div>
                        <div className="flex flex-col gap-4">
                            <Input reference={titleRef} placeholder={"Title"} />
                            <Input
                                reference={linkRef}
                                placeholder={"Content"}
                            />
                            <div>
                                <p>Type</p>
                                <div className="flex gap-2 justify-center">
                                    <Button
                                        text="Youtube"
                                        size="md"
                                        variant={
                                            type === ContentType.Youtube
                                                ? "primary"
                                                : "secondary"
                                        }
                                        onClick={() => {
                                            setType(ContentType.Youtube);
                                        }}
                                    />
                                    <Button
                                        text="Twitter"
                                        size="md"
                                        variant={
                                            type === ContentType.Twitter
                                                ? "primary"
                                                : "secondary"
                                        }
                                        onClick={() => {
                                            setType(ContentType.Twitter);
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center mt-4">
                            <Button variant="primary" text="Submit" size="sm" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
