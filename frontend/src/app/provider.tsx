'use client';

import {ApolloClient, HttpLink, InMemoryCache} from '@apollo/client';
import {ApolloProvider} from "@apollo/client/react";

const httpLink = new HttpLink({
  uri: 'http://localhost:8081/v1/graphql',
  headers: {
    'x-hasura-admin-secret': 'your-admin-secret' // From your Hasura setup
  }
});

const client = new ApolloClient({
  link: httpLink, // Use the httpLink instead of direct uri
  cache: new InMemoryCache(),
});

export function Provider ({ children: children }: { children: React.ReactNode }) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}