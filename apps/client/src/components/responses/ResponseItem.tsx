import type { Answer, Question } from "@repo/shared-types";

interface Props {
  index: number;
  answers: Answer[];
  questions: Question[];
}

const ResponseItem = ({ index, answers, questions }: Props) => {
  const questionMap = new Map(questions.map((q) => [q.id, q.title]));

  return (
    <div className="border-1 border-gray-300 rounded-lg py-4 px-5">
      <p className="text-sm text-mauve-950 font-semibold mb-3 pb-3 border-b-1 border-b-gray-300">
        Response #{index + 1}
      </p>
      <div className="flex flex-col gap-2.5">
        {answers.map((answer) => (
          <div key={answer.questionId}>
            <p className="text-sm text-mauve-900 mb-0.5">
              {questionMap.get(answer.questionId) ?? "Unknown question"}
            </p>
            <p className="text-sm font-medium text-mauve-950">
              {answer.values.length > 0 ? answer.values.join(", ") : "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResponseItem;