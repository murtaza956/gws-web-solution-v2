import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdminLogin } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const loginSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function AdminLogin() {
  const [, setLocation] = useLocation();
  const [errorMsg, setErrorMsg] = useState("");
  const loginMutation = useAdminLogin();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginValues) => {
    setErrorMsg("");
    try {
      await loginMutation.mutateAsync({ data });
      setLocation("/admin");
    } catch (err: any) {
      // Extract error message from envelope if present
      const msg = err?.error || err?.message || "Invalid credentials. Note: Only info@gwswebsolution.com is authorized.";
      setErrorMsg(msg);
    }
  };

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4 selection:bg-primary selection:text-primary-foreground">
      <div className="w-full max-w-md bg-card border border-border shadow-xl rounded-3xl overflow-hidden">
        <div className="bg-primary p-8 text-center">
          <div className="flex justify-center mb-6">
            <Logo variant="light" />
          </div>
          <div className="w-12 h-12 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-foreground shadow-inner">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-display font-bold text-primary-foreground mb-2">Command Center</h1>
          <p className="text-primary-foreground/70 text-sm">Secure admin access</p>
        </div>

        <div className="p-8">
          {errorMsg && (
            <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-sm font-medium flex items-start gap-3 mb-6 border border-destructive/20">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Admin Name</label>
              <input 
                {...register("name")}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="e.g. System Admin"
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Authorized Email</label>
              <input 
                {...register("email")}
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="info@gwswebsolution.com"
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={loginMutation.isPending}
              className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:pointer-events-none"
            >
              {loginMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Authenticate"}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <a href="/" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">
              &larr; Return to public site
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
