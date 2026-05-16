import { Link } from "react-router-dom";
import { useFormBuilder } from "../hooks/useFormBuilder";
import QuestionEditor from "../components/builder/QuestionEditor";

const FormBuilderPage = () => {
  const {
    state,
    errors,
    isLoading,
    saveError,
    setTitle,
    setDescription,
    addQuestion,
    removeQuestion,
    updateQuestion,
    addOption,
    updateOption,
    removeOption,
    handleSave,
  } = useFormBuilder();

  return (
    <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
      <div className="flex justify-between items-center mb-7 gap-3">
        <h1 className="text-2xl text-mauve-950 font-semibold m-0">
          Create Form
        </h1>
        <Link to="/" className="btn btn-ghost btn-sm">
          ← Back
        </Link>
      </div>

      <section className="mb-7 pb-6 border-b-1 border-b-gray-300">
        <div className="flex flex-col gap-3.5 mb-4">
          <label className="text-sm font-medium text-mauve-500">
            Title *
          </label>
          <input
            type="text"
            className={`input${errors.title ? " border-red-500!" : ""}`}
            value={state.title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled form"
          />
          {errors.title &&
            <p className="text-red-500 text-xs m-0">
              {errors.title}
            </p>}
        </div>
        <div className="flex flex-col gap-1 mb-4">
          <label className="text-sm font-medium text-mauve-500">
            Description
          </label>
          <input
            type="text"
            className="input"
            value={state.description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Form description (optional)"
          />
        </div>
      </section>

      <div className="flex flex-col gap-3 mb-3">
        {state.questions.map((q, idx) => (
          <QuestionEditor
            key={q.localId}
            question={q}
            index={idx}
            errors={errors.questions?.[q.localId]}
            onUpdate={(updates) => updateQuestion(q.localId, updates)}
            onRemove={() => removeQuestion(q.localId)}
            onAddOption={() => addOption(q.localId)}
            onChangeOption={(i, v) => updateOption(q.localId, i, v)}
            onRemoveOption={(i) => removeOption(q.localId, i)}
          />
        ))}
      </div>

      <div className="flex justify-between items-center gap-2 mt-5 pt-5 border-t-1 border-t-gray-300">
        <button type="button" className="btn btn-ghost" onClick={addQuestion}>
          + Add Question
        </button>
        <div className="flex items-center gap-3">
          {saveError && (
            <span className="text-red-500 text-xs m-0">
              Failed to save. Try again.
            </span>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? "Saving…" : "Save Form"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormBuilderPage;