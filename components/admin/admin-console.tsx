"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  CreditCard,
  ExternalLink,
  Eye,
  History,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  adminLogin,
  adminLogout,
  adminMe,
  getAdminAuditLogs,
  getAdminBusinessDetail,
  getAdminBusinesses,
  getAdminChatDetail,
  getAdminChats,
  getAdminCreatorDetail,
  getAdminCreators,
  getAdminDisputes,
  getAdminOverview,
  getAdminPayments,
  getAdminSettings,
  refundAdminPayment,
  releaseAdminPayment,
  resolveAdminDispute,
  retryAdminTransfer,
  updateAdminBusiness,
  updateAdminCreator,
  updateAdminSettings,
  type AdminAuditLogItem,
  type AdminBusinessDetail,
  type AdminBusinessItem,
  type AdminChatDetail,
  type AdminChatSummary,
  type AdminCreatorDetail,
  type AdminCreatorItem,
  type AdminDisputeItem,
  type AdminOverviewData,
  type AdminPaymentItem,
  type PlatformSettingsData,
} from "@/lib/admin-api";
import { ApiRequestError } from "@/lib/api";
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
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { cn } from "@/lib/utils";

type AdminTab =
  | "overview"
  | "settings"
  | "creators"
  | "businesses"
  | "payments"
  | "chats"
  | "disputes"
  | "audit";

