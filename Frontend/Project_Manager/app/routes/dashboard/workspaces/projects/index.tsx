import { useParams } from "react-router";

const Projects = () => {
    const { workspaceId } = useParams<{ workspaceId: string }>();

    if (!workspaceId) {
        return <div>No workspace found</div>;
    }

    return (
        <div className="space-y-8">
            <h2 className="text-xl md:text-3xl font-bold">Projects</h2>
            <p>Projects page for workspace: {workspaceId}</p>
        </div>
    );
};

export default Projects;

