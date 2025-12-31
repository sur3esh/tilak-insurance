// components/RecentRequests.tsx
import prisma  from "@/lib/prisma";

export default async function RecentRequests() {
  const requests = await prisma.policyRequest.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
  });

  if (requests.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Policy Requests</h2>
        <p className="text-slate-500">No requests yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Policy Requests</h2>
      <ul className="space-y-3">
        {requests.map((req) => (
          <li key={req.id} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
            <div>
              <p className="font-semibold text-slate-900">{req.name}</p>
              <p className="text-sm text-slate-600">{req.policyType}</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-slate-900">{req.phone}</p>
              <p className="text-xs text-slate-500">
                {new Date(req.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}