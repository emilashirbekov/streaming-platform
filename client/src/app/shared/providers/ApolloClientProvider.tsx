"use client";
import {
  ApolloNextAppProvider,
} from "@apollo/client-integration-nextjs";
import { makeClient } from '@/app/shared/libs/apollo-client'

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}