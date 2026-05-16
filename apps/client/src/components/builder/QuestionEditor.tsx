import { QuestionType } from "@repo/shared-types";
import type { QuestionFieldErrors } from "../../utils/validation";
import OptionsEditor from "./OptionsEditor";

const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: QuestionType.TEXT, label: "Text" },
  { value: QuestionType.MULTIPLE_CHOICE, label: "Multiple Choice" },
  { value: QuestionType.CHECKBOX, label: "Checkboxes" },
  { value: QuestionType.DATE, label: "Date" },
];

const needsOptions = (type: QuestionType) =>
  type === QuestionType.MULTIPLE_CHOICE || type === QuestionType.CHECKBOX;

interface Props {
  question: { title: string; type: QuestionType; options: string[] };
  index: number;
  errors?: QuestionFieldErrors;
  onUpdate: (updates: { title?: string; type?: QuestionType }) => void;
  onRemove: () => void;
  onAddOption: () => void;
  onChangeOption: (idx: number, value: string) => void;
  onRemoveOption: (idx: number) => void;
}

const QuestionEditor = ({
  question,
  index,
  errors,
  onUpdate,
  onRemove,
  onAddOption,
  onChangeOption,
  onRemoveOption,
}: Props) => (
  <div className="border-1 border-gray-300 rounded-lg p-4 color-">
    <div className="flex gap-2.5 items-start mb-2.5">
      <span className="text-sm font-semibold text-text pt-2.5 shrink-0 w-5.5">
        {index + 1}.
      </span>
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex gap-2 items-center">
          <input
            type="text"
            className={`input ${errors?.title ? " border-red-500!" : ""}`}
            value={question.title}
            onChange={(e) => onUpdate({ title: e.target.value })}
            placeholder="Question title"
          />
          <select
            className="select"
            style={{ width: "auto", flexShrink: 0 }}
            value={question.type}
            onChange={(e) => onUpdate({ type: e.target.value as QuestionType })}
          >
            {QUESTION_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={onRemove}
            aria-label="Remove question"
          >
            ×
          </button>
        </div>
        {errors?.title && <p className="text-red-500 text-xs m-0">{errors.title}</p>}

        {needsOptions(question.type) && (
          <OptionsEditor
            options={question.options}
            error={errors?.options}
            onAdd={onAddOption}
            onChange={onChangeOption}
            onRemove={onRemoveOption}
          />
        )}
      </div>
    </div>
  </div>
);

export default QuestionEditor;