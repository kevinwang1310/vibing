const statusConfig: Record<string, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning-light text-warning" },
  under_review: { label: "Under Review", className: "bg-info-light text-info" },
  approved: { label: "Approved", className: "bg-success-light text-success" },
  rejected: { label: "Rejected", className: "bg-danger-light text-danger" },
  withdrawn: { label: "Withdrawn", className: "bg-gray-100 text-gray-600" },
  in_progress: { label: "In Progress", className: "bg-info-light text-info" },
  completed: { label: "Completed", className: "bg-success-light text-success" },
  eligible: { label: "Eligible", className: "bg-success-light text-success" },
  not_eligible: { label: "Not Eligible", className: "bg-danger-light text-danger" },
  needs_info: { label: "Needs Info", className: "bg-warning-light text-warning" },
};

export default function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status, className: "bg-gray-100 text-gray-600" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}
