"use client";

import { useState } from "react";
import {
  Calendar,
  Loader2,
  Pause,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type BudgetType,
  type ExperienceLevel,
  type RequirementItem,
  type RequirementStatus,
} from "@/lib/api";
import {
  BUSINESS_CONTENT_TYPES,
  EXPERIENCE_LEVEL_OPTIONS,
} from "@/lib/constants";
import {
  useCreateRequirementMutation,
  useMyRequirementsQuery,
  useUpdateRequirementMutation,
} from "@/hooks/use-requirements";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const emptyForm = {
  title: "",
  category: BUSINESS_CONTENT_TYPES[0] as string,
  description: "",
  deliverables: "",
  skills: [] as string[],
  budget: "",
  budgetType: "FIXED" as BudgetType,
  maxRevisions: 2,
  deadline: "",
  experienceLevel: "" as ExperienceLevel | "",
  status: "OPEN" as "OPEN" | "DRAFT",
};

const STATUS_BADGE: Record<RequirementStatus, string> = {
  OPEN: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  DRAFT: "border-border bg-muted text-muted-foreground",
  PAUSED: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  IN_PROGRESS: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  COMPLETED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  CLOSED: "border-border bg-muted/60 text-muted-foreground",
};

export function BusinessRequirementsView() {
  const { data: requirements = [], isLoading } = useMyRequirementsQuery();
  const createMutation = useCreateRequirementMutation();
  const updateMutation = useUpdateRequirementMutation();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RequirementItem | null>(null);
  const [skillInput, setSkillInput] = useState("");
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setSkillInput("");
    setOpen(true);
  };

  const openEdit = (item: RequirementItem) => {
    setEditing(item);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description,
      deliverables: item.deliverables,
      skills: item.skills || [],
      budget: item.budget,
      budgetType: item.budgetType,
      maxRevisions: item.maxRevisions,
      deadline: item.deadline ? item.deadline.slice(0, 10) : "",
      experienceLevel: (item.experienceLevel || "") as ExperienceLevel | "",
      status: item.status === "DRAFT" ? "DRAFT" : "OPEN",
    });
    setSkillInput("");
    setOpen(true);
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (!form.skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setForm((p) => ({ ...p, skills: [...p.skills, trimmed] }));
    }
    setSkillInput("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, payload: form });
        toast.success("Requirement updated.");
      } else {
        await createMutation.mutateAsync(form);
        toast.success("Work requirement posted!");
      }
      setOpen(false);
    } catch (err) {
      const firstFieldError =
        err instanceof ApiRequestError && err.fieldErrors
          ? Object.values(err.fieldErrors).flat()[0]
          : undefined;
      toast.error(
        firstFieldError ||
          (err instanceof ApiRequestError
            ? err.message
            : "Could not save requirement.")
      );
    }
  };

  const changeStatus = async (id: string, status: RequirementStatus) => {
    try {
      await updateMutation.mutateAsync({ id, payload: { status } });
      toast.success(`Requirement marked as ${status.toLowerCase()}.`);
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Publish work requirements with clear deliverables, budget, and revision terms.
        </p>
        <Button
          type="button"
          onClick={openCreate}
          className="min-h-[44px] rounded-xl font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4 mr-2" />
          Post Work Requirement
        </Button>
      </div>

      {isLoading ? (
        <div className="rounded-3xl border border-border bg-card/50 p-10 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : requirements.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/40 p-10 text-center">
          <h2 className="font-heading font-600 text-lg text-foreground">
            No work requirements posted yet
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mt-1.5 mb-5">
            Post your first requirement so vetted creators can review it and send work requests to your Messages inbox.
          </p>
          <Button onClick={openCreate} className="min-h-[44px] rounded-xl cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />
            Post Your First Work
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requirements.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium rounded-full border border-border bg-muted/60 px-2.5 py-0.5">
                    {item.category}
                  </span>
                  <span
                    className={`text-[11px] font-medium rounded-full border px-2.5 py-0.5 ${STATUS_BADGE[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="font-heading font-600 text-lg text-foreground leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-muted-foreground line-clamp-2">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-1 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {item.budget} ({item.budgetType.toLowerCase()})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5" />
                    {item.maxRevisions} revisions
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {item._count?.workRequests ?? 0} requests
                  </span>
                  {item.deadline && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(item.deadline).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-1.5 pt-3 border-t border-border/60">
                {item.status === "COMPLETED" ? (
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 py-1.5">
                    Work completed — requirement locked
                  </span>
                ) : item.status === "CLOSED" ? (
                  <span className="text-xs font-medium text-muted-foreground py-1.5">
                    Requirement closed
                  </span>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(item)}
                      className="min-h-[36px] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 mr-1.5" />
                      Edit
                    </Button>
                    {item.status === "OPEN" && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => void changeStatus(item.id, "PAUSED")}
                        className="min-h-[36px] cursor-pointer"
                      >
                        <Pause className="w-3.5 h-3.5 mr-1.5" />
                        Pause
                      </Button>
                    )}
                    {(item.status === "PAUSED" || item.status === "DRAFT") && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => void changeStatus(item.id, "OPEN")}
                        className="min-h-[36px] cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 mr-1.5" />
                        Open
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => void changeStatus(item.id, "CLOSED")}
                      className="min-h-[36px] text-destructive hover:text-destructive cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1.5" />
                      Close
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-6">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Work Requirement" : "Post Work Requirement"}
            </DialogTitle>
            <DialogDescription>
              Define the scope, deliverables, budget, and revision limit clearly for creators.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 mt-2">
            <div>
              <Label htmlFor="req-title">Work Title *</Label>
              <Input
                id="req-title"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. 5 Instagram Reels for Product Launch"
                className="mt-1.5"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="req-cat">Category *</Label>
                <CustomSelect
                  id="req-cat"
                  value={form.category}
                  onValueChange={(val) => setForm((p) => ({ ...p, category: val }))}
                  className="mt-1.5"
                  options={BUSINESS_CONTENT_TYPES.map((type) => ({
                    value: type,
                    label: type,
                  }))}
                />
              </div>
              <div>
                <Label htmlFor="req-exp">Experience Level</Label>
                <CustomSelect
                  id="req-exp"
                  value={form.experienceLevel || "ANY"}
                  onValueChange={(val) =>
                    setForm((p) => ({
                      ...p,
                      experienceLevel: (val === "ANY" ? "" : val) as ExperienceLevel | "",
                    }))
                  }
                  className="mt-1.5"
                  options={[
                    { value: "ANY", label: "Any level" },
                    ...EXPERIENCE_LEVEL_OPTIONS.map((opt) => ({
                      value: opt.value,
                      label: opt.label,
                    })),
                  ]}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="req-desc">Description & Requirements *</Label>
                <Textarea
                  id="req-desc"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Explain your brand, target audience, style, and expectations..."
                  className="mt-1.5 min-h-[92px]"
                  required
                />
              </div>

              <div>
                <Label htmlFor="req-deliv">Deliverables *</Label>
                <Textarea
                  id="req-deliv"
                  value={form.deliverables}
                  onChange={(e) => setForm((p) => ({ ...p, deliverables: e.target.value }))}
                  placeholder="e.g. 5 edited 9:16 Reels (30-45s) + raw footage"
                  className="mt-1.5 min-h-[92px]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="req-budget">Budget *</Label>
                <Input
                  id="req-budget"
                  value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  placeholder="e.g. ₹15,000"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label htmlFor="req-btype">Budget Type</Label>
                <CustomSelect
                  id="req-btype"
                  value={form.budgetType}
                  onValueChange={(val) =>
                    setForm((p) => ({ ...p, budgetType: val as BudgetType }))
                  }
                  className="mt-1.5"
                  options={[
                    { value: "FIXED", label: "Fixed" },
                    { value: "HOURLY", label: "Hourly" },
                    { value: "NEGOTIABLE", label: "Negotiable" },
                  ]}
                />
              </div>
              <div>
                <Label htmlFor="req-rev">Revisions Included</Label>
                <Input
                  id="req-rev"
                  type="number"
                  min={0}
                  max={10}
                  value={form.maxRevisions}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      maxRevisions: Number(e.target.value || 0),
                    }))
                  }
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="req-deadline">Deadline (Optional)</Label>
                <Input
                  id="req-deadline"
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm((p) => ({ ...p, deadline: e.target.value }))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="req-skill">Required Skills</Label>
                <div className="flex gap-2 mt-1.5">
                  <Input
                    id="req-skill"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Add skill"
                  />
                  <Button type="button" variant="outline" onClick={addSkill}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {form.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          skills: p.skills.filter((s) => s !== skill),
                        }))
                      }
                      aria-label={`Remove ${skill}`}
                      className="cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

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
                ) : editing ? (
                  "Save Changes"
                ) : (
                  "Publish Requirement"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
