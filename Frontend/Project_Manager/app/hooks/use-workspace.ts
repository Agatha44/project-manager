import type { WorkspaceForm } from "@/components/Workspace/create-workspace";
import { useMutation ,useQuery} from "@tanstack/react-query";
import { postData, fetchData } from "@/lib/fetch-utilis";
export const useCreateWorkspace =() =>{
    return useMutation({
        mutationFn:async (data:WorkspaceForm) =>postData("/workspaces",data),

        });
    };
export const useGetWorkspacesQuery = () =>{
    return useQuery({
        queryKey :["workspaces"],
        queryFn: async () => fetchData("/workspaces"),
    });
};
export const useGetWorkspaceQuery = (workspaceId: string) =>{
    return useQuery({
        queryKey:["workspace",workspaceId],
        queryFn: async() =>fetchData(`/workspaces/${workspaceId}/projects`),
    });
};

