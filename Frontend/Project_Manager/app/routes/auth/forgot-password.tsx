import React,{useState} from "react";
import { forgotPasswordSchema } from "@/lib/schema";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { FormField } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormItem } from "@/components/ui/form";
import { FormLabel } from "@/components/ui/form";
import { FormControl } from "@/components/ui/form";
import { FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useForgotPasswordMutation } from "@/hooks/use-auth";
import { toast } from "sonner";
type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
const ForgotPassword = () => {
    const [isSuccess,setIsSuccess] = useState(false);
    const {mutate: forgotPassword,isPending} = useForgotPasswordMutation();
    const form = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues:{
            email:"",
        },
    });
    const onSubmit =(data: ForgotPasswordFormData) => {
        forgotPassword(data, {
            onSuccess: () => {
                setIsSuccess(true);
            },
            onError: (error:any) => {
                const errorMessage = error.response?.data?.message;
                console.error(error);
                toast.error(errorMessage);
            },
        });
    };
    return <div className="flex flex-col items-center justify-center h-screen">
    <div className="w-full max-w-md space-y-6">
        <div className= "flex flex-col items-center justify-center space-y-6">
        <h1 className="text-2xl font-bold">
        ForgotPassword</h1>
        <p className="text-muted-foreground">Enter your email to reset your password below</p>
        </div>
        <Card>
            <CardHeader>
               <Link to="/sign-in" className="flex items-center gap-2">
               <ArrowLeft className="w-4 h-4"/>
               <span>Back to sign in</span>
               </Link>
               
            </CardHeader>
            <CardContent>

    {isSuccess ? (
        <div className="flex flex-col items-center justify-center space-y-6">
        <CheckCircle className="w-10 h-10 text-green-500"/>
        <h1 className="text-2xl font-bold">
        Email sent</h1>
        <p className="text-muted-foreground">Check your email for a link to reset your password</p>
        </div>
         ) : (
        <>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
            >
               <FormField
               name="email" 
               control={form.control}
               render={({field}) => ( 
                <FormItem>
                    <FormLabel>Forgot Password</FormLabel>
                    <FormControl>
                       <Input {...field} placeholder="Enter your email address to reset your password"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
                 )}
               />
               <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ?(
                    <Loader2 className="w-4 h-4 animate-spin"/>
                ):(
                    "Reset Password"
                )

                }
               </Button>
            </form>
        </Form>
        </>
        )}

            </CardContent>
        </Card>
 
        </div>
       </div>
      
};
export default ForgotPassword;