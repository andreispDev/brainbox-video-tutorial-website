import { SubjectIcon } from "./SubjectIcon";

// Filter chips for subjects. "All" comes first and has no icon.
// options: [{ name, count }]
export function SubjectChips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Subject">
      {options.map(({ name, count }) => (
        <button key={name} type="button" onClick={() => onChange(name)} aria-pressed={name === value} className="chip">
          {name !== "All" && <SubjectIcon subject={name} size={16} />}
          {name === "All" ? "All subjects" : name}
          <span className="count">{count}</span>
        </button>
      ))}
    </div>
  );
}
