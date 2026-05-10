import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { StoryEditor } from "@/components/admin/StoryEditor";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Editor de historias — Aventura D20" },
      {
        name: "description",
        content: "Diseña historias tipo elige-tu-aventura con un canvas de workflow.",
      },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <>
      <StoryEditor />
      <Toaster richColors position="bottom-right" />
    </>
  );
}
