import { CircleCheck, ClipboardList, MessagesSquare, ArrowUpRight } from "lucide-react";
import type { Company } from "../../../lib/client-workflow-types";

export function BriefOverview({ insights, open }: {
  insights: NonNullable<Company["insights"]>;
  open: (id: string, action: string) => void;
}) {
  const next = insights.nextActions[0];
  const metrics = [
    { title: "All briefs", value: insights.total, Icon: ClipboardList },
    { title: "Open questions", value: insights.openQuestions, Icon: MessagesSquare },
    { title: "Plans committed", value: insights.committed, Icon: CircleCheck },
  ];
  return <section className="brief-pulse" aria-label="Company totals">
    <dl>
      {metrics.map(({ title, value, Icon }) => <div key={title}>
        <dt><Icon size={16} aria-hidden />{title}</dt><dd>{value.toLocaleString()}</dd>
      </div>)}
    </dl>
    {next && <button type="button" onClick={() => open(next.id, next.action)}>
      <span>Next up · {next.action}</span>
      <strong>{next.title}</strong>
      <ArrowUpRight size={19} aria-hidden />
    </button>}
  </section>;
}
