import { useState } from "react";
import "./App.css";
import { Button } from "./components/ui/Button";
import { PlusIcon } from "./icons/PlusIcon";
import { ShareIcon } from "./icons/ShareIcon";

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <Button
                variant="primary"
                text="Share"
                size="sm"
                startIcon={<ShareIcon size="lg"/>}
                onClick={() => {}}
            />
            <Button
                variant="secondary"
                text="Add Content"
                size="lg"
                onClick={() => {}}
            />
        </div>
    );
}

export default App;
