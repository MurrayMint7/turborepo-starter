import { getAdminDashboard } from "@starter/admin-composition";
import { parseWebEnv } from "@starter/env-schema";
import { Button } from "@starter/ui";

export default function HomePage() {
  const env = parseWebEnv(process.env);
  const dashboard = getAdminDashboard({
    appUrl: env.NEXT_PUBLIC_APP_URL,
    planId: "starter",
    user: null,
  });

  return (
    <main
      style={{
        width: "min(1080px, calc(100% - 32px))",
        margin: "0 auto",
        padding: "64px 0",
      }}
    >
      <section
        style={{
          display: "grid",
          gap: 28,
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          alignItems: "center",
        }}
      >
        <div>
          <p style={{ color: "var(--accent)", fontWeight: 700 }}>
            Turborepo Starter
          </p>
          <h1 style={{ fontSize: 48, lineHeight: 1.05, margin: "0 0 16px" }}>
            A layered foundation for TypeScript SaaS apps.
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.6 }}>
            This starter keeps foundation, service, feature, composition, and
            app code in deliberate package boundaries.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            <Button>Start building</Button>
            <Button variant="secondary">Read the docs</Button>
          </div>
        </div>

        <div
          style={{
            background: "var(--panel)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: 24,
          }}
        >
          <h2 style={{ marginTop: 0 }}>Package boundaries</h2>
          <ul style={{ color: "var(--muted)", lineHeight: 1.8 }}>
            <li>
              <strong style={{ color: "var(--foreground)" }}>Foundation</strong>
              : auth, billing, db, tRPC, UI, validators, query client, env
              schema.
            </li>
            <li>
              <strong style={{ color: "var(--foreground)" }}>Service</strong>:
              chat capabilities built on foundation packages.
            </li>
            <li>
              <strong style={{ color: "var(--foreground)" }}>Feature</strong>:
              conversations built from service capabilities.
            </li>
            <li>
              <strong style={{ color: "var(--foreground)" }}>
                Composition
              </strong>
              : admin app data assembled from lower layers.
            </li>
          </ul>
          <p style={{ color: "var(--muted)" }}>
            Default plan: <strong>{dashboard.planName}</strong>. Admin access:{" "}
            <strong>{dashboard.canManage ? "enabled" : "locked"}</strong>.
          </p>
        </div>
      </section>
    </main>
  );
}
