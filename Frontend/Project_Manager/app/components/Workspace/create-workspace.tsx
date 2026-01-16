import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { workspaceSchema } from "@/lib/schema";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog,  DialogContent, DialogTitle, DialogHeader, DialogFooter } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useCreateWorkspace } from "@/hooks/use-workspace";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import type { AxiosError } from "axios";
interface CreateWorkspaceProps {
    isCreatingWorkspace :boolean;
    setIsCreatingWorkspace: (isCreatingWorkspace:boolean) => void;
}

//Define a predefined colors
export const colorOptions =[
    "#FF5733",
    "#33C1FF",
    "#28A745",
    "#FFC300",
    "#8E44AD",
    "#E67E22",
    "#2ECC71",
    "#34495E",
];
export type WorkspaceForm = z.infer<typeof workspaceSchema>
export const CreateWorkspace = ({ 
    isCreatingWorkspace,
    setIsCreatingWorkspace,
}: CreateWorkspaceProps) => {
    const [isLoading,setIsloading] = useState(false);
    const form = useForm<WorkspaceForm>({
        resolver: zodResolver(workspaceSchema),
        defaultValues: {
            name: "",
            color:colorOptions[0],
            description:"",
        }
});
const navigate = useNavigate();
const {mutate,isPending } = useCreateWorkspace();
const onSubmit =(data: WorkspaceForm) => {
    mutate(data, {
        onSuccess:(data:any) => {
            form.reset();
            setIsCreatingWorkspace(false);
            toast.success("Workspace created successfully");
            navigate(`workspaces/${data._id}`);
         
        },
        onError:(error: any) => {
            const errorMessage =error.response.data.message;
            toast.error(errorMessage);
            console.log(error);
        }
    });
}
    return <Dialog open={isCreatingWorkspace} onOpenChange={setIsCreatingWorkspace} modal={true}>
        <DialogContent className="max-h-[80vh overflow-y-auto">
            <DialogHeader>
                <DialogTitle>Create Workspace</DialogTitle>
            </DialogHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="space-y-4">
                    <FormField control={form.control}
                    name="name"
                    render={({field}) =>(
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                            <Input {...field} placeholder="Workspace Name" />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                     <FormField control={form.control}
                    name="description"
                    render={({field}) =>(
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                            <Textarea {...field} placeholder="Workspace Description" rows={3}/>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                   <FormField control={form.control}
                    name="color"
                    render={({field}) =>(
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                     <div className="flex gap-3 flex-wrap">
                        {colorOptions.map((color) =>(
                            <div
                            key={color}
                            onClick={() => field.onChange(color)}
                            className={cn("w-6 h-6 rounded-full cursor-pointer hover:opacity-80 transition-all duration-300",
                                field.value === color && 
                                "ring-2 ring-offset-2 ring-blue-500")}
                            style={{ backgroundColor: color}}
                            >
                            </div>
                        ))}
                     </div>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isPending}>
                           {isPending ? "Creating..." : "Create"} 
                        </Button>
                        </DialogFooter>  
                </form>
            </Form>
            
            
            </DialogContent>
            
    </Dialog>


};