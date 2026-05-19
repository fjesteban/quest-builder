import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { B as Button } from "./button-Cz8PAkJh.mjs";
import { C as Card } from "./card-BbF6o9Kw.mjs";
import { B as Badge } from "./badge-B5fVHV-F.mjs";
import { T as Toaster } from "./sonner-DeNSN9-c.mjs";
import { u as useAuth, s as signOut } from "./router-BFC3U6k7.mjs";
import { b as listMyStories, c as createStory, d as deleteStory } from "./stories-api-BSVbQe7_.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Compass, U as User, L as LogOut, a as Plus, T as Trash2 } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-xzEJ2XIj.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function StoryListPage() {
  const {
    user,
    loading
  } = useAuth();
  const navigate = useNavigate();
  const [stories, setStories] = reactExports.useState([]);
  const [busy, setBusy] = reactExports.useState(false);
  async function reload() {
    try {
      setStories(await listMyStories());
    } catch (e) {
      console.error(e);
    }
  }
  reactExports.useEffect(() => {
    if (user) reload();
  }, [user]);
  async function create() {
    if (!user) return;
    setBusy(true);
    try {
      const s = await createStory(user.id);
      navigate({
        to: "/admin/$storyId",
        params: {
          storyId: s.id
        }
      });
    } catch (e) {
      console.error(e);
      toast.error("No se pudo crear");
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    if (!confirm("¿Borrar historia?")) return;
    try {
      await deleteStory(id);
      setStories((s) => s.filter((x) => x.id !== id));
    } catch (e) {
      console.error(e);
      toast.error("Error al borrar");
    }
  }
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8", children: "Cargando…" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b bg-card px-6 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-semibold", children: "Mis aventuras" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "ghost", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/explore", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "h-4 w-4" }),
          " Explorar"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "ghost", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/account", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }),
          " Cuenta"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "ghost", onClick: () => signOut(), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
          " Salir"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-4xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: create, disabled: busy, className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Nueva aventura"
      ] }),
      stories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Aún no tienes aventuras. Crea la primera." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3", children: stories.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex items-center justify-between p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/$storyId", params: {
          storyId: s.id
        }, className: "flex-1 hover:underline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            "Actualizada ",
            new Date(s.updated_at).toLocaleDateString(),
            s.rating_count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " · ⭐ ",
              (s.rating_sum / s.rating_count).toFixed(1),
              " (",
              s.rating_count,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          s.is_published && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { children: "Publicada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => remove(s.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
        ] })
      ] }, s.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "bottom-right" })
  ] });
}
export {
  StoryListPage as component
};
