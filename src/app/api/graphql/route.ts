import { createYoga, createSchema } from 'graphql-yoga'

const typeDefs = `
  type Archive {
    id: Int!
    title: String!
    author: String!
    content: String
    isPrivate: Boolean!
    category: String!
  }

  type User {
    username: String!
    role: String!
    id: Int!
  }

  type Query {
    archives(category: String): [Archive!]!
    archive(id: Int!): Archive
    me: User
    systemStatus: String!
  }
`

const archives = [
  { id: 101, title: 'Introduction to Aetheris', author: 'The Archivist', content: 'Welcome to the celestial repository of knowledge.', isPrivate: false, category: 'General' },
  { id: 102, title: 'Principles of Flow', author: 'Lumina', content: 'The flow of energy through the cosmos is constant.', isPrivate: false, category: 'Philosophy' },
  { id: 1337, title: 'The Hidden Celestial Vault', author: 'Overseer', content: 'PUxTHM{G6aphQL_H1dd3n_D4t4_Sc6ap3r}', isPrivate: true, category: 'Classified' },
  { id: 204, title: 'Archival Maintenance Log', author: 'Automaton-01', content: 'Routine checks complete. All shards stable.', isPrivate: false, category: 'System' },
]

const resolvers = {
  Query: {
    archives: (_: unknown, { category }: { category?: string }) => {
      // Intentionally leak non-private archives
      return archives.filter(a => !a.isPrivate && (!category || a.category === category))
    },
    archive: (_: unknown, { id }: { id: number }) => {
      // VULNERABILITY: No check if the user is authorized to view private archives by ID
      return archives.find(a => a.id === id)
    },
    me: () => ({ username: 'Seeker_92', role: 'Novice', id: 100 }),
    systemStatus: () => 'All celestial nodes operational.'
  }
}

const schema = createSchema({
  typeDefs,
  resolvers
})

const { handleRequest } = createYoga({
  schema,
  graphqlEndpoint: '/api/graphql',
  fetchAPI: { Response }
})

export async function GET(request: Request) {
  return handleRequest(request, {})
}

export async function POST(request: Request) {
  return handleRequest(request, {})
}

export async function OPTIONS(request: Request) {
  return handleRequest(request, {})
}
