"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminHeader } from "@/components/admin-header";
import { adminSession, adminStats } from "@/lib/admin-api";
import { ApiError } from "@/lib/api-error";

type Stats = {
  users: {
    total: number;
    recent: Array<{
      id: string;
      name: string;
      email: string | null;
      provider: string;
      createdAt: string;
    }>;
  };
  portfolios: {
    total: number;
    published: number;
    drafts: number;
    totalViews: number;
    recent: Array<{
      id: number;
      slug: string;
      ownerId: string;
      status: string;
      views: number;
      updatedAt: string;
    }>;
  };
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);

  const loadData = useCallback(() => adminSession().then(async session => {
      setError("");
      if (!session.authenticated) {
        router.push("/admin/login");
        return;
      }

      const data = await adminStats();
      setStats(data);
    }).catch(err => {
      if (err instanceof ApiError && err.status === 401) {
        router.push("/admin/login");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load dashboard data");
      }
    }).finally(() => {
      setLoading(false);
    }), [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <AdminHeader />
        <div className="p-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-lg bg-surface border border-border"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <AdminHeader />
        <div className="p-6 flex items-center justify-center">
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-8 text-center max-w-md w-full mt-10">
          <p className="text-red-500 mb-6 leading-6">{error}</p>
          <button
            onClick={() => { setLoading(true); setError(""); void loadData(); }}
            className="rounded bg-surface px-6 py-2 border border-border hover:bg-background/80"
          >
            Retry
          </button>
          <p className="mt-4 text-sm text-muted">Template management still works with the built-in templates while the database is down.</p>
        </div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminHeader />

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard title="Total Users" value={stats.users.total} />
          <StatCard title="Total Portfolios" value={stats.portfolios.total} />
          <StatCard title="Published" value={stats.portfolios.published} />
          <StatCard title="Drafts" value={stats.portfolios.drafts} />
          <StatCard title="Total Views" value={stats.portfolios.totalViews} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col">
            <h2 className="p-4 font-semibold border-b border-border text-lg bg-surface">Recent Users</h2>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-sm text-left">
                <thead className="bg-background/50 text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Name</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Email</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Provider</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {stats.users.recent.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No users found</td></tr>
                  ) : (
                    stats.users.recent.map((user) => (
                      <tr key={user.id} className="hover:bg-background/30 transition-colors">
                        <td className="px-4 py-3 font-medium truncate max-w-[150px]">{user.name}</td>
                        <td className="px-4 py-3 text-muted-foreground truncate max-w-[150px]">{user.email || '—'}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 text-xs rounded-full bg-background border border-border inline-block">
                            {user.provider}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col">
            <h2 className="p-4 font-semibold border-b border-border text-lg bg-surface">Recent Portfolios</h2>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-sm text-left">
                <thead className="bg-background/50 text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Slug</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Status</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Views</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {stats.portfolios.recent.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No portfolios found</td></tr>
                  ) : (
                    stats.portfolios.recent.map((portfolio) => (
                      <tr key={portfolio.id} className="hover:bg-background/30 transition-colors">
                        <td className="px-4 py-3 font-medium truncate max-w-[150px]">{portfolio.slug}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs rounded-full border inline-block ${portfolio.status === 'published' ? 'bg-green-500/10 text-green-600 border-green-500/20' : 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'}`}>
                            {portfolio.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">{portfolio.views.toLocaleString()}</td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                          {new Date(portfolio.updatedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6 flex flex-col justify-center shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      <p className="text-3xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
}
