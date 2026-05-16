import { Form, QuestionType, Response } from "@repo/shared-types";

export const store: {
  forms: Form[],
  responses: Response[],
} = {
  forms: [
    {
      id: "form-1",
      title: "Frontend Survey",
      description: "Tell us about your experience",
      questions: [
        {
          id: "q1",
          title: "Enter your name",
          type: QuestionType.TEXT
        },
        {
          id: "q2",
          title: "Enter your birth date",
          type: QuestionType.DATE
        },
        {
          id: "q3",
          title: "Choose your favorite framework",
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            "React",
            "Vue",
            "Angular"
          ]
        },
        {
          id: "q4",
          title: "Technologies you use",
          type: QuestionType.CHECKBOX,
          options: [
            "TypeScript",
            "Redux",
            "GraphQL",
          ],
        },
      ]
    }
  ],
  responses: [
    {
      id: "sub-1",
      formId: "form-1",
      answers: [
        {
          questionId: "q1",
          values: ["Alex"],
        },
        {
          questionId: "q2",
          values: ["2002-02-02"],
        },
        {
          questionId: "q3",
          values: ["React"],
        },
        {
          questionId: "q4",
          values: [
            "TypeScript",
            "Redux",
          ],
        },
      ],
    }
  ]
};

export const db = {
  getForms: () => store.forms,

  getFormById: (id: string) =>
    store.forms.find((f) => f.id === id),

  createForm: (form: Form) => {
    store.forms.push(form);
    return form;
  },

  // RESPONSES
  addResponse: (response: Response) => {
    store.responses.push(response);
    return response;
  },

  getResponseByFormId: (formId: string) =>
    store.responses.filter((s) => s.formId === formId),
};