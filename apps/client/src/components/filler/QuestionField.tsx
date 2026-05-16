import { QuestionType } from "@repo/shared-types";
import type { Question } from "@repo/shared-types";

interface Props {
  question: Question;
  values: string[];
  error?: string;
  onSingleChange: (value: string) => void;
  onCheckboxToggle: (value: string) => void;
}

const QuestionField = ({
  question,
  values,
  error,
  onSingleChange,
  onCheckboxToggle,
}: Props) => (
  <div className="p-4 border-1 border-gray-200">
    <p className="text-sm font-medium mb-2.5 text-mauve-950">{question.title}</p>

    {question.type === QuestionType.TEXT && (
      <input
        type="text"
        className={`input${error ? " border-red-500!" : ""}`}
        value={values[0] ?? ""}
        onChange={(e) => onSingleChange(e.target.value)}
        placeholder="Your answer"
      />
    )}

    {question.type === QuestionType.DATE && (
      <input
        type="date"
        className={`input${error ? " border-red-500!" : ""}`}
        value={values[0] ?? ""}
        onChange={(e) => onSingleChange(e.target.value)}
      />
    )}

    {question.type === QuestionType.MULTIPLE_CHOICE && (
      <div className="flex flex-col gap-2">
        {(question.options ?? []).map((opt) => (
          <label key={opt} className="flex items-center gap-2.5 cursor-pointer text-sm text-mauve-950 select-none">
            <input
              type="radio"
              name={question.id}
              value={opt}
              checked={values[0] === opt}
              onChange={() => onSingleChange(opt)}
              className="w-4 h-4 accent-amber-800 cursor-pointer shrink-0"
            />
            {opt}
          </label>
        ))}
      </div>
    )}

    {question.type === QuestionType.CHECKBOX && (
      <div className="flex flex-col gap-2">
        {(question.options ?? []).map((opt) => (
          <label key={opt} className="flex items-center gap-2.5 cursor-pointer text-sm text-mauve-950 select-none">
            <input
              type="checkbox"
              value={opt}
              checked={values.includes(opt)}
              onChange={() => onCheckboxToggle(opt)}
              className="w-4 h-4 accent-amber-800 cursor-pointer shrink-0"
            />
            {opt}
          </label>
        ))}
      </div>
    )}

    {error && <p className="text-red-500 text-xs m-0">{error}</p>}
  </div>
);

export default QuestionField;