import { useParams, Link } from "react-router-dom";
import { useGetFormQuery } from "../services/api";
import { useFormSubmit } from "../hooks/useFormSubmit";
import QuestionField from "../components/filler/QuestionField";

const FormFillPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: form, isLoading, error } = useGetFormQuery(id ?? "");
  const {
    answers,
    answerErrors,
    isLoading: isSubmitting,
    isSuccess,
    submitError,
    setSingleAnswer,
    toggleCheckbox,
    handleSubmit,
  } = useFormSubmit(form);

  if (isLoading) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
        <p>
          Loading form…
        </p>
      </div>
    )
  }
  if (error || !form) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
        <p className="py-2.5 px-4 mb-4 text-sm text-red-500 border-1 border-red-500 rounded-md bg-red-500/5">
          Form not found or failed to load.
        </p>
        <Link to="/" className="btn btn-ghost">← Back to forms</Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 pt-16 px-6 text-center">
        <p className="py-4 px-5 mb-4 bg-green-500/5 border-1 border-green-500 rounded-lg text-green-400 text-sm font-medium text-center">
          ✓ Form submitted successfully!
        </p>
        <Link to="/" className="btn btn-ghost">
          ← Back to forms
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
      <div className="flex justify-between items-center mb-7 gap-3">
        <Link to="/" className="btn btn-ghost btn-sm">
          ← Back
        </Link>
      </div>

      <div className="mb-7 pb-5 border-b-1 boder-b-gray-300">
        <h1 className="text-2xl text-mauve-950 font-semibold m-0">{form.title}</h1>
        {form.description && (
          <p className="text-sm text-mauve-950 mt-1.5">
            {form.description}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-5 mb-7">
        {form.questions.map((q) => (
          <QuestionField
            key={q.id}
            question={q}
            values={answers[q.id] ?? []}
            error={answerErrors[q.id]}
            onSingleChange={(v) => setSingleAnswer(q.id, v)}
            onCheckboxToggle={(v) => toggleCheckbox(q.id, v)}
          />
        ))}
      </div>

      <div className="flex justify-end">
        {submitError && (
          <p className="text-red-500 text-xs m-0 mr-3">
            Submission failed. Try again.
          </p>
        )}
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting…" : "Submit"}
        </button>
      </div>
    </div>
  );
};

export default FormFillPage;