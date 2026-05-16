import { Link } from "react-router-dom";
import { useGetFormsQuery } from "../services/api";
import { FormCard } from "../components/forms/FormCard";

const HomePage = () => {
  const { data: forms, isLoading, error } = useGetFormsQuery();

  if (isLoading) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 align-left">
        <p>
          Loading forms…
        </p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="max-w-[720px] my-0 mx-auto py-8 px-6 align-left">
        <p className="py-2.5 px-4 mb-4 text-sm text-red-500 border-1 border-red-500 bg-red-500/5">
          Failed to load forms. Is the server running?
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] my-0 mx-auto py-8 px-6 align-left">
      <h1 className="text-2xl text-mauve-950 font-semibold m-0">
        My Forms
      </h1>

      <div className="h-15 w-15 flex justify-center items-center bg-neutral-100 border-3 border-amber-800 rounded-md mx-auto mt-5">
        <Link to="/forms/new">
          <span className="text-5xl font-extrabold text-amber-800">
            +
          </span>
        </Link>
      </div>

      {!forms || forms.length === 0
        ? (
          <p className="py-12 text-sm text-center text-mauve-500">
            No forms yet. Create your first one!
          </p>
        )
        : (
          <div className="mt-10 flex flex-col gap-3">
            {forms?.map((form) => (
              <Link to={`forms/${form.id}/fill`}>
                <FormCard key={form.id} form={form} />
              </Link>
            ))}
          </div>
        )}

    </div>
  );
};

export default HomePage;