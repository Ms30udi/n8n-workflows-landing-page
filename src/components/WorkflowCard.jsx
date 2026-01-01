import { copyJson } from "../utils/copyJson";
import { downloadJson } from "../utils/downloadJson";

export default function WorkflowCard({ workflow }) {
  const handleCopy = () => {
    copyJson(workflow.n8nWorkflow);
  };

  const handleDownload = () => {
    downloadJson(workflow.n8nWorkflow, workflow.id);
  };

  return (
    <div className="bg-(--brand-card) border border-white/10 rounded-xl p-5">
      <h3 className="text-lg font-semibold">
        {workflow.title}
      </h3>

      <p className="text-sm text-(--brand-muted) mb-3">
        {workflow.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {(workflow.tags ?? []).map((tag, index) => (
          <span
            key={`${workflow.id}-tag-${index}`}
            className="text-xs bg-white/10 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="cursor-pointer px-4 py-2 text-sm rounded-md 
                     border border-(--brand-red)
                     text-(--brand-red) 
                     hover:bg-(--brand-red) hover:text-white transition"
        >
          Copy JSON
        </button>

        <button
          onClick={handleDownload}
          className="cursor-pointer px-4 py-2 text-sm rounded-md 
                     bg-(--brand-red) text-white 
                     hover:opacity-90 transition"
        >
          Download
        </button>
      </div>
    </div>
  );
}
