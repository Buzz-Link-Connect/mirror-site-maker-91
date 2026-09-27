import { useEffect, useState } from "react";
import { Trash2, Plus, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";

type Topic = {
  id: string;
  title: string;
  angle: string | null;
  position: number;
  used_at: string | null;
};

const BlogAdmin = () => {
  const { toast } = useToast();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [bulk, setBulk] = useState("");
  const [title, setTitle] = useState("");
  const [angle, setAngle] = useState("");
  const [generating, setGenerating] = useState(false);

  const load = async () => {
    const { data } = await supabase
      .from("blog_topics")
      .select("*")
      .order("used_at", { ascending: true, nullsFirst: true })
      .order("position", { ascending: true });
    setTopics(data ?? []);
  };

  useEffect(() => { load(); }, []);

  const addOne = async () => {
    if (!title.trim()) return;
    const { error } = await supabase.from("blog_topics").insert({
      title: title.trim(),
      angle: angle.trim() || null,
      position: topics.length,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setTitle(""); setAngle("");
    load();
  };

  const addBulk = async () => {
    const lines = bulk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return;
    const rows = lines.map((line, i) => ({ title: line, position: topics.length + i }));
    const { error } = await supabase.from("blog_topics").insert(rows);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setBulk("");
    toast({ title: "Added", description: `${lines.length} topics added.` });
    load();
  };

  const remove = async (id: string) => {
    await supabase.from("blog_topics").delete().eq("id", id);
    load();
  };

  const runNow = async () => {
    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-blog-post");
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
      toast({ title: "Post published", description: (data as any)?.post?.title ?? "Done" });
      load();
    } catch (e: any) {
      toast({ title: "Generation failed", description: e.message ?? String(e), variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <Seo title="Blog admin | J.O. Plumbing" description="Manage scheduled blog topics" path="/blog-admin" robots="noindex, nofollow" />
      <section className="section">
        <div className="container-prose max-w-3xl space-y-8">
          <div>
            <h1 className="mb-2">Blog automation</h1>
            <p className="text-muted-foreground">
              New posts are generated automatically every <strong>Monday and Friday at 8:00 AM Melbourne time</strong>,
              using the next unused topic in this list.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] space-y-4">
            <h2 className="text-xl">Add a single topic</h2>
            <Input placeholder="Topic title (e.g. How to spot a hidden gas leak)" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea placeholder="Optional angle/notes (audience, key points, suburb focus...)" value={angle} onChange={(e) => setAngle(e.target.value)} rows={3} />
            <Button onClick={addOne}><Plus className="h-4 w-4 mr-1" /> Add topic</Button>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] space-y-4">
            <h2 className="text-xl">Bulk add (one per line)</h2>
            <Textarea
              placeholder={"Blocked drain warning signs\nHot water system replacement guide for Melbourne\nWhy your toilet keeps running\n..."}
              value={bulk}
              onChange={(e) => setBulk(e.target.value)}
              rows={6}
            />
            <Button onClick={addBulk} variant="secondary"><Plus className="h-4 w-4 mr-1" /> Add all</Button>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl">Topic queue ({topics.filter(t => !t.used_at).length} unused / {topics.length} total)</h2>
              <Button onClick={runNow} disabled={generating}>
                {generating ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Sparkles className="h-4 w-4 mr-1" />}
                Generate one now
              </Button>
            </div>
            {topics.length === 0 && <p className="text-muted-foreground">No topics yet. Add some above.</p>}
            <ul className="divide-y divide-border">
              {topics.map((t) => (
                <li key={t.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{t.title}</p>
                    {t.angle && <p className="text-sm text-muted-foreground">{t.angle}</p>}
                    {t.used_at && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Used {new Date(t.used_at).toLocaleDateString("en-AU")}
                      </p>
                    )}
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => remove(t.id)} aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogAdmin;
