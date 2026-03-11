import { useRef } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const signup = async () => {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username,
            password,
        });
        alert("You have signed up");
        navigate("/signin");
    };
    return (
        <div className=" h-screen w-screen bg-gray-200 flex justify-center items-center">
            <div className="bg-white rounded-xl border min-w-48 p-8">
                <Input reference={usernameRef} placeholder="Username" />
                <Input reference={passwordRef} placeholder="Passsword" />
                <div className="flex justify-center pt-4">
                    <Button
                        size="md"
                        variant="primary"
                        text="Signup"
                        fullWidth={true}
                        onClick={() => {
                            signup();
                        }}
                    />
                </div>
            </div>
        </div>
    );
};
