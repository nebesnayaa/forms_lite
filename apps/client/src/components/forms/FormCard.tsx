import type { Form } from "@repo/shared-types";
import { Link } from "react-router-dom";

type Props = {
  form: Form;
}
export const FormCard = ({ form }: Props) => {
  return (
    <div className="flex justify-between items-center gap-4 py-4 px-5 border-1 border-gray-300 rounded-lg transition-shadow duration-150 shadow-sm hover:shadow-lg">
      <div className="flex-1 min-w-0">
        <p className="text-sm text-mauve-950 font-semibold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">
          {form.title}
        </p>
        {form.description && (
          <p className="text-sm text-mauve-500 m-0 whitespace-nowrap overflow-hidden text-ellipsis">
            {form.description}
          </p>
        )}
      </div>
      <div className="flex gap-2 shrink-0">
        <Link
          to={`/forms/${form.id}/responses`}
          className="btn btn-ghost btn-sm"
        >
          Responses
        </Link>
      </div>
    </div>
  )
}