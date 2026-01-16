import {useLoaderData} from "react-router";
import { useState } from "react";
import { useGetWorkspacesQuery } from "@/hooks/use-workspace";
import { Loader } from "lucide-react";
import type { Workspace } from "@/types";
import { CreateWorkspace } from "@/components/Workspace/create-workspace";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "react-router";
import { WorkspaceAvatar } from "@/components/Workspace/workspace-avatar";
import { NoDataFound } from "@/components/NoDataFound";
import { format } from "date-fns";
import { Users } from "lucide-react";

const Workspaces = ()=>{
    const [isCreatingWorkspace,setIsCreatingWorkspace] = useState(false);
    const {data: workspaces,isLoading} = useGetWorkspacesQuery() as {
        data:Workspace[];
        isLoading: boolean;
    };

    if(isLoading){
        return <Loader />;
    }
    return( 
     <>
     <div className="space-y-8">
        <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-3xl font-bold">Workspaces</h2>
            <Button onClick={() => setIsCreatingWorkspace(true)}>
                <PlusCircle className="size-4 mr-2"/>
                New Workspace
            </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ">
                {
                    workspaces.map((ws) =>(
                        <WorkspaceCard key={ws._id}workspace={ws}/>
                    ))
                }
                {
                    workspaces.length === 0 &&(
                    <NoDataFound 
                    title="No workspaces found"
                    description="Create a new workspace to get started"
                    buttonText="Create workspace"
                    buttonAction={() => setIsCreatingWorkspace(true)}/>
                )}
            </div>
        </div>

        <CreateWorkspace 
        isCreatingWorkspace={isCreatingWorkspace}
        setIsCreatingWorkspace={setIsCreatingWorkspace}
        />
     </>
    );
};
const WorkspaceCard = ({workspace}:{workspace:Workspace})=>{
    return (
<Link to={`/workspaces/${workspace._id}`}>
<Card className="transition-all hover:shadow-md hover:-translate-y-1">
    <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
            <div className="flex gap-2">
                <WorkspaceAvatar name={workspace.name} color={workspace.color} />
                <div>
                    <CardTitle>{workspace.name} </CardTitle>
                    <span className="text-xs text-muted-foreground ">Created at{format(workspace.createdAt,"MMM d, yyyy h:mm a")}</span>
                </div>
                
            </div>
            <div className="flex items-center text-muted-foreground">
                <Users className="size-4 mr-1"/>
                <span className="text-sm">
                    {workspace.members.length}
                </span>
            </div>
        </div>
        <CardDescription>
            {workspace.description || "No description"}
        </CardDescription>
    </CardHeader>
</Card>
</Link>
    )
    
};
export default Workspaces;