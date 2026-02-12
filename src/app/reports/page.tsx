"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";

interface DashboardData {
  stats: {
    totalApplications: number;
    pendingApplications: number;
    underReviewApplications: number;
    approvedApplications: number;
    rejectedApplications: number;
    searchEngineApps: number;
    browserApps: number;
    totalContacts: number;
    pendingReviews: number;
    completedReviews: number;
  };
}

interface Application {
  id: string;
  companyName: string;
  applicationType: string;
  status: string;
  country: string;
  submittedAt: string;
  reviews: Array<{ status: string; decision: string | null }>;
}

interface AuditLogEntry {
  id: string;
  entityType: string;
  action: string;
  details: string;
  performedBy: string;
  createdAt: string;
}

export default function ReportsPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/dashboard").then((r) => r.json()),
      fetch("/api/applications").then((r) => r.json()),
      fetch("/api/audit-log?limit=100").then((r) => r.json()),
    ])
      .then(([dashboardData, appsData, logsData]) => {
        setData(dashboardData);
        setApplications(appsData);
        setAuditLogs(logsData);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="h-64 bg-gray-200 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!data) return null;
  const { stats } = data;

  const approvalRate = stats.totalApplications > 0
    ? ((stats.approvedApplications / stats.totalApplications) * 100).toFixed(1)
    : "0";

  const rejectionRate = stats.totalApplications > 0
    ? ((stats.rejectedApplications / stats.totalApplications) * 100).toFixed(1)
    : "0";

  // Group by country
  const countryMap = new Map<string, { total: number; approved: number; rejected: number; pending: number }>();
  applications.forEach((app) => {
    const countries = app.country.split(",").map((c: string) => c.trim());
    countries.forEach((country: string) => {
      const existing = countryMap.get(country) || { total: 0, approved: 0, rejected: 0, pending: 0 };
      existing.total++;
      if (app.status === "approved") existing.approved++;
      else if (app.status === "rejected") existing.rejected++;
      else existing.pending++;
      countryMap.set(country, existing);
    });
  });

  // Group by month
  const monthMap = new Map<string, number>();
  applications.forEach((app) => {
    const month = new Date(app.submittedAt).toLocaleDateString("en-US", { year: "numeric", month: "short" });
    monthMap.set(month, (monthMap.get(month) || 0) + 1);
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Program analytics and reporting</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        <div className="border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-gray-900">{stats.totalApplications}</p>
          <p className="text-xs text-gray-500 mt-1">Total Applications</p>
        </div>
        <div className="border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-success">{approvalRate}%</p>
          <p className="text-xs text-gray-500 mt-1">Approval Rate</p>
        </div>
        <div className="border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-danger">{rejectionRate}%</p>
          <p className="text-xs text-gray-500 mt-1">Rejection Rate</p>
        </div>
        <div className="border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-gray-900">{stats.totalContacts}</p>
          <p className="text-xs text-gray-500 mt-1">Total Contacts</p>
        </div>
        <div className="border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-warning">{stats.pendingReviews}</p>
          <p className="text-xs text-gray-500 mt-1">Pending Reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Applications by Type */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Applications by Type</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Search Engines</span>
                <span className="text-sm font-semibold text-gray-900">{stats.searchEngineApps}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${stats.totalApplications > 0 ? (stats.searchEngineApps / stats.totalApplications * 100) : 0}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Browsers</span>
                <span className="text-sm font-semibold text-gray-900">{stats.browserApps}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-purple-500 h-3 rounded-full" style={{ width: `${stats.totalApplications > 0 ? (stats.browserApps / stats.totalApplications * 100) : 0}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Applications by Status */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Applications by Status</h2>
          <div className="space-y-3">
            {[
              { status: "approved", count: stats.approvedApplications, color: "bg-success" },
              { status: "under_review", count: stats.underReviewApplications, color: "bg-info" },
              { status: "pending", count: stats.pendingApplications, color: "bg-warning" },
              { status: "rejected", count: stats.rejectedApplications, color: "bg-danger" },
            ].map(({ status, count, color }) => (
              <div key={status} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${color}`} />
                <div className="flex-1 flex items-center justify-between">
                  <StatusBadge status={status} />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{count}</span>
                    <div className="w-24 bg-gray-100 rounded-full h-2">
                      <div className={`${color} h-2 rounded-full`} style={{ width: `${stats.totalApplications > 0 ? (count / stats.totalApplications * 100) : 0}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Applications by Month */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Applications by Month</h2>
          <div className="space-y-2">
            {Array.from(monthMap.entries())
              .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
              .map(([month, count]) => (
                <div key={month} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{month}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-100 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${(count / Math.max(...Array.from(monthMap.values()))) * 100}%` }} />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Applications by Country/Region */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Applications by Region</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {Array.from(countryMap.entries())
              .sort(([, a], [, b]) => b.total - a.total)
              .map(([country, counts]) => (
                <div key={country} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 truncate mr-2">{country}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-success text-xs">{counts.approved}A</span>
                    <span className="text-warning text-xs">{counts.pending}P</span>
                    <span className="text-danger text-xs">{counts.rejected}R</span>
                    <span className="font-medium text-gray-900">{counts.total}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="border border-gray-200 rounded-xl">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">Audit Log</h2>
        </div>
        <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-4 flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                log.action === "created" ? "bg-success" :
                log.action === "status_changed" ? "bg-info" :
                log.action === "deleted" ? "bg-danger" : "bg-gray-400"
              }`} />
              <div className="flex-1">
                <p className="text-sm text-gray-700">{log.details}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {log.performedBy} &middot; {log.entityType} &middot; {new Date(log.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                log.action === "created" ? "bg-success-light text-success" :
                log.action === "status_changed" ? "bg-info-light text-info" :
                log.action === "deleted" ? "bg-danger-light text-danger" :
                "bg-gray-100 text-gray-600"
              }`}>
                {log.action.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
