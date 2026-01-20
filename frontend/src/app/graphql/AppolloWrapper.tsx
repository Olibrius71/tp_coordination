"use client";

import { ApolloProvider } from "@apollo/client/react";
import apolloClient from "@/app/graphql/apollo-client";

interface ApolloWrapperProps {
  children: React.ReactNode;
}

export default function ApolloWrapper({ children }: ApolloWrapperProps) {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
}
