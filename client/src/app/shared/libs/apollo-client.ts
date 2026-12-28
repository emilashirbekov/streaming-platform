import { HttpLink } from '@apollo/client'
import {
  ApolloClient,
  InMemoryCache
} from '@apollo/client-integration-nextjs'

export function makeClient() {
  const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_SERVER_URL,
    credentials: 'include'
  })

  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache()
  })
}