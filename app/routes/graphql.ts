import { createYoga } from "graphql-yoga";
import { schema } from "~/graphql/schema";
import type { LoaderFunction, ActionFunction } from "@remix-run/node";

// Kreiraj Yoga server
const yoga = createYoga({
  schema,
  graphqlEndpoint: "/graphql",
  fetchAPI: { Request, Response }, // obavezno za Remix
});

// Remix loader handler
export const loader: LoaderFunction = async ({ request }) => {
  return yoga.handleRequest(request);
};

// Remix action handler (POST request)
export const action: ActionFunction = async ({ request }) => {
  return yoga.handleRequest(request);
};
