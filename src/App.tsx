import { useState } from "react";
import "./App.css";
import { Button } from "./components/ui/Button";
import { PlusIcon } from "./icons/PlusIcon";
import { ShareIcon } from "./icons/ShareIcon";
import { Card } from "./components/Card";
import { CreateContentModal } from "./components/CreateContentModal";
import { Sidebar } from "./components/Sidebar";
import { Signup } from "./pages/Signup";
import { Route, Routes } from "react-router-dom";
import { Signin } from "./pages/Signin";
import { Dashboard } from "./pages/Dashboard";

function App() {
    const [modalOpen, setModalOpen] = useState(false);
    return (
        <div className="h-screen w-screen">
            <Routes>
                <Route path="/signup" element={<Signup />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
            {/* <Sidebar />
            <div className="ml-72 h-min-screen bg-gray-100">
                <CreateContentModal
                    open={modalOpen}
                    onClose={() => {
                        setModalOpen(false);
                    }}
                />
                <div className="flex justify-end">
                    <Button
                        variant="primary"
                        text="Share"
                        size="sm"
                        startIcon={<ShareIcon size="lg" />}
                        onClick={() => {
                            setModalOpen(true);
                        }}
                    />
                    <Button
                        variant="secondary"
                        text="Add Content"
                        size="lg"
                        onClick={() => {}}
                    />
                    <Button
                        variant="primary"
                        text="Share"
                        size="sm"
                        startIcon={<ShareIcon size="sm" />}
                        onClick={() => {}}
                    />
                    <Button
                        variant="primary"
                        text="Share"
                        size="lg"
                        startIcon={<ShareIcon size="lg" />}
                        onClick={() => {}}
                    />
                </div>
                <div className="flex gap-4">
                    <Card
                        type="twitter"
                        link="https://x.com/CricketCentrl/status/2027383914726408515"
                        title="First tweet"
                    />
                    <Card
                        type="youtube"
                        link="https://www.youtube.com/watch?v=ztdgeBZQoKI"
                        title="First YouTube video"
                    />
                </div>
            </div> */}
        </div>
    );
}

export default App;
