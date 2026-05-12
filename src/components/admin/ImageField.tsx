import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ImagePlus, X } from "lucide-react";

interface Props {
  value?: string | null;
  onChange: (dataUrl: string | null) => void;
  /** Max dimension in pixels (image is downscaled to fit). */
  maxSize?: number;
}

async function fileToDownscaledDataUrl(file: File, maxSize: number): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error("invalid image"));
    i.src = dataUrl;
  });
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function ImageField({ value, onChange, maxSize = 320 }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-2">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border bg-muted/30">
        {value ? (
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-muted-foreground">
            <ImagePlus className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <Button
          size="sm"
          variant="outline"
          className="h-7"
          onClick={() => inputRef.current?.click()}
        >
          {value ? "Cambiar" : "Subir imagen"}
        </Button>
        {value && (
          <Button
            size="sm"
            variant="ghost"
            className="h-7"
            onClick={() => onChange(null)}
          >
            <X className="h-3 w-3" /> Quitar
          </Button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          try {
            const url = await fileToDownscaledDataUrl(f, maxSize);
            onChange(url);
          } catch (err) {
            console.error(err);
          }
        }}
      />
    </div>
  );
}
