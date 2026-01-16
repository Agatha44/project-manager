import { useParams } from "react-router";
import {useState} from "react"
import type { Workspace, Project } from "@/types";
import { useGetWorkspaceQuery } from "@/hooks/use-workspace";
import { Loader } from "lucide-react";
import { WorkspaceHeader } from "@/components/Workspace/workspace-header";
import { ProjectList } from "@/components/Workspace/project-list";
import { CreateProjectDialog } from "@/components/Project/create-project";
const WorkspaceDetails = () =>{

    const {workspaceId} =useParams<{workspaceId: string}>();
    const [isCreateProject,setIsCreateProject]= useState(false);
    const [isInvestMember,setIsInviteMember]= useState(false);

    if(!workspaceId){
        return <div>No workspace found</div>
    }
    const {data:workspaceData, isLoading} = useGetWorkspaceQuery(workspaceId) as {
        data:{
            workspace:Workspace;
            projects:Project[];
        };
        isLoading:boolean;
    };
    if(isLoading){
        return(
            <div>
                <Loader/> 
            </div>
        );
    }
    return (
        <div className="space-y-8">
            <WorkspaceHeader 
            workspace={workspaceData.workspace}
            members={workspaceData?.workspace?.members as any}
            onCreateProject={()=>setIsCreateProject(true)}
            onInviteMember={()=>setIsInviteMember(true)}
            />
            <ProjectList
            workspaceId={workspaceId}
            projects={workspaceData?.projects || []}
            onCreateProject={() => setIsCreateProject(true)}
            /> 
            <CreateProjectDialog
            isOpen={isCreateProject}
            onOpenChange={setIsCreateProject}
            workspaceId={workspaceId}
            workspaceMembers={workspaceData?.workspace?.members as any}
            /> 
        </div>
    );
};
export default WorkspaceDetails