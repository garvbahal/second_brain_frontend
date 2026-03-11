import { Card } from "../components/Card";
import { useContent } from "../hooks/useContent";

export const Dashboard = () => {
    const contents = useContent();
    return (
        <div>
            <div className="flex gap-4">
                {contents.map((type, link, titile) => {
                    return <Card type={type} link={link} title={title} />;
                })}
            </div>
        </div>
    );
};
