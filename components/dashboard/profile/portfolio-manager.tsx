"use client";

import { useState } from "react";
import {
  ExternalLink,
  Eye,
  EyeOff,
  FolderPlus,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ApiRequestError, type PortfolioItem } from "@/lib/api";
import { CREATOR_CONTENT_TYPES } from "@/lib/constants";
import {
  useCreatePortfolioMutation,
  useDeletePortfolioMutation,
  useUpdatePortfolioMutation,
} from "@/hooks/use-profile";
import { ImageUpload } from "@/components/forms/image-upload";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const emptyPortfolioForm = {
  title: "",
  category: CREATOR_CONTENT_TYPES[0] as string,
  description: "",
  imageUrl: "",
  projectUrl: "",
  isPublic: true,
};

export function PortfolioManager({ items }: { items: PortfolioItem[] }) {
  const createMutation = useCreatePortfolioMutation();
  const updateMutation = useUpdatePortfolioMutation();
  const deleteMutation = useDeletePortfolioMutation();

  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [form, setForm] = useState(emptyPortfolioForm);

  const openCreate = () => {
    setEditingItem(null);
    setForm(emptyPortfolioForm);
    setOpen(true);
  };

  const openEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description || "",
      imageUrl: item.imageUrl || "",
      projectUrl: item.projectUrl || "",
      isPublic: item.isPublic,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Project title is required.");
      return;
    }

    try {
      if (editingItem) {
        await updateMutation.mutateAsync({
          id: editingItem.id,
          payload: form,
        });
        toast.success("Portfolio project updated.");
      } else {
        await createMutation.mutateAsync(form);
        toast.success("Portfolio project added.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError
          ? err.message
          : "Could not save portfolio project."
      );
    }
  };

  const handleTogglePublic = async (item: PortfolioItem) => {
    try {
      await updateMutation.mutateAsync({
        id: item.id,
        payload: { isPublic: !item.isPublic },
      });
      toast.success(
        !item.isPublic ? "Project is now public." : "Project hidden from public."
      );
    } catch {
      toast.error("Failed to update visibility.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Portfolio project deleted.");
    } catch {
      toast.error("Failed to delete project.");
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-600 text-lg text-foreground">
            Portfolio Projects
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Showcase past work you have completed. Kept separate from business requirements.
          </p>
        </div>

        <Button
          type="button"
          onClick={openCreate}
          className="min-h-[44px] rounded-xl cursor-pointer"
        >
          <FolderPlus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            No portfolio projects yet
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Add your best work so businesses can evaluate your quality before hiring.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border bg-background overflow-hidden flex flex-col max-w-sm w-full"
            >
              {item.imageUrl && (
                <div className="h-36 w-full bg-muted overflow-hidden border-b border-border/60 shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-medium rounded-full border border-border bg-muted/60 px-2 py-0.5">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      {item.isPublic ? (
                        <>
                          <Eye className="w-3 h-3" /> Public
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Hidden
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="font-heading font-600 text-sm text-foreground line-clamp-1">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1.5 border-t border-border/60 gap-2">
                  {item.projectUrl ? (
                    <a
                      href={item.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground hover:underline"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-muted-foreground">No link</span>
                  )}

                  <div className="flex items-center gap-0.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => void handleTogglePublic(item)}
                      aria-label={item.isPublic ? "Hide project" : "Make project public"}
                      className="w-8 h-8 cursor-pointer"
                    >
                      {item.isPublic ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(item)}
                      aria-label="Edit project"
                      className="w-8 h-8 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => void handleDelete(item.id)}
                      disabled={deleteMutation.isPending}
                      aria-label="Delete project"
                      className="w-8 h-8 text-destructive hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit Portfolio Project" : "Add Portfolio Project"}
            </DialogTitle>
            <DialogDescription>
              Add completed work samples to showcase your capabilities.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 mt-2">
            <div>
              <Label htmlFor="pf-title">Project Title *</Label>
              <Input
                id="pf-title"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Skincare Launch UGC Campaign"
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="pf-category">Category *</Label>
              <select
                id="pf-category"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {CREATOR_CONTENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="pf-desc">Description</Label>
              <Textarea
                id="pf-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="What you delivered, tools used, and results achieved..."
                className="mt-1.5 min-h-[84px]"
              />
            </div>

            <div>
              <Label className="mb-2 block">Project Thumbnail</Label>
              <ImageUpload
                value={form.imageUrl}
                onChange={(url) => setForm((p) => ({ ...p, imageUrl: url }))}
                label="Upload project image"
              />
            </div>

            <div>
              <Label htmlFor="pf-url">External Project URL</Label>
              <Input
                id="pf-url"
                type="url"
                value={form.projectUrl}
                onChange={(e) =>
                  setForm((p) => ({ ...p, projectUrl: e.target.value }))
                }
                placeholder="https://..."
                className="mt-1.5"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Show on public profile
                </p>
                <p className="text-xs text-muted-foreground">
                  Visible to businesses browsing professionals.
                </p>
              </div>
              <Switch
                checked={form.isPublic}
                onCheckedChange={(checked) =>
                  setForm((p) => ({ ...p, isPublic: checked }))
                }
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="min-h-[44px] cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="min-h-[44px] cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : editingItem ? (
                  "Save Changes"
                ) : (
                  "Add Project"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
