# Runtime validation and safe API usage

This file describes how runtime validation has been implemented and how to use the safe API client and hooks.

Key points
- All API responses are validated using zod schemas defined in src/lib/zod/psylog.ts
- The API client (src/lib/api-safe.ts) uses these schemas to perform safe parsing and will return structured errors on schema mismatch
- The React hooks (src/hooks/*) are small examples that use @tanstack/react-query to fetch and cache data

Usage example
1. Install deps: npm install
2. Run the inspector (to fetch OpenAPI + samples): npm run inspect
3. Use the hooks in your React app. Example:

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SubstanceCard } from './src/components/SubstanceCard'

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* your routes and UI */}
    </QueryClientProvider>
  )
}
```

Notes
- The zod schemas are intentionally permissive (optional fields + passthrough) to avoid breaking on schema drift. They should be reviewed if the OpenAPI has very strict required fields.
- Do not hard-code substance information anywhere in the UI — always fetch and validate from the PsyLog API.
