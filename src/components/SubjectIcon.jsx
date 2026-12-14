import { IconAnalytical, IconBookOpen, IconClerical, IconGeneral, IconNumerical, IconVerbal } from "./icons";

const SUBJECT_ICONS = {
  "Verbal Ability": IconVerbal,
  "Analytical Ability": IconAnalytical,
  "Clerical Ability": IconClerical,
  "Numerical Ability": IconNumerical,
  "General Information": IconGeneral,
};

/** The icon for a subject; a book for anything else. */
export function SubjectIcon({ subject, size = 18 }) {
  const Icon = SUBJECT_ICONS[subject] || IconBookOpen;
  return <Icon size={size} />;
}
