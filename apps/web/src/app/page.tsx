import { getBillingPlanSummary } from "@starter/billing";
import { getFeatureOverview } from "@starter/features";
import { Button } from "@starter/ui";

export default function HomePage() {
  const features = getFeatureOverview();
  const plan = getBillingPlanSummary("starter");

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
            A practical foundation for TypeScript SaaS apps.
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.6 }}>
            This starter keeps framework code, shared UI, auth, billing,
            environment validation, and feature logic in deliberate boundaries.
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
            {features.map((feature) => (
              <li key={feature.name}>
                <strong style={{ color: "var(--foreground)" }}>
                  {feature.name}
                </strong>
                : {feature.description}
              </li>
            ))}
          </ul>
          <p style={{ color: "var(--muted)" }}>
            Default plan: <strong>{plan.name}</strong> with {plan.seats} seat.
          </p>
        </div>
      </section>
    </main>
  );
}
