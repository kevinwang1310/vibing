"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";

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
  recentApplications: Array<{
    id: string;
    companyName: string;
    applicationType: string;
    status: string;
    submittedAt: string;
    _count: { contacts: number; reviews: number };
  }>;
  recentAuditLog: Array<{
    id: string;
    entityType: string;
    action: string;
    details: string;
    performedBy: string;
    createdAt: string;
  }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 bg-gray-200 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats } = data;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of the Android Choice Screen program</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applications" value={stats.totalApplications} icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" color="primary" />
        <StatCard label="Pending Review" value={stats.pendingApplications + stats.underReviewApplications} icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" color="warning" />
        <StatCard label="Approved" value={stats.approvedApplications} icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" color="success" />
        <StatCard label="Rejected" value={stats.rejectedApplications} icon="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" color="danger" />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Search Engines" value={stats.searchEngineApps} icon="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" color="info" />
        <StatCard label="Browsers" value={stats.browserApps} icon="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" color="primary" />
        <StatCard label="Total Contacts" value={stats.totalContacts} icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" color="info" />
        <StatCard label="Pending Reviews" value={stats.pendingReviews} icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" color="warning" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="border border-gray-200 rounded-xl">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Recent Applications</h2>
            <Link href="/applications" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {data.recentApplications.map((app) => (
              <Link key={app.id} href={`/applications/${app.id}`} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-900">{app.companyName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {app.applicationType === "search_engine" ? "Search Engine" : "Browser"} &middot; {new Date(app.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="border border-gray-200 rounded-xl">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {data.recentAuditLog.map((log) => (
              <div key={log.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    log.action === "created" ? "bg-success" :
                    log.action === "status_changed" ? "bg-info" :
                    log.action === "deleted" ? "bg-danger" : "bg-gray-400"
                  }`} />
                  <div>
                    <p className="text-sm text-gray-700">{log.details}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {log.performedBy} &middot; {new Date(log.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: number; icon: string; color: string }) {
  const colorMap: Record<string, string> = {
    primary: "bg-primary-light text-primary",
    success: "bg-success-light text-success",
    warning: "bg-warning-light text-warning",
    danger: "bg-danger-light text-danger",
    info: "bg-info-light text-info",
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
          </svg>
        </div>
      </div>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}
