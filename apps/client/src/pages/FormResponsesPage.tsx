import { useParams, Link } from "react-router-dom";
import { useGetFormQuery, useGetResponsesQuery } from "../services/api";
import ResponseItem from "../components/responses/ResponseItem";

const FormResponsesPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: form, isLoading: formLoading, error: formError } =
    useGetFormQuery(id ?? "");

  const {
    data: responses,
    isLoading: responsesLoading,
    error: responsesError,
  } = useGetResponsesQuery(id ?? "");

  const isLoading = formLoading || responsesLoading;
  const hasError = formError || responsesError;

  if (isLoading) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
        <p>Loading…</p>
      </div>
    )
  };
  if (hasError || !form) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 text-left">
        <p className="py-2.5 px-4 border-1 border-red-500 rounded-md text-sm text-red-500 mb-4 bg-red-400/5">
          Failed to load responses.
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
        <div>
          <h1 className="text-2xl text-mauve-950 font-semibold m-0">
            Responses
          </h1>
          <p
            className="mt-1 text-sm text-mauve-500"
          >
            {form.title}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to={`/forms/${id}/fill`} className="btn btn-secondary btn-sm">
            Fill Out
          </Link>
          <Link to="/" className="btn btn-ghost btn-sm">
            ← Back
          </Link>
        </div>
      </div>

      {!responses || responses.length === 0 ? (
        <p className="py-12 text-mauve-500 text-sm text-center">
          No responses yet.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {responses.map((r, idx) => (
            <ResponseItem
              key={r.id}
              index={idx}
              answers={r.answers}
              questions={form.questions}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FormResponsesPage;