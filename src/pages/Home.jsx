import { useState } from "react";
import categories from "../data/categories.json";
import { workflows } from "../data/workflows";
import CategoryFilter from "../components/CategoryFilter";
import WorkflowGrid from "../components/WorkflowGrid";


export default function Home() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filtered =
        activeCategory === "all"
            ? workflows
            : workflows.filter(w => w.category === activeCategory);

    return (
        <div className="min-h-screen bg-[var(--brand-bg)] text-[var(--brand-text)]">
            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-4">
                    n8n Workflow Library
                </h1>

                <CategoryFilter
                    categories={categories}
                    active={activeCategory}
                    onChange={setActiveCategory}
                />

                <WorkflowGrid workflows={filtered} />
            </div>
        </div>
    );
}
