import { AdminLayout } from "@/components/AdminLayout";
import { useGetChatbotConfig, useUpdateChatbotConfig } from "@workspace/api-client-react";
import { useState, useEffect } from "react";
import { Save, Bot, Key, CheckCircle2 } from "lucide-react";

export function AdminChatbotConfig() {
  const { data: config, isLoading } = useGetChatbotConfig();
  const updateConfig = useUpdateChatbotConfig();

  const [prompt, setPrompt] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (config) {
      setPrompt(config.systemPrompt || "");
    }
  }, [config]);

  const handleSave = async () => {
    try {
      const payload: any = { systemPrompt: prompt };
      if (apiKey.trim()) {
        payload.geminiApiKey = apiKey.trim();
      }
      
      await updateConfig.mutateAsync({ data: payload });
      setApiKey(""); // clear field after save
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to save config");
    }
  };

  if (isLoading) return <AdminLayout><div className="p-8">Loading...</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-primary flex items-center gap-3">
            <Bot className="w-8 h-8 text-accent" /> Chatbot AI Configuration
          </h1>
          <p className="text-muted-foreground mt-2">Train your AI assistant's personality and connect it to Google Gemini.</p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm space-y-8">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Key className="w-5 h-5 text-muted-foreground" /> Gemini API Key
              </h2>
              {config?.hasApiKey && (
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Key Active
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Get a free key from Google AI Studio. The key is securely encrypted on the server.</p>
            <input 
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={config?.hasApiKey ? `Current: ${config.apiKeyPreview} (Type new key to replace)` : "Enter Gemini API Key..."}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono"
            />
          </div>

          <hr className="border-border" />

          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Bot className="w-5 h-5 text-muted-foreground" /> System Instructions
            </h2>
            <p className="text-sm text-muted-foreground">Tell the AI how to act, what services you offer, and how it should respond to users.</p>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={15}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono text-sm leading-relaxed"
              placeholder="You are a helpful assistant for GWS Web Solution..."
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            {saved ? (
              <span className="text-green-600 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Saved successfully
              </span>
            ) : <div />}
            
            <button 
              onClick={handleSave}
              disabled={updateConfig.isPending}
              className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 flex items-center gap-2"
            >
              {updateConfig.isPending ? "Saving..." : <><Save className="w-5 h-5" /> Save Configuration</>}
            </button>
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}
