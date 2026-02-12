"use client";

import { useEffect, useState, useCallback } from "react";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import Link from "next/link";

interface Review {
  id: string;
  applicationId: string;
  reviewerName: string;
  status: string;
  decision: string | null;
  reviewDate: string;
  meetsMarketShare: boolean;
  meetsTechnical: boolean;
  meetsCompliance: boolean;
  meetsUserExperience: boolean;
  meetsPrivacy: boolean;
  notes: string | null;
  application: {
    id: string;
    companyName: string;
    applicationType: string;
    status: string;
  };
}

interface Application {
  id: string;
  companyName: string;
  applicationType: string;
  status: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const fetchReviews = useCallback(() => {
    const params = new URLSearchParams();
    if (statusFilter) params.set("status", statusFilter);

    fetch(`/api/reviews?${params}`)
      .then((r) => r.json())
      .then(setReviews)
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    fetchReviews();
    fetch("/api/applications")
      .then((r) => r.json())
      .then(setApplications);
  }, [fetchReviews]);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Record<string, unknown> = {};
    form.forEach((value, key) => {
      if (["meetsMarketShare", "meetsTechnical", "meetsCompliance", "meetsUserExperience", "meetsPrivacy"].includes(key)) {
        data[key] = value === "true";
      } else {
        data[key] = value;
      }
    });

    await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowCreateModal(false);
    fetchReviews();
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingReview) return;
    const form = new FormData(e.currentTarget);
    const data: Record<string, unknown> = {};
    form.forEach((value, key) => {
      if (["meetsMarketShare", "meetsTechnical", "meetsCompliance", "meetsUserExperience", "meetsPrivacy"].includes(key)) {
        data[key] = value === "true";
      } else {
        data[key] = value;
      }
    });

    await fetch(`/api/reviews/${editingReview.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setEditingReview(null);
    fetchReviews();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Eligibility Reviews</h1>
          <p className="text-sm text-gray-500 mt-1">Manage application reviews and eligibility decisions</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          + New Review
        </button>
      </div>

      <div className="mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="">All Statuses</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-100 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Link href={`/applications/${review.application.id}`} className="text-sm font-semibold text-primary hover:underline">
                      {review.application.companyName}
                    </Link>
                    <span className={`text-xs ${review.application.applicationType === "search_engine" ? "text-blue-600" : "text-purple-600"}`}>
                      {review.application.applicationType === "search_engine" ? "Search Engine" : "Browser"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Reviewer: {review.reviewerName} &middot; {new Date(review.reviewDate).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={review.status} />
                  {review.decision && <StatusBadge status={review.decision} />}
                  <button
                    onClick={() => setEditingReview(review)}
                    className="text-xs text-gray-500 hover:text-primary ml-2"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 mb-3">
                <CriteriaChip label="Market Share" met={review.meetsMarketShare} />
                <CriteriaChip label="Technical" met={review.meetsTechnical} />
                <CriteriaChip label="Compliance" met={review.meetsCompliance} />
                <CriteriaChip label="UX" met={review.meetsUserExperience} />
                <CriteriaChip label="Privacy" met={review.meetsPrivacy} />
              </div>

              {review.notes && (
                <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{review.notes}</p>
              )}
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="text-center py-12 text-sm text-gray-400">No reviews found</div>
          )}
        </div>
      )}

      {/* Create Review Modal */}
      <Modal open={showCreateModal} onClose={() => setShowCreateModal(false)} title="New Eligibility Review">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Application</label>
            <select name="applicationId" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
              <option value="">Select an application...</option>
              {applications.map((app) => (
                <option key={app.id} value={app.id}>{app.companyName} ({app.applicationType === "search_engine" ? "Search" : "Browser"})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reviewer Name</label>
            <input name="reviewerName" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <ReviewCriteriaFields />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea name="notes" rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors">Create Review</button>
          </div>
        </form>
      </Modal>

      {/* Edit Review Modal */}
      <Modal open={!!editingReview} onClose={() => setEditingReview(null)} title="Update Review">
        {editingReview && (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-3 mb-2">
              <p className="text-sm font-medium text-gray-900">{editingReview.application.companyName}</p>
              <p className="text-xs text-gray-500">Reviewer: {editingReview.reviewerName}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" defaultValue={editingReview.status} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Decision</label>
              <select name="decision" defaultValue={editingReview.decision || ""} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="">No decision yet</option>
                <option value="eligible">Eligible</option>
                <option value="not_eligible">Not Eligible</option>
                <option value="needs_info">Needs More Info</option>
              </select>
            </div>
            <ReviewCriteriaFields defaults={editingReview} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea name="notes" rows={3} defaultValue={editingReview.notes || ""} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <input type="hidden" name="reviewerName" value={editingReview.reviewerName} />
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditingReview(null)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

function CriteriaChip({ label, met }: { label: string; met: boolean }) {
  return (
    <div className={`text-center px-2 py-1.5 rounded-lg text-xs font-medium ${
      met ? "bg-success-light text-success" : "bg-danger-light text-danger"
    }`}>
      {met ? "\u2713" : "\u2717"} {label}
    </div>
  );
}

function ReviewCriteriaFields({ defaults }: { defaults?: Review }) {
  const criteria = [
    { name: "meetsMarketShare", label: "Meets Market Share Requirements" },
    { name: "meetsTechnical", label: "Meets Technical Requirements" },
    { name: "meetsCompliance", label: "Meets Compliance Requirements" },
    { name: "meetsUserExperience", label: "Meets User Experience Standards" },
    { name: "meetsPrivacy", label: "Meets Privacy Requirements" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility Criteria</label>
      <div className="space-y-2">
        {criteria.map((c) => (
          <div key={c.name} className="flex items-center gap-3">
            <select
              name={c.name}
              defaultValue={defaults ? String((defaults as unknown as Record<string, boolean>)[c.name]) : "false"}
              className="border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="false">Not Met</option>
              <option value="true">Met</option>
            </select>
            <span className="text-sm text-gray-600">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
