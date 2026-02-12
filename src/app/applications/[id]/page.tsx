"use client";

import { useEffect, useState, use } from "react";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import Link from "next/link";

interface Application {
  id: string;
  companyName: string;
  applicationType: string;
  website: string;
  description: string;
  country: string;
  status: string;
  submittedAt: string;
  updatedAt: string;
  contacts: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    company: string;
    title: string | null;
    role: string;
  }>;
  reviews: Array<{
    id: string;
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
  }>;
  notes: Array<{
    id: string;
    author: string;
    content: string;
    createdAt: string;
  }>;
}

export default function ApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [app, setApp] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);

  const fetchApp = () => {
    fetch(`/api/applications/${id}`)
      .then((r) => r.json())
      .then(setApp)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchApp();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setShowStatusModal(false);
    fetchApp();
  };

  const addContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    data.applicationId = id;

    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowAddContactModal(false);
    fetchApp();
  };

  const addNote = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const content = form.get("content") as string;
    const author = form.get("author") as string;

    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        notes: {
          create: { content, author },
        },
      }),
    });
    setShowAddNoteModal(false);
    fetchApp();
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-64" />
          <div className="h-32 bg-gray-200 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Application not found.</p>
        <Link href="/applications" className="text-primary hover:underline text-sm mt-2 inline-block">Back to applications</Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <Link href="/applications" className="text-xs text-gray-400 hover:text-gray-600 mb-2 inline-block">&larr; Back to Applications</Link>
          <h1 className="text-2xl font-semibold text-gray-900">{app.companyName}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              app.applicationType === "search_engine" ? "text-blue-700" : "text-purple-700"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                app.applicationType === "search_engine" ? "bg-blue-500" : "bg-purple-500"
              }`} />
              {app.applicationType === "search_engine" ? "Search Engine" : "Browser"}
            </span>
            <StatusBadge status={app.status} />
          </div>
        </div>
        <button
          onClick={() => setShowStatusModal(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          Update Status
        </button>
      </div>

      {/* Application Details */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="col-span-2 border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Application Details</h2>
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs text-gray-500">Website</dt>
              <dd className="text-sm text-primary mt-0.5">{app.website}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Target Markets</dt>
              <dd className="text-sm text-gray-900 mt-0.5">{app.country}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Submitted</dt>
              <dd className="text-sm text-gray-900 mt-0.5">{new Date(app.submittedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Last Updated</dt>
              <dd className="text-sm text-gray-900 mt-0.5">{new Date(app.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-gray-500">Description</dt>
              <dd className="text-sm text-gray-700 mt-0.5">{app.description}</dd>
            </div>
          </dl>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Quick Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Contacts</span>
              <span className="text-sm font-medium text-gray-900">{app.contacts.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Reviews</span>
              <span className="text-sm font-medium text-gray-900">{app.reviews.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Notes</span>
              <span className="text-sm font-medium text-gray-900">{app.notes.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Status</span>
              <StatusBadge status={app.status} />
            </div>
          </div>
        </div>
      </div>

      {/* Contacts */}
      <div className="border border-gray-200 rounded-xl mb-6">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Contacts ({app.contacts.length})</h2>
          <button onClick={() => setShowAddContactModal(true)} className="text-xs text-primary hover:underline font-medium">+ Add Contact</button>
        </div>
        {app.contacts.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {app.contacts.map((contact) => (
              <div key={contact.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{contact.firstName} {contact.lastName}</p>
                  <p className="text-xs text-gray-500">{contact.title} &middot; {contact.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-700">{contact.email}</p>
                  {contact.phone && <p className="text-xs text-gray-400">{contact.phone}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-4 text-sm text-gray-400">No contacts yet</p>
        )}
      </div>

      {/* Reviews */}
      <div className="border border-gray-200 rounded-xl mb-6">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">Eligibility Reviews ({app.reviews.length})</h2>
        </div>
        {app.reviews.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {app.reviews.map((review) => (
              <div key={review.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900">Reviewed by {review.reviewerName}</p>
                    <StatusBadge status={review.status} />
                    {review.decision && <StatusBadge status={review.decision} />}
                  </div>
                  <span className="text-xs text-gray-400">{new Date(review.reviewDate).toLocaleDateString()}</span>
                </div>
                <div className="grid grid-cols-5 gap-2 mb-3">
                  <CriteriaChip label="Market Share" met={review.meetsMarketShare} />
                  <CriteriaChip label="Technical" met={review.meetsTechnical} />
                  <CriteriaChip label="Compliance" met={review.meetsCompliance} />
                  <CriteriaChip label="UX" met={review.meetsUserExperience} />
                  <CriteriaChip label="Privacy" met={review.meetsPrivacy} />
                </div>
                {review.notes && <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{review.notes}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="p-4 text-sm text-gray-400">No reviews yet</p>
        )}
      </div>

      {/* Notes */}
      <div className="border border-gray-200 rounded-xl">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Notes ({app.notes.length})</h2>
          <button onClick={() => setShowAddNoteModal(true)} className="text-xs text-primary hover:underline font-medium">+ Add Note</button>
        </div>
        {app.notes.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {app.notes.map((note) => (
              <div key={note.id} className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-medium text-gray-500">{note.author}</p>
                  <span className="text-xs text-gray-400">{new Date(note.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-700">{note.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-4 text-sm text-gray-400">No notes yet</p>
        )}
      </div>

      {/* Status Modal */}
      <Modal open={showStatusModal} onClose={() => setShowStatusModal(false)} title="Update Application Status">
        <div className="space-y-2">
          {["pending", "under_review", "approved", "rejected", "withdrawn"].map((s) => (
            <button
              key={s}
              onClick={() => updateStatus(s)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-colors ${
                app.status === s ? "border-primary bg-primary-light" : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <StatusBadge status={s} />
              {app.status === s && <span className="text-xs text-primary font-medium">Current</span>}
            </button>
          ))}
        </div>
      </Modal>

      {/* Add Contact Modal */}
      <Modal open={showAddContactModal} onClose={() => setShowAddContactModal(false)} title="Add Contact">
        <form onSubmit={addContact} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input name="firstName" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input name="lastName" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input name="email" type="email" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input name="phone" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
            <input name="company" defaultValue={app.companyName} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input name="title" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select name="role" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
              <option value="primary">Primary</option>
              <option value="technical">Technical</option>
              <option value="legal">Legal</option>
              <option value="billing">Billing</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setShowAddContactModal(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors">Add Contact</button>
          </div>
        </form>
      </Modal>

      {/* Add Note Modal */}
      <Modal open={showAddNoteModal} onClose={() => setShowAddNoteModal(false)} title="Add Note">
        <form onSubmit={addNote} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
            <input name="author" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
            <textarea name="content" rows={4} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setShowAddNoteModal(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors">Add Note</button>
          </div>
        </form>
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
