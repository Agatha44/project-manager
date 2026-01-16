import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateProjectDialogFormData } from "@/components/Project/create-project";
import { postData } from "@/lib/fetch-utilis";

export const useCreateProject = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async(
            data: {
                projectData: CreateProjectDialogFormData;
                workspaceId: string;
            }) =>
                postData(`/projects/${data.workspaceId}/create-project`, data.projectData),
        onSuccess: (responseData: any, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["workspace", variables.workspaceId],
            });
        }
    });
}