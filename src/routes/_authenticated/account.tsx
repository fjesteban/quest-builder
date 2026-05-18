import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, signOut } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/account")({
  component: AccountPage,
});

function AccountPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("display_name,avatar_url")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setName(data.display_name ?? "");
          setAvatar(data.avatar_url ?? "");
        }
        setLoading(false);
      });
  }, [user]);

  async function save() {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: name, avatar_url: avatar || null })
      .eq("id", user.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Perfil actualizado");
  }

  async function doSignOut() {
    await signOut();
    navigate({ to: "/" });
  }

  if (loading) return <div className="p-8">Cargando…</div>;

  return (
    <div className="min-h-screen bg-background p-6">
      <Card className="mx-auto max-w-md p-6">
        <h1 className="text-2xl font-bold">Mi cuenta</h1>
        <p className="mt-1 text-sm text-muted-foreground">{user?.email}</p>
        <div className="mt-6 flex flex-col gap-3">
          <div>
            <Label>Nombre visible</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label>URL de avatar</Label>
            <Input
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://…"
            />
            {avatar && (
              <img
                src={avatar}
                alt=""
                className="mt-2 h-16 w-16 rounded-full border object-cover"
              />
            )}
          </div>
          <Button onClick={save} disabled={saving}>
            {saving ? "Guardando…" : "Guardar"}
          </Button>
          <Button variant="outline" onClick={doSignOut}>
            Cerrar sesión
          </Button>
        </div>
      </Card>
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