const formatInr = (paise: number) =>
  `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const formatDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

export function AdminConsole() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Data states
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [settings, setSettings] = useState<PlatformSettingsData | null>(null);
  const [creators, setCreators] = useState<AdminCreatorItem[]>([]);
  const [businesses, setBusinesses] = useState<AdminBusinessItem[]>([]);
  const [payments, setPayments] = useState<AdminPaymentItem[]>([]);
  const [chats, setChats] = useState<AdminChatSummary[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chatDetail, setChatDetail] = useState<AdminChatDetail | null>(null);
  const [loadingChatDetail, setLoadingChatDetail] = useState(false);
  const [disputes, setDisputes] = useState<AdminDisputeItem[]>([]);
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLogItem[]>([]);
  const [creatorDetail, setCreatorDetail] = useState<AdminCreatorDetail | null>(null);
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);
  const [businessDetail, setBusinessDetail] = useState<AdminBusinessDetail | null>(null);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);
  const [loadingUserDetail, setLoadingUserDetail] = useState(false);
  const creatorDetailCacheRef = useRef<Map<string, AdminCreatorDetail>>(new Map());
  const businessDetailCacheRef = useRef<Map<string, AdminBusinessDetail>>(new Map());

  // Filters
  const [creatorQuery, setCreatorQuery] = useState("");
  const [creatorStatus, setCreatorStatus] = useState("all");
  const [businessQuery, setBusinessQuery] = useState("");
  const [businessStatus, setBusinessStatus] = useState("all");
  const [paymentQuery, setPaymentQuery] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [chatQuery, setChatQuery] = useState("");
  const [chatStatus, setChatStatus] = useState("all");
  const [chatFilterMode, setChatFilterMode] = useState("all");

  // Settings form state
  const [feePercent, setFeePercent] = useState("0");
  const [minFeeInr, setMinFeeInr] = useState("0");
  const [reviewWindowDays, setReviewWindowDays] = useState("5");
  const [clearanceHoldHours, setClearanceHoldHours] = useState("48");
  const [savingSettings, setSavingSettings] = useState(false);

  // Dispute resolution form
  const [resolutionOutcome, setResolutionOutcome] = useState<
    "RESOLVED_REFUND_BRAND" | "RESOLVED_RELEASE_CREATOR" | "RESOLVED_SPLIT"
  >("RESOLVED_RELEASE_CREATOR");
  const [resolutionNote, setResolutionNote] = useState("");
  const [resolvingDispute, setResolvingDispute] = useState(false);

  useEffect(() => {
    let mounted = true;
    adminMe()
      .then(() => {
        if (mounted) setAuthenticated(true);
      })
      .catch(() => {
        if (mounted) setAuthenticated(false);
      })
      .finally(() => {
        if (mounted) setAuthChecked(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const loadActiveTab = useCallback(async () => {
    if (!authenticated) return;
    setLoading(true);
    setLoadError(null);
    try {
      if (tab === "overview") {
        const data = await getAdminOverview();
        setOverview(data);
      } else if (tab === "settings") {
        const s = await getAdminSettings();
        setSettings(s);
        setFeePercent(String(s.platformFeePercent));
        setMinFeeInr(String(s.minPlatformFeeInr));
        setReviewWindowDays(String(s.reviewWindowDays));
        setClearanceHoldHours(String(s.clearanceHoldHours));
      } else if (tab === "creators") {
        setCreators(
          await getAdminCreators({
            status: creatorStatus,
            q: creatorQuery || undefined,
          })
        );
      } else if (tab === "businesses") {
        setBusinesses(
          await getAdminBusinesses({
            status: businessStatus,
            q: businessQuery || undefined,
          })
        );
      } else if (tab === "payments") {
        setPayments(
          await getAdminPayments({
            status: paymentStatus,
            q: paymentQuery || undefined,
          })
        );
      } else if (tab === "chats") {
        const list = await getAdminChats({
          q: chatQuery || undefined,
          status: chatStatus,
          hasProject: chatFilterMode === "project" ? "true" : undefined,
          hasDispute: chatFilterMode === "dispute" ? "true" : undefined,
        });
        setChats(list);
      } else if (tab === "disputes") {
        const list = await getAdminDisputes();
        setDisputes(list);
        if (list.length > 0 && !selectedDisputeId) {
          setSelectedDisputeId(list[0].id);
        }
      } else if (tab === "audit") {
        setAuditLogs(await getAdminAuditLogs(150));
      }
    } catch (err) {
      const msg =
        err instanceof ApiRequestError ? err.message : "Failed to load data.";
      setLoadError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [
    authenticated,
    tab,
    creatorStatus,
    creatorQuery,
    businessStatus,
    businessQuery,
    paymentStatus,
    paymentQuery,
    chatQuery,
    chatStatus,
    chatFilterMode,
    selectedDisputeId,
  ]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (active) void loadActiveTab();
    }, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadActiveTab]);

  const handleSelectChat = useCallback(async (conversationId: string) => {
    setSelectedChatId(conversationId);
    setLoadingChatDetail(true);
    try {
      const detail = await getAdminChatDetail(conversationId);
      setChatDetail(detail);
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError
          ? err.message
          : "Could not load chat history."
      );
    } finally {
      setLoadingChatDetail(false);
    }
  }, []);

  const openCreatorDetail = async (id: string) => {
    const cached = creatorDetailCacheRef.current.get(id);
    setCreatorDetail(cached ?? null);
    setCreatorModalOpen(true);
    setLoadingUserDetail(!cached);
    try {
      const fresh = await getAdminCreatorDetail(id);
      creatorDetailCacheRef.current.set(id, fresh);
      setCreatorDetail(fresh);
    } catch (err) {
      if (!cached) setCreatorModalOpen(false);
      toast.error(err instanceof ApiRequestError ? err.message : "Could not load creator details.");
    } finally {
      setLoadingUserDetail(false);
    }
  };

  const openBusinessDetail = async (id: string) => {
    const cached = businessDetailCacheRef.current.get(id);
    setBusinessDetail(cached ?? null);
    setBusinessModalOpen(true);
    setLoadingUserDetail(!cached);
    try {
      const fresh = await getAdminBusinessDetail(id);
      businessDetailCacheRef.current.set(id, fresh);
      setBusinessDetail(fresh);
    } catch (err) {
      if (!cached) setBusinessModalOpen(false);
      toast.error(err instanceof ApiRequestError ? err.message : "Could not load business details.");
    } finally {
      setLoadingUserDetail(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput) return;
    setLoggingIn(true);
    try {
      await adminLogin(emailInput.trim(), passwordInput);
      setAuthenticated(true);
      setPasswordInput("");
      toast.success("Signed in to WeColax Admin Console.");
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError
          ? err.message
          : "Invalid admin email or password."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    setAuthenticated(false);
    toast.success("Signed out.");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const updated = await updateAdminSettings({
        platformFeePercent: Number(feePercent),
        minPlatformFeeInr: Number(minFeeInr),
        reviewWindowDays: Number(reviewWindowDays),
        clearanceHoldHours: Number(clearanceHoldHours),
      });
      setSettings(updated);
      toast.success("Platform settings saved.");
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError ? err.message : "Could not save settings."
      );
    } finally {
      setSavingSettings(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-sm space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-foreground text-background flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-heading font-700 text-xl text-foreground">
                WeColax Admin Console
              </h1>
              <p className="text-xs text-muted-foreground">
                Platform operations, fees, verification, chats & disputes
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="admin-email">Admin Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@wecolax.com"
                autoComplete="email"
                autoFocus
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin-password">Admin Password</Label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  id="admin-password"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter ADMIN_PASSWORD"
                  autoComplete="current-password"
                  className="pl-9"
                  required
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loggingIn || !emailInput.trim() || !passwordInput}
            className="w-full rounded-xl cursor-pointer"
          >
            {loggingIn ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : null}
            Sign in as Admin
          </Button>
        </form>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "settings", label: "Fees & Rules", icon: <Settings className="w-4 h-4" /> },
    { id: "creators", label: "Creators", icon: <Users className="w-4 h-4" /> },
    { id: "businesses", label: "Businesses", icon: <Building2 className="w-4 h-4" /> },
    { id: "payments", label: "Payments", icon: <CreditCard className="w-4 h-4" /> },
    { id: "chats", label: "Chats History", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "disputes", label: "Disputes", icon: <AlertTriangle className="w-4 h-4" /> },
    { id: "audit", label: "Audit Log", icon: <History className="w-4 h-4" /> },
  ];

  const activeDispute =
    disputes.find((d) => d.id === selectedDisputeId) || disputes[0] || null;

  const activeTabMeta = tabs.find((t) => t.id === tab) || tabs[0];

  return (
    <div className="min-h-screen bg-muted/20 text-foreground flex flex-col lg:flex-row">
      {/* Desktop Curved Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden lg:block lg:shrink-0 lg:sticky lg:top-0 lg:h-screen lg:p-3 transition-all duration-200",
          sidebarCollapsed ? "lg:w-[88px]" : "lg:w-72"
        )}
      >
        <div className="h-full flex flex-col rounded-3xl border border-border bg-background shadow-sm overflow-hidden">
          <div
            className={cn(
              "px-3.5 py-4 border-b border-border flex items-center gap-2.5",
              sidebarCollapsed ? "justify-center flex-col gap-2" : "justify-between"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-foreground text-background flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="font-heading font-700 text-sm leading-tight truncate">
                    WeColax Admin
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    Super-Console
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="w-8 h-8 rounded-xl border border-border bg-muted/50 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav className="flex-1 p-2.5 space-y-1 overflow-y-auto">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                title={sidebarCollapsed ? item.label : undefined}
                onClick={() => setTab(item.id)}
                className={cn(
                  "w-full flex items-center rounded-2xl text-xs font-medium transition-colors cursor-pointer",
                  sidebarCollapsed
                    ? "justify-center px-2 py-2.5"
                    : "gap-2.5 px-3.5 py-2.5",
                  tab === item.id
                    ? "bg-foreground text-background shadow-xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span className="shrink-0">{item.icon}</span>
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-2.5 border-t border-border space-y-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              title={sidebarCollapsed ? "Refresh Data" : undefined}
              onClick={loadActiveTab}
              className={cn(
                "w-full rounded-2xl cursor-pointer",
                sidebarCollapsed ? "justify-center px-0" : "justify-start"
              )}
            >
              <RefreshCw
                className={cn(
                  "w-3.5 h-3.5 shrink-0",
                  !sidebarCollapsed && "mr-2",
                  loading && "animate-spin"
                )}
              />
              {!sidebarCollapsed && "Refresh Data"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              title={sidebarCollapsed ? "Logout" : undefined}
              onClick={handleLogout}
              className={cn(
                "w-full rounded-2xl text-muted-foreground hover:text-foreground cursor-pointer",
                sidebarCollapsed ? "justify-center px-0" : "justify-start"
              )}
            >
              <LogOut
                className={cn("w-3.5 h-3.5 shrink-0", !sidebarCollapsed && "mr-2")}
              />
              {!sidebarCollapsed && "Logout"}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (Mobile Nav + Active Section Header) */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="lg:hidden w-8 h-8 rounded-xl bg-foreground text-background flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-heading font-700 text-base leading-tight truncate">
                  {activeTabMeta.label}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  WeColax Platform Oversight & Controls
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {loading && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Loading...
                </span>
              )}
              <div className="flex lg:hidden items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={loadActiveTab}
                className="rounded-xl cursor-pointer"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="rounded-xl cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </Button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Bar */}
          <div className="lg:hidden px-4 sm:px-6 flex items-center gap-1 overflow-x-auto pb-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                  tab === item.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {loadError && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-destructive">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{loadError}</span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void loadActiveTab()}
              className="rounded-xl shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Retry
            </Button>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === "overview" && loading && !overview && (
          <OverviewSkeleton />
        )}
        {tab === "overview" && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total GMV" value={formatInr(overview.financials.totalGmvPaise)} sub="Non-refunded payments" />
              <StatCard label="Platform Fee Revenue" value={formatInr(overview.financials.totalPlatformFeePaise)} sub="Earned commission" />
              <StatCard label="Currently Held" value={formatInr(overview.financials.securedPaise + overview.financials.releasePendingPaise)} sub={`${formatInr(overview.financials.releasePendingPaise)} in clearance`} />
              <StatCard label="Released to Creators" value={formatInr(overview.financials.releasedPaise)} sub={`Refunded: ${formatInr(overview.financials.refundedPaise)}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Creators" value={String(overview.users.totalCreators)} sub={`${overview.users.pendingCreators} pending · ${overview.users.verifiedCreators} verified`} />
              <StatCard label="Businesses" value={String(overview.users.totalBusinesses)} sub={`${overview.users.pendingBusinesses} pending · ${overview.users.verifiedBusinesses} verified`} />
              <StatCard label="Conversations" value={String(overview.marketplace.totalConversations)} sub={`${overview.marketplace.totalMessages} total messages`} />
              <StatCard label="Projects & Disputes" value={`${overview.marketplace.activeProjects} active`} sub={`${overview.marketplace.completedProjects} completed · ${overview.marketplace.openDisputes} open disputes`} />
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
              <h2 className="font-heading font-600 text-sm">Recent Admin Activity</h2>
              {overview.recentLogs.length === 0 ? (
                <p className="text-xs text-muted-foreground">No admin actions logged yet.</p>
              ) : (
                <div className="divide-y divide-border">
                  {overview.recentLogs.map((log) => (
                    <div key={log.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                      <div className="min-w-0">
                        <span className="font-semibold text-foreground mr-2">[{log.action}]</span>
                        <span className="text-muted-foreground">{log.summary}</span>
                      </div>
                      <span className="text-[11px] text-muted-foreground shrink-0">
                        {formatDate(log.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === "settings" && loading && !settings && (
          <SettingsSkeleton />
        )}
        {tab === "settings" && (!loading || settings) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveSettings}
              className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 space-y-5"
            >
              <div>
                <h2 className="font-heading font-600 text-lg">Platform Commission & Escrow Rules</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Changes apply immediately to new <code className="px-1 py-0.5 rounded bg-muted">/work-on</code> agreements and <code className="px-1 py-0.5 rounded bg-muted">/approve</code> clearance windows. Existing funded agreements keep their locked snapshots.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="fee-pct">Platform Fee (%)</Label>
                  <Input
                    id="fee-pct"
                    type="number"
                    min={0}
                    max={30}
                    step="0.5"
                    value={feePercent}
                    onChange={(e) => setFeePercent(e.target.value)}
                  />
                  <p className="text-[11px] text-muted-foreground">0% to 30% deducted from agreed amount</p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="min-fee">Minimum Platform Fee (₹)</Label>
                  <Input
                    id="min-fee"
                    type="number"
                    min={0}
                    max={10000}
                    value={minFeeInr}
                    onChange={(e) => setMinFeeInr(e.target.value)}
                  />
                  <p className="text-[11px] text-muted-foreground">Applied only when Platform Fee % &gt; 0</p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="review-days">Review Window (Days)</Label>
                  <Input
                    id="review-days"
                    type="number"
                    min={1}
                    max={30}
                    value={reviewWindowDays}
                    onChange={(e) => setReviewWindowDays(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="clearance-hours">Post-Approval Clearance Hold (Hours)</Label>
                  <Input
                    id="clearance-hours"
                    type="number"
                    min={0}
                    max={168}
                    value={clearanceHoldHours}
                    onChange={(e) => setClearanceHoldHours(e.target.value)}
                  />
                </div>
              </div>

              {settings && (
                <p className="text-[11px] text-muted-foreground">
                  Last updated: {formatDate(settings.updatedAt)}
                </p>
              )}

              <Button type="submit" disabled={savingSettings} className="rounded-xl cursor-pointer">
                {savingSettings ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Save Platform Settings
              </Button>
            </form>

            {(() => {
              const pct = Math.max(0, Math.min(30, Number(feePercent) || 0));
              const minInr = Math.max(0, Number(minFeeInr) || 0);
              const sampleDealInr = 10000;
              const sampleFeeInr =
                pct > 0
                  ? Math.min(sampleDealInr, Math.max(Math.round((sampleDealInr * pct) / 100), minInr))
                  : 0;
              const sampleNetInr = Math.max(0, sampleDealInr - sampleFeeInr);
              return (
                <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 space-y-4">
                  <div>
                    <h3 className="font-heading font-600 text-base">Live Fee & Rule Preview</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Simulated breakdown for a ₹10,000 agreement
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Agreed Deal Amount</span>
                      <span className="font-semibold">₹{sampleDealInr.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">WeColax Platform Fee ({pct}%)</span>
                      <span className="font-semibold text-foreground">- ₹{sampleFeeInr.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="border-t border-border pt-2 flex items-center justify-between">
                      <span className="font-medium text-foreground">Creator Net Payout</span>
                      <span className="font-heading font-700 text-sm text-emerald-600 dark:text-emerald-400">
                        ₹{sampleNetInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p>
                      • Business review window: <strong className="text-foreground">{Number(reviewWindowDays) || 5} days</strong> per submission
                    </p>
                    <p>
                      • Post-approval clearance hold: <strong className="text-foreground">{Number(clearanceHoldHours) || 0} hours</strong> before payout release
                    </p>
                    <p>
                      • Existing funded agreements remain locked at their original fee snapshot.
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* CREATORS TAB */}
        {tab === "creators" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={creatorQuery}
                  onChange={(e) => setCreatorQuery(e.target.value)}
                  placeholder="Search creator name, email, city..."
                  className="pl-9"
                />
              </div>
              <div className="w-full sm:w-48">
                <CustomSelect
                  value={creatorStatus}
                  onValueChange={setCreatorStatus}
                  options={[
                    { value: "all", label: "All Statuses" },
                    { value: "pending", label: "Pending" },
                    { value: "approved", label: "Approved" },
                    { value: "suspended", label: "Suspended" },
                    { value: "rejected", label: "Rejected" },
                  ]}
                />
              </div>
            </div>

            {loading && creators.length === 0 ? (
              <ListSkeleton count={5} />
            ) : creators.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
                No creators found matching your filters.
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-3">
              {creators.map((c) => (
                <div key={c.id} className="rounded-2xl border border-border bg-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-sm">{c.displayName || c.fullName}</p>
                      {c.isVerified && <VerifiedBadge />}
                      <span className="text-[11px] rounded-full border border-border bg-muted px-2 py-0.5 uppercase">
                        {c.status}
                      </span>
                      <span className="text-[11px] rounded-full border border-border px-2 py-0.5">
                        Payout: {c.payoutStatus}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {c.email} · {c.whatsapp} · {[c.city, c.country].filter(Boolean).join(", ")}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Portfolio: {c.portfolioCount} · Projects: {c.projectsCount} · Requests: {c.workRequestsCount}
                      {c.razorpayAccountId ? ` · Route: ${c.razorpayAccountId}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => void openCreatorDetail(c.id)}
                      className="rounded-xl cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1.5" />
                      View Details
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={c.isVerified ? "secondary" : "outline"}
                      onClick={async () => {
                        await updateAdminCreator(c.id, { isVerified: !c.isVerified });
                        toast.success(c.isVerified ? "Badge removed." : "Verified badge granted.");
                        loadActiveTab();
                      }}
                      className="rounded-xl cursor-pointer"
                    >
                      <BadgeCheck className="w-3.5 h-3.5 mr-1.5" />
                      {c.isVerified ? "Unverify" : "Verify Badge"}
                    </Button>
                    {c.status !== "approved" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={async () => {
                          await updateAdminCreator(c.id, { status: "approved" });
                          toast.success("Creator approved.");
                          loadActiveTab();
                        }}
                        className="rounded-xl cursor-pointer"
                      >
                        Approve
                      </Button>
                    )}
                    {c.status !== "suspended" && (
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          await updateAdminCreator(c.id, { status: "suspended" });
                          toast.success("Creator suspended.");
                          loadActiveTab();
                        }}
                        className="rounded-xl cursor-pointer"
                      >
                        Suspend
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}

        {/* BUSINESSES TAB */}
        {tab === "businesses" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={businessQuery}
                  onChange={(e) => setBusinessQuery(e.target.value)}
                  placeholder="Search business name, email, city..."
                  className="pl-9"
                />
              </div>
              <div className="w-full sm:w-48">
                <CustomSelect
                  value={businessStatus}
                  onValueChange={setBusinessStatus}
                  options={[
                    { value: "all", label: "All Statuses" },
                    { value: "pending", label: "Pending" },
                    { value: "approved", label: "Approved" },
                    { value: "suspended", label: "Suspended" },
                    { value: "rejected", label: "Rejected" },
                  ]}
                />
              </div>
            </div>

            {loading && businesses.length === 0 ? (
              <ListSkeleton count={5} />
            ) : businesses.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
                No businesses found matching your filters.
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-3">
              {businesses.map((b) => (
                <div key={b.id} className="rounded-2xl border border-border bg-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-sm">{b.businessName}</p>
                      {b.isVerified && <VerifiedBadge />}
                      <span className="text-[11px] rounded-full border border-border bg-muted px-2 py-0.5 uppercase">
                        {b.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {b.email} · {b.whatsapp} · {[b.city, b.country].filter(Boolean).join(", ")}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Requirements: {b.requirementsCount} · Projects: {b.projectsCount}
                      {b.monthlyBudget ? ` · Budget: ${b.monthlyBudget}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => void openBusinessDetail(b.id)}
                      className="rounded-xl cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1.5" />
                      View Details
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={b.isVerified ? "secondary" : "outline"}
                      onClick={async () => {
                        await updateAdminBusiness(b.id, { isVerified: !b.isVerified });
                        toast.success(b.isVerified ? "Badge removed." : "Verified badge granted.");
                        loadActiveTab();
                      }}
                      className="rounded-xl cursor-pointer"
                    >
                      <BadgeCheck className="w-3.5 h-3.5 mr-1.5" />
                      {b.isVerified ? "Unverify" : "Verify Badge"}
                    </Button>
                    {b.status !== "approved" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={async () => {
                          await updateAdminBusiness(b.id, { status: "approved" });
                          toast.success("Business approved.");
                          loadActiveTab();
                        }}
                        className="rounded-xl cursor-pointer"
                      >
                        Approve
                      </Button>
                    )}
                    {b.status !== "suspended" && (
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          await updateAdminBusiness(b.id, { status: "suspended" });
                          toast.success("Business suspended.");
                          loadActiveTab();
                        }}
                        className="rounded-xl cursor-pointer"
                      >
                        Suspend
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}

        {/* PAYMENTS TAB */}
        {tab === "payments" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={paymentQuery}
                  onChange={(e) => setPaymentQuery(e.target.value)}
                  placeholder="Search agreement, Razorpay ID, brand, creator..."
                  className="pl-9"
                />
              </div>
              <div className="w-full sm:w-52">
                <CustomSelect
                  value={paymentStatus}
                  onValueChange={setPaymentStatus}
                  options={[
                    { value: "all", label: "All Payment Statuses" },
                    { value: "SECURED", label: "Secured" },
                    { value: "RELEASE_PENDING", label: "Release Pending" },
                    { value: "RELEASED", label: "Released" },
                    { value: "REFUNDED", label: "Refunded" },
                    { value: "PENDING", label: "Pending" },
                  ]}
                />
              </div>
            </div>

            {loading && payments.length === 0 ? (
              <ListSkeleton count={4} />
            ) : payments.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
                No payments recorded yet.
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-3">
              {payments.map((p) => (
                <div key={p.id} className="rounded-2xl border border-border bg-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-sm">{p.agreementTitle}</p>
                      <span className="text-[11px] rounded-full border border-border bg-muted px-2 py-0.5 font-medium">
                        {p.status}
                      </span>
                      <span className="text-[11px] text-muted-foreground">({p.provider})</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Brand: {p.business.businessName} → Creator: {p.creator.name} ({p.creator.payoutStatus})
                    </p>
                    <p className="text-xs">
                      Gross: <strong>{formatInr(p.amountPaise)}</strong> · Fee: <strong>{formatInr(p.platformFeePaise)}</strong> · Net Creator: <strong>{formatInr(p.creatorPayoutPaise)}</strong>
                    </p>
                    {p.transferError && (
                      <p className="text-[11px] text-destructive">Transfer Error: {p.transferError}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {["SECURED", "RELEASE_PENDING"].includes(p.status) && (
                      <>
                        <Button
                          type="button"
                          size="sm"
                          onClick={async () => {
                            await releaseAdminPayment(p.id, "Admin manual release");
                            toast.success("Payout released.");
                            loadActiveTab();
                          }}
                          className="rounded-xl cursor-pointer"
                        >
                          Force Release
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          onClick={async () => {
                            await refundAdminPayment(p.id, "Admin manual refund");
                            toast.success("Payment refunded.");
                            loadActiveTab();
                          }}
                          className="rounded-xl cursor-pointer"
                        >
                          Force Refund
                        </Button>
                        {!p.razorpayTransferId && (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={async () => {
                              const res = await retryAdminTransfer(p.id);
                              toast.success(`Transfer status: ${res.routeStatus}`);
                              loadActiveTab();
                            }}
                            className="rounded-xl cursor-pointer"
                          >
                            Retry Transfer
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}

        {/* CHATS HISTORY TAB */}
        {tab === "chats" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={chatQuery}
                  onChange={(e) => setChatQuery(e.target.value)}
                  placeholder="Search creator, business, work title..."
                  className="pl-9"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <CustomSelect
                  value={chatStatus}
                  onValueChange={setChatStatus}
                  options={[
                    { value: "all", label: "All Threads" },
                    { value: "ACCEPTED", label: "Accepted" },
                    { value: "PENDING", label: "Pending" },
                    { value: "REJECTED", label: "Rejected" },
                  ]}
                />
                <CustomSelect
                  value={chatFilterMode}
                  onValueChange={setChatFilterMode}
                  options={[
                    { value: "all", label: "Everything" },
                    { value: "project", label: "Has Project" },
                    { value: "dispute", label: "Has Dispute" },
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-border bg-card divide-y divide-border max-h-[70vh] overflow-y-auto">
                {chats.length === 0 ? (
                  <p className="p-6 text-xs text-muted-foreground text-center">No conversations found.</p>
                ) : (
                  chats.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => void handleSelectChat(c.id)}
                      className={cn(
                        "w-full text-left p-4 space-y-1 transition-colors cursor-pointer",
                        selectedChatId === c.id ? "bg-muted/80" : "hover:bg-muted/40"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold truncate">
                          {c.business.businessName} ↔ {c.creator.name}
                        </p>
                        <span className="text-[10px] rounded-full border border-border px-2 py-0.5">
                          {c.messagesCount} msgs
                        </span>
                      </div>
                      <p className="text-xs text-foreground truncate">{c.requirement.title}</p>
                      {c.lastMessage && (
                        <p className="text-[11px] text-muted-foreground truncate">
                          [{c.lastMessage.senderRole}] {c.lastMessage.content}
                        </p>
                      )}
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1">
                        <span>{c.status}{c.latestProject ? ` · Project: ${c.latestProject.status}` : ""}</span>
                        <span>{formatDate(c.lastMessageAt)}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-5 max-h-[80vh] overflow-y-auto">
              {!selectedChatId ? (
                <div className="h-64 flex items-center justify-center text-xs text-muted-foreground">
                  Select a conversation on the left to inspect its complete chat & deliverable history.
                </div>
              ) : loadingChatDetail ? (
                <div className="h-64 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                </div>
              ) : chatDetail ? (
                <div className="space-y-5">
                  <div className="border-b border-border pb-3 space-y-1">
                    <h3 className="font-heading font-600 text-base">{chatDetail.requirement.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      Brand: <strong>{chatDetail.business.businessName}</strong> ({chatDetail.business.email} · {chatDetail.business.whatsapp})
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Creator: <strong>{chatDetail.creator.name}</strong> ({chatDetail.creator.email} · {chatDetail.creator.whatsapp})
                    </p>
                  </div>

                  {/* Decrypted Deliverables if any */}
                  {chatDetail.projects.some((p) => p.deliverables.length > 0) && (
                    <div className="rounded-xl border border-border bg-muted/30 p-3 space-y-2">
                      <p className="text-xs font-semibold">Submitted Deliverables (Decrypted for Admin)</p>
                      {chatDetail.projects.flatMap((p) =>
                        p.deliverables.map((d) => (
                          <div key={d.id} className="text-xs space-y-1 border-t border-border/60 pt-2">
                            <p className="font-medium">v{d.version} — {d.notes}</p>
                            {d.unlockedLinks.map((lnk, idx) => (
                              <a
                                key={idx}
                                href={lnk.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-sky-600 hover:underline mr-3"
                              >
                                <ExternalLink className="w-3 h-3" />
                                {lnk.label || lnk.url}
                              </a>
                            ))}
                            {d.files.map((f, idx) =>
                              f.url ? (
                                <a
                                  key={idx}
                                  href={f.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-emerald-600 hover:underline mr-3"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  {f.originalName || f.name || `File ${idx + 1}`}
                                </a>
                              ) : null
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Chronological Messages */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold">Full Message Timeline ({chatDetail.messages.length})</p>
                    {chatDetail.messages.map((m) => (
                      <div key={m.id} className="rounded-xl border border-border p-3 space-y-1 text-xs">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                          <span className="font-semibold uppercase text-foreground">
                            {m.senderRole} · {m.type}
                          </span>
                          <span>{formatDate(m.createdAt)}</span>
                        </div>
                        <p className="whitespace-pre-wrap text-foreground">{m.content}</p>
                        {m.attachmentUrl && (
                          <a
                            href={m.attachmentUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sky-600 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Attachment ({m.attachmentType || "file"})
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* DISPUTES TAB */}
        {tab === "disputes" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-4 rounded-2xl border border-border bg-card divide-y divide-border max-h-[78vh] overflow-y-auto">
              {disputes.length === 0 ? (
                <p className="p-6 text-xs text-muted-foreground text-center">No disputes raised.</p>
              ) : (
                disputes.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDisputeId(d.id)}
                    className={cn(
                      "w-full text-left p-4 space-y-1 cursor-pointer",
                      activeDispute?.id === d.id ? "bg-muted/80" : "hover:bg-muted/40"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{d.agreement.title}</span>
                      <span className="text-[10px] rounded-full border border-border px-2 py-0.5">
                        {d.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate">
                      Raised by {d.raisedByRole}: {d.reason}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-border bg-card p-5 space-y-5">
              {!activeDispute ? (
                <p className="text-xs text-muted-foreground">Select a dispute to inspect evidence.</p>
              ) : (
                <>
                  <div className="border-b border-border pb-3 space-y-1">
                    <h3 className="font-heading font-600 text-base">{activeDispute.agreement.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      Status: <strong>{activeDispute.status}</strong> · Raised by <strong>{activeDispute.raisedByRole}</strong> · Amount: <strong>{formatInr(activeDispute.agreement.agreedAmountPaise)}</strong>
                    </p>
                    <p className="text-xs"><strong>Reason:</strong> {activeDispute.reason}</p>
                    <p className="text-xs text-muted-foreground">{activeDispute.evidenceNotes}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold">Decrypted Deliverables ({activeDispute.project.deliverables.length})</p>
                    {activeDispute.project.deliverables.map((del) => (
                      <div key={del.id} className="rounded-xl border border-border p-3 text-xs space-y-1">
                        <p className="font-medium">v{del.version} — {del.notes}</p>
                        {del.unlockedLinks.map((lnk, idx) => (
                          <a key={idx} href={lnk.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sky-600 hover:underline mr-3">
                            <ExternalLink className="w-3 h-3" /> {lnk.label || lnk.url}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto border-t border-border pt-3">
                    <p className="text-xs font-semibold">Chat Evidence ({activeDispute.messages.length} msgs)</p>
                    {activeDispute.messages.map((m) => (
                      <div key={m.id} className="text-xs border border-border/70 rounded-lg p-2">
                        <span className="font-semibold uppercase mr-2">[{m.senderRole}]</span>
                        <span>{m.content}</span>
                      </div>
                    ))}
                  </div>

                  {["OPEN", "UNDER_REVIEW"].includes(activeDispute.status) ? (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setResolvingDispute(true);
                        try {
                          await resolveAdminDispute(activeDispute.id, {
                            status: resolutionOutcome,
                            resolutionNote,
                          });
                          toast.success("Dispute resolved.");
                          setResolutionNote("");
                          loadActiveTab();
                        } catch (err) {
                          toast.error(err instanceof ApiRequestError ? err.message : "Could not resolve dispute.");
                        } finally {
                          setResolvingDispute(false);
                        }
                      }}
                      className="border-t border-border pt-4 space-y-3"
                    >
                      <p className="text-xs font-semibold">Resolve Dispute</p>
                      <CustomSelect
                        value={resolutionOutcome}
                        onValueChange={(v) => setResolutionOutcome(v as typeof resolutionOutcome)}
                        options={[
                          { value: "RESOLVED_RELEASE_CREATOR", label: "Release Payout to Creator" },
                          { value: "RESOLVED_REFUND_BRAND", label: "Refund Payment to Brand" },
                          { value: "RESOLVED_SPLIT", label: "Mark Split Resolution" },
                        ]}
                      />
                      <Textarea
                        value={resolutionNote}
                        onChange={(e) => setResolutionNote(e.target.value)}
                        placeholder="Write clear resolution reasoning (min 5 chars)..."
                        rows={3}
                      />
                      <Button type="submit" disabled={resolvingDispute || resolutionNote.trim().length < 5} className="rounded-xl cursor-pointer">
                        {resolvingDispute ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                        Confirm Resolution
                      </Button>
                    </form>
                  ) : (
                    <div className="rounded-xl bg-muted p-3 text-xs">
                      <strong>Resolution Note:</strong> {activeDispute.resolutionNote || "—"}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* AUDIT LOG TAB */}
        {tab === "audit" && (
          loading && auditLogs.length === 0 ? (
            <ListSkeleton count={4} />
          ) : (
          <div className="rounded-2xl border border-border bg-card divide-y divide-border">
            {auditLogs.length === 0 ? (
              <p className="p-6 text-xs text-muted-foreground text-center">No audit logs yet.</p>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-foreground mr-2">[{log.action}]</span>
                    <span className="text-muted-foreground">{log.summary}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground shrink-0">
                    {formatDate(log.createdAt)}
                  </span>
                </div>
              ))
            )}
          </div>
          )
        )}
        </main>
      </div>

      {/* CREATOR FULL DETAILS MODAL */}
      <Dialog
        open={creatorModalOpen}
        onOpenChange={(o) => {
          setCreatorModalOpen(o);
          if (!o) setCreatorDetail(null);
        }}
      >
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="sm:max-w-3xl max-h-[88dvh] overflow-y-auto p-6"
        >
          {loadingUserDetail && !creatorDetail ? (
            <>
              <DialogHeader>
                <DialogTitle>Loading Creator Details...</DialogTitle>
                <DialogDescription>Fetching full profile, payout & portfolio records.</DialogDescription>
              </DialogHeader>
              <DetailModalSkeleton />
            </>
          ) : creatorDetail ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span>{creatorDetail.displayName || creatorDetail.fullName}</span>
                  {creatorDetail.isVerified && <VerifiedBadge size="md" />}
                  <span className="text-[11px] rounded-full border border-border bg-muted px-2 py-0.5 uppercase font-normal">
                    {creatorDetail.status}
                  </span>
                </DialogTitle>
                <DialogDescription>
                  Full Name: {creatorDetail.fullName} · ID: {creatorDetail.id}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 text-xs mt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-border bg-muted/20 p-4">
                  <div><span className="text-muted-foreground">Email:</span> <strong>{creatorDetail.email}</strong></div>
                  <div><span className="text-muted-foreground">WhatsApp:</span> <strong>{creatorDetail.whatsapp}</strong></div>
                  <div><span className="text-muted-foreground">Location:</span> {[creatorDetail.city, creatorDetail.state, creatorDetail.country].filter(Boolean).join(", ")}</div>
                  <div><span className="text-muted-foreground">Starting Price:</span> <strong>{creatorDetail.startingPrice}</strong></div>
                  <div><span className="text-muted-foreground">Experience:</span> {creatorDetail.experienceLevel || "—"}</div>
                  <div><span className="text-muted-foreground">Availability:</span> {creatorDetail.availability}</div>
                  <div><span className="text-muted-foreground">Joined:</span> {formatDate(creatorDetail.createdAt)}</div>
                  <div><span className="text-muted-foreground">Last Seen:</span> {formatDate(creatorDetail.lastSeenAt)}</div>
                </div>

                {(creatorDetail.headline || creatorDetail.about) && (
                  <div className="space-y-1">
                    {creatorDetail.headline && <p className="font-semibold text-sm">{creatorDetail.headline}</p>}
                    {creatorDetail.about && <p className="text-muted-foreground whitespace-pre-wrap">{creatorDetail.about}</p>}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="font-semibold mb-1">Content Types & Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {[...creatorDetail.createsContent, ...creatorDetail.skills].map((s, i) => (
                        <span key={i} className="rounded-full bg-muted px-2.5 py-0.5 text-[11px]">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Languages & Links</p>
                    <p className="text-muted-foreground mb-1">Languages: {creatorDetail.languages.join(", ") || "—"}</p>
                    <div className="flex flex-wrap gap-3">
                      {creatorDetail.instagramOrPortfolio && (
                        <a href={creatorDetail.instagramOrPortfolio} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> Portfolio/IG
                        </a>
                      )}
                      {creatorDetail.websiteUrl && (
                        <a href={creatorDetail.websiteUrl} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> Website
                        </a>
                      )}
                      {creatorDetail.linkedinUrl && (
                        <a href={creatorDetail.linkedinUrl} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border p-4 space-y-1.5">
                  <p className="font-semibold">Payout / Bank / Razorpay Route</p>
                  <p className="text-muted-foreground">
                    Status: <strong>{creatorDetail.payoutStatus}</strong> · Route ID: <strong>{creatorDetail.razorpayAccountId || "—"}</strong>
                  </p>
                  <p className="text-muted-foreground">
                    Bank: {creatorDetail.payoutBankName || "—"} · A/C Last4: {creatorDetail.payoutAccountLast4 || "—"} · IFSC: {creatorDetail.payoutIfsc || "—"} · PAN: {creatorDetail.payoutPanMasked || "—"}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold">Portfolio Items ({creatorDetail.portfolioItems.length})</p>
                  {creatorDetail.portfolioItems.length === 0 ? (
                    <p className="text-muted-foreground">No portfolio items.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {creatorDetail.portfolioItems.map((p) => (
                        <div key={p.id} className="rounded-xl border border-border p-3 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold truncate">{p.title}</p>
                            <span className="text-[10px] rounded-full bg-muted px-2 py-0.5">{p.category}</span>
                          </div>
                          {p.description && <p className="text-muted-foreground text-[11px]">{p.description}</p>}
                          {p.projectUrl && (
                            <a href={p.projectUrl} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1 text-[11px]">
                              <ExternalLink className="w-3 h-3" /> Open Link
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {creatorDetail.recentProjects.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-semibold">Recent Projects ({creatorDetail.counts.projects} total)</p>
                    <div className="space-y-1.5">
                      {creatorDetail.recentProjects.map((proj) => (
                        <div key={proj.id} className="rounded-xl border border-border p-2.5 flex items-center justify-between gap-2">
                          <div>
                            <p className="font-medium">{proj.title}</p>
                            <p className="text-[11px] text-muted-foreground">Brand: {proj.businessName} · Status: {proj.status}</p>
                          </div>
                          <span className="font-semibold">{formatInr(proj.creatorPayoutPaise)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* BUSINESS FULL DETAILS MODAL */}
      <Dialog
        open={businessModalOpen}
        onOpenChange={(o) => {
          setBusinessModalOpen(o);
          if (!o) setBusinessDetail(null);
        }}
      >
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="sm:max-w-3xl max-h-[88dvh] overflow-y-auto p-6"
        >
          {loadingUserDetail && !businessDetail ? (
            <>
              <DialogHeader>
                <DialogTitle>Loading Business Details...</DialogTitle>
                <DialogDescription>Fetching full company profile & requirements.</DialogDescription>
              </DialogHeader>
              <DetailModalSkeleton />
            </>
          ) : businessDetail ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span>{businessDetail.businessName}</span>
                  {businessDetail.isVerified && <VerifiedBadge size="md" />}
                  <span className="text-[11px] rounded-full border border-border bg-muted px-2 py-0.5 uppercase font-normal">
                    {businessDetail.status}
                  </span>
                </DialogTitle>
                <DialogDescription>
                  Contact: {businessDetail.contactName || "—"} · ID: {businessDetail.id}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 text-xs mt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-border bg-muted/20 p-4">
                  <div><span className="text-muted-foreground">Email:</span> <strong>{businessDetail.email}</strong></div>
                  <div><span className="text-muted-foreground">WhatsApp:</span> <strong>{businessDetail.whatsapp}</strong></div>
                  <div><span className="text-muted-foreground">Location:</span> {[businessDetail.city, businessDetail.state, businessDetail.country].filter(Boolean).join(", ")}</div>
                  <div><span className="text-muted-foreground">Business Type:</span> {businessDetail.businessType || "—"}</div>
                  <div><span className="text-muted-foreground">Monthly Budget:</span> <strong>{businessDetail.monthlyBudget || "—"}</strong></div>
                  <div><span className="text-muted-foreground">Frequency:</span> {businessDetail.frequency || "—"}</div>
                  <div><span className="text-muted-foreground">Joined:</span> {formatDate(businessDetail.createdAt)}</div>
                  <div><span className="text-muted-foreground">Last Seen:</span> {formatDate(businessDetail.lastSeenAt)}</div>
                </div>

                {(businessDetail.tagline || businessDetail.about) && (
                  <div className="space-y-1">
                    {businessDetail.tagline && <p className="font-semibold text-sm">{businessDetail.tagline}</p>}
                    {businessDetail.about && <p className="text-muted-foreground whitespace-pre-wrap">{businessDetail.about}</p>}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="font-semibold mb-1">Categories & Content Needed</p>
                    <div className="flex flex-wrap gap-1.5">
                      {[...businessDetail.category, ...businessDetail.contentNeeded].map((item, i) => (
                        <span key={i} className="rounded-full bg-muted px-2.5 py-0.5 text-[11px]">{item}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Links</p>
                    <div className="flex flex-wrap gap-3">
                      {businessDetail.instagramOrWebsite && (
                        <a href={businessDetail.instagramOrWebsite} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> Website/IG
                        </a>
                      )}
                      {businessDetail.websiteUrl && (
                        <a href={businessDetail.websiteUrl} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> Website
                        </a>
                      )}
                      {businessDetail.linkedinUrl && (
                        <a href={businessDetail.linkedinUrl} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold">Posted Work Requirements ({businessDetail.requirements.length})</p>
                  {businessDetail.requirements.length === 0 ? (
                    <p className="text-muted-foreground">No requirements posted.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {businessDetail.requirements.map((r) => (
                        <div key={r.id} className="rounded-xl border border-border p-3 flex items-center justify-between gap-2">
                          <div>
                            <p className="font-semibold">{r.title}</p>
                            <p className="text-[11px] text-muted-foreground">{r.category} · {r.budget} ({r.budgetType}) · {r.requestsCount} requests</p>
                          </div>
                          <span className="text-[10px] rounded-full border border-border px-2 py-0.5">{r.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-heading font-700 text-2xl text-foreground">{value}</p>
      <p className="text-[11px] text-muted-foreground">{sub}</p>
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-label="Loading overview">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div className="h-3 w-24 rounded bg-muted" />
            <div className="h-7 w-32 rounded bg-muted" />
            <div className="h-3 w-40 rounded bg-muted/70" />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
        <div className="h-4 w-40 rounded bg-muted" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-8 w-full rounded-lg bg-muted/60" />
        ))}
      </div>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse" aria-label="Loading settings">
      <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 space-y-5">
        <div className="h-5 w-56 rounded bg-muted" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 w-28 rounded bg-muted" />
              <div className="h-10 w-full rounded-xl bg-muted/70" />
            </div>
          ))}
        </div>
        <div className="h-9 w-40 rounded-xl bg-muted" />
      </div>
      <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="h-5 w-44 rounded bg-muted" />
        <div className="h-28 w-full rounded-xl bg-muted/70" />
        <div className="h-16 w-full rounded-xl bg-muted/50" />
      </div>
    </div>
  );
}

function DetailModalSkeleton() {
  return (
    <div className="space-y-4 mt-2 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-border bg-muted/20 p-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-4 w-3/4 rounded bg-muted" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="h-16 rounded-xl bg-muted/60" />
        <div className="h-16 rounded-xl bg-muted/60" />
      </div>
      <div className="h-20 rounded-xl border border-border bg-muted/40" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="h-16 rounded-xl bg-muted/50" />
        <div className="h-16 rounded-xl bg-muted/50" />
      </div>
    </div>
  );
}

function ListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3 animate-pulse" aria-label="Loading list">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-border bg-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-4 w-48 rounded bg-muted" />
            <div className="h-3 w-72 max-w-full rounded bg-muted/70" />
            <div className="h-3 w-56 max-w-full rounded bg-muted/50" />
          </div>
          <div className="flex gap-2">
            <div className="h-8 w-24 rounded-xl bg-muted" />
            <div className="h-8 w-20 rounded-xl bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
