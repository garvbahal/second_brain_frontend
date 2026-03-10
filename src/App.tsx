import { useState } from "react";
import "./App.css";
import { Button } from "./components/ui/Button";
import { PlusIcon } from "./icons/PlusIcon";
import { ShareIcon } from "./icons/ShareIcon";
import { Card } from "./components/Card";

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <div className="flex justify-end">
                <Button
                    variant="primary"
                    text="Share"
                    size="sm"
                    startIcon={<ShareIcon size="lg" />}
                    onClick={() => {}}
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
        </div>
    );
}

export default App;
