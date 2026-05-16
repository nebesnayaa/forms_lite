import {
  createApi,
  fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

import type { Form, Answer, QuestionInput } from "@repo/shared-types";
import type { Response as FormResponse } from "@repo/shared-types";

interface CreateFormArgs {
  title: string;
  description?: string;
  questions: QuestionInput[];
}

interface SubmitResponseArgs {
  formId: string;
  answers: Answer[];
}

const gqlRequest = (query: string, variables?: Record<string, unknown>) => ({
  url: "/qraphql",
  method: "POST",
  body: { query, variables },
});

export const api = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000",
  }),

  tagTypes: ["Forms", "Responses"],

  endpoints: (builder) => ({
    getForms: builder.query<Form[], void>({
      query: () =>
        gqlRequest(`
          query {
            forms {
              id
              title
              description
            }
          }
        `),
      transformResponse: (res: { data: { forms: Form[] } }) =>
        res.data.forms,
      providesTags: ["Forms"],
    }),

    getForm: builder.query<Form, string>({
      query: (id) =>
        gqlRequest(`
          query GetForm($id: ID!) {
            form(id: $id) {
              id
              title
              description
              questions {
                id
                title
                type
                options
              }
            }
          }  
        `,
          { id }
        ),
      transformResponse: (res: { data: { form: Form } }) =>
        res.data.form,
      providesTags: (_result, _error, id) => [
        { type: "Forms", id }
      ],
    }),

    getResponses: builder.query<FormResponse[], string>({
      query: (formId) =>
        gqlRequest(`
          query GetResponses($formId: ID!) {
            responses(formId: $formId) {
              id
              formId
              answers {
                questionId
                values
              }
            }
          }
        `,
          { formId }
        ),
      transformResponse: (res: { data: { responses: FormResponse[] } }) =>
        res.data.responses,
      providesTags: (_result, _error, formId) => [
        { type: "Responses", id: formId },
      ],
    }),

    createForm: builder.mutation<Form, CreateFormArgs>({
      query: (args) =>
        gqlRequest(`
          mutation CreateForm(
            $title: String!
            $description: String
            $questions: [QuestionInput!]!
          ) {
            createForm(
              title: $title
              description: $description
              questions: $questions
            ) {
              id
              title
              description
              questions {
                id
                title
                type
                options
              }
            }
          }
        `,
          args as unknown as Record<string, unknown>
        ),
      transformResponse: (res: { data: { createForm: Form } }) =>
        res.data.createForm,
      invalidatesTags: ["Forms"],
    }),

    submitResponse: builder.mutation<FormResponse, SubmitResponseArgs>({
      query: (args) =>
        gqlRequest(`
          mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) {
            submitResponse(formId: $formId, answers: $answers) {
              id
              formId
              answers {
                questionId
                values
              }
            }
          }  
        `,
          args as unknown as Record<string, unknown>
        ),
      transformResponse: (res: { data: { submitResponse: FormResponse } }) =>
        res.data.submitResponse,
      invalidatesTags: (_result, _error, { formId }) => [
        { type: "Responses", id: formId }
      ],
    }),
  }),
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useSubmitResponseMutation
} = api;