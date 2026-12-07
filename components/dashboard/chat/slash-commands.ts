import type { ChatAgreementSummary, RequestStatus, UserRole } from "@/lib/api";

export type SlashCommandId =
  | "work-on"
  | "work-start"
  | "submit"
  | "approve"
  | "revision"
  | "dispute";

export interface SlashCommandItem {
  id: SlashCommandId;
  command: `/${SlashCommandId}`;
  label: string;
  description: string;
  enabled: boolean;
  disabledReason?: string;
}

export function getAvailableSlashCommands(params: {
  role: UserRole;
  conversationStatus: RequestStatus;
  agreement: ChatAgreementSummary | null;
}): SlashCommandItem[] {
  const { role, conversationStatus, agreement } = params;
  if (conversationStatus !== "ACCEPTED") return [];

  const agrStatus = agreement?.status ?? null;
  const projStatus = agreement?.project?.status ?? null;
  const revUsed = agreement?.project?.revisionsUsed ?? 0;
  const revIncluded = agreement?.project?.revisionsIncluded ?? 0;

  if (role === "business") {
    const canWorkOn =
      !agrStatus || agrStatus === "CANCELLED" || agrStatus === "BRAND_APPROVED";
    const canReview = projStatus === "SUBMITTED_FOR_REVIEW";
    const hasRevisionsLeft = revUsed < revIncluded;
    const canDispute = Boolean(
      agreement?.project &&
        ["IN_PROGRESS", "SUBMITTED_FOR_REVIEW", "REVISION_REQUESTED", "COMPLETED"].includes(
          projStatus || ""
        )
    );

    const list: SlashCommandItem[] = [
      {
        id: "work-on",
        command: "/work-on",
        label: agrStatus === "BRAND_APPROVED" ? "Update Project Agreement" : "Create Project Agreement",
        description: "Lock deliverables, exact price, deadline, revisions & Business T&Cs",
        enabled: canWorkOn,
        disabledReason: canWorkOn ? undefined : `Agreement is already ${agrStatus?.toLowerCase()}`,
      },
      {
        id: "approve",
        command: "/approve",
        label: "Approve Final Delivery",
        description: "Verify delivery, unlock original HD files/links & queue creator payout",
        enabled: canReview,
        disabledReason: canReview ? undefined : "Available when creator submits work for review",
      },
      {
        id: "revision",
        command: "/revision",
        label: "Request Revision",
        description: `Send brief-based revision notes (${revUsed}/${revIncluded} used)`,
        enabled: canReview && hasRevisionsLeft,
        disabledReason: !canReview
          ? "Available when creator submits work for review"
          : !hasRevisionsLeft
            ? `All ${revIncluded} included revisions used`
            : undefined,
      },
      {
        id: "dispute",
        command: "/dispute",
        label: "Raise Protected Dispute",
        description: "Freeze payout for WeColax Admin audit of chat, agreement & deliverables",
        enabled: canDispute,
        disabledReason: canDispute ? undefined : "Available once project work has started",
      },
    ];
    return list;
  }

  const canWorkStart = agrStatus === "PAYMENT_SECURED";
  const canSubmit = projStatus === "IN_PROGRESS" || projStatus === "REVISION_REQUESTED";
  const canCreatorDispute = Boolean(
    agreement?.project &&
      ["IN_PROGRESS", "SUBMITTED_FOR_REVIEW", "REVISION_REQUESTED"].includes(projStatus || "")
  );

  return [
    {
      id: "work-start",
      command: "/work-start",
      label: "Accept Terms & Start Work",
      description: "Verify Payment Secured, sign Creator T&Cs & start project",
      enabled: canWorkStart,
      disabledReason:
        agrStatus === "ACTIVE"
          ? "Project already started"
          : "Unlocked once Business locks agreement and completes Payment Secured",
    },
    {
      id: "submit",
      command: "/submit",
      label: "Submit Work Deliverables",
      description: "Upload vault files / external links (hidden behind 48h review until approved)",
      enabled: canSubmit,
      disabledReason:
        projStatus === "SUBMITTED_FOR_REVIEW"
          ? "Already submitted — awaiting Business review"
          : "Available while project is In Progress or Revision Requested",
    },
    {
      id: "dispute",
      command: "/dispute",
      label: "Raise Protected Dispute",
      description: "Escalate unfair rejection or silent review to WeColax Admin",
      enabled: canCreatorDispute,
      disabledReason: canCreatorDispute
        ? undefined
        : "Available once project work has started",
    },
  ];
}
