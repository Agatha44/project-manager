import { useParams } from "react-router";

const ProjectDetail = () => {
    const { workspaceId, projectId } = useParams<{ workspaceId: string; projectId: string }>();

    if (!workspaceId || !projectId) {
        return <div>No workspace or project found</div>;
    }

    return (
        <div className="space-y-8">
            <h2 className="text-xl md:text-3xl font-bold">Project Details</h2>
            <p>Workspace: {workspaceId}</p>
            <p>Project: {projectId}</p>
        </div>
    );
};

export default ProjectDetail;

