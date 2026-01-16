import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { projectSchema } from "@/lib/schema";
import { ProjectStatus } from "@/types";
import type { MembersProps } from "@/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription ,DialogFooter} from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, RollerCoaster } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useCreateProject } from "@/hooks/use-project";
import { toast } from "sonner";
interface CreateProjectDialogProps{
    isOpen:boolean;
    onOpenChange:(open:boolean) => void;
    workspaceId:string;
    workspaceMembers:MembersProps[];
}
export type CreateProjectDialogFormData = z.infer<typeof projectSchema>;
export const CreateProjectDialog = ({
    isOpen,
    onOpenChange,
    workspaceId,
    workspaceMembers,
}: CreateProjectDialogProps) =>{
    const form = useForm<CreateProjectDialogFormData>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            title: "",
            description: "",
            status: ProjectStatus.PLANNING  ,
            startDate: "",
            dueDate: "",
            members: [],
            tags: undefined,
        },
    
    });
const {mutate,isPending} = useCreateProject();
    const onSubmit = (values: CreateProjectDialogFormData) => {
        if(!workspaceId){
            return;
        }
        mutate({
            workspaceId,
            projectData:values,
        },
        {
            onSuccess: () => {
                toast.success("Project created successfully");
                form.reset();
                onOpenChange(true);
            },
            onError:(error:any) => {
                const errorMessage = error.response?.data?.message || "Failed to create project";
                toast.error(errorMessage);
                console.log(error);
            }
        }
    );
    };
    return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[540px">
            <DialogHeader>
                <DialogTitle>Create Project</DialogTitle>
                <DialogDescription>
                    Create a new project to get started.
                </DialogDescription>
            </DialogHeader>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Project Title</FormLabel> 
                                <FormControl>
                                    <Input {...field} placeholder="Project Title" />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                      <FormField
                        control={form.control}
                        name="description"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Project Description</FormLabel>
                                <FormControl>
                                    <Textarea {...field} placeholder="Project Description" rows={3}/>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                      <FormField
                        control={form.control}
                        name="status"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Project Status</FormLabel>
                                <FormControl>
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Object.values(ProjectStatus).map((status) => (
                                                <SelectItem key={status} value={status}>
                                                    {status}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="startDate"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Start Date</FormLabel> 
                                <FormControl>
                                    <Popover modal={true}>
                                        <PopoverTrigger asChild>
                                          <Button variant={"outline"} className={"w-full justify-start text-left font-normal"
                                          + (!field.value ?"text-muted-foreground":"")}>
                                             <CalendarIcon className="size-4 mr-2"/>
                                             {field.value ? (
                                                format(new Date(field.value),"PPPP")
                                             ) : (
                                                <span>Pick a date</span>
                                             )}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                             <Calendar
                                             mode="single"
                                             selected={field.value ? new Date(field.value) : undefined}
                                             onSelect={(date) => field.onChange(date ? date.toISOString() : "")}
                                             initialFocus
                                             />
                                        </PopoverContent>
                                    </Popover>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="dueDate"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Due Date</FormLabel> 
                                <FormControl>
                                    <Popover modal={true}>
                                        <PopoverTrigger asChild>
                                          <Button variant={"outline"} className={"w-full justify-start text-left font-normal"
                                          + (!field.value ?"text-muted-foreground":"")}>
                                             <CalendarIcon className="size-4 mr-2"/>
                                             {field.value ? (
                                                format(new Date(field.value),"PPPP")
                                             ) : (
                                                <span>Pick a date</span>
                                             )}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                             <Calendar
                                             mode="single"
                                             selected={field.value ? new Date(field.value) : undefined}
                                             onSelect={(date) => field.onChange(date ? date.toISOString() : "")}
                                             initialFocus
                                             />
                                        </PopoverContent>
                                    </Popover>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    </div>
                    <FormField
                        control={form.control}
                        name="tags"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Tasks</FormLabel> 
                                <FormControl>
                                    <Input {...field} placeholder="Tasks separated by comma"
                                     />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                      <FormField
                        control={form.control}
                        name="members"
                        render={({field}) => { 
                            const selectedMembers = field.value || []
                            return( 
                            <FormItem>
                                <FormLabel>Members</FormLabel> 
                                <FormControl>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant={"outline"} className="w-full justify-start text-left font-normal min-h-11">
                                                {
                                                    selectedMembers.length === 0 ? (
                                                        <span className="text-muted-foreground">Select Members</span>
                                                    ) : selectedMembers.length <= 2 ? (
                                                        selectedMembers.map((m: {user: string; role: string}) => {
                                                            const member = workspaceMembers.find((wm) => {
                                                                const userId = typeof wm.user === 'object' ? wm.user._id : wm.user;
                                                                return userId === m.user;
                                                            });
                                                            return member ? `${typeof member.user === 'object' ? member.user.name : ''} (${member.role})` : '';
                                                        }).join(", ")
                                                    ) : (
                                                        `${selectedMembers.length} members selected`
                                                    )
                                                }
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <div className="flex flex-col gap-2">
                                                   {workspaceMembers.map((member) =>{
                                                    const userId = typeof member.user === 'object' ? member.user._id : member.user;
                                                    const selectedMember = selectedMembers.find(
                                                        (m) => m.user === userId
                                                    );
                                                    return(
                                                        <div key={member._id}
                                                        className="flex items-center gap-2 p-2 border rounded">
                                                            <Checkbox
                                                            checked={!!selectedMember}
                                                            onCheckedChange={(checked: boolean) => {
                                                                if(checked){
                                                                    field.onChange([...selectedMembers, {user:member.user._id, role:"contributor"}])
                                                                } else {
                                                                    field.onChange(selectedMembers.filter((m) => m.user !== member.user._id))
                                                                }
                                                            }}
                                                            id={`member-${userId}`}
                                                            />
                                                            <span className="truncate flex-1">
                                                                {typeof member.user === 'object' ? member.user.name : ''}
                                                            </span>
                                                            {selectedMember && (
                                                                <Select 
                                                                value={selectedMember.role}
                                                                onValueChange={(role) =>{
                                                                    field.onChange(
                                                                        selectedMembers.map((m)=>
                                                                        m.user === member.user._id
                                                                        ?{
                                                                            ...m,
                                                                            role: role as
                                                                            |"contributor"|"viewer"|"manager",
                                                                        }
                                                                        :m
                                                                        )
                                                                    )
                                                                }}
                                                                >
                                                                    <SelectTrigger className="w-[140px]">
                                                                        <SelectValue placeholder="Select Role"/>
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        
                                                                        <SelectItem value="manager">manager</SelectItem>
                                                                        <SelectItem value="contributor">contributor</SelectItem>
                                                                        <SelectItem value="viewer">viewer</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            )}
                                                            </div>
                                                    )
                                                   })}
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                        
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            );
                        }}
                    />
                    <DialogFooter>
                        <Button type="submit"disabled={isPending} >
                            {isPending ? "Creating..." : "Create Project"}
                        </Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
    </Dialog>)
};