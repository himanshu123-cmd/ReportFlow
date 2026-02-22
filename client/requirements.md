## Packages
framer-motion | Complex animations and page transitions
recharts | Analytics charts for the dashboard
date-fns | Date formatting for tables and reports
clsx | Conditional class merging (utility)
tailwind-merge | Utility for merging tailwind classes

## Notes
Auth uses JWT stored in localStorage.
The API requires `Authorization: Bearer <token>` header for protected routes.
I will create a specific `use-auth.ts` hook to handle token management and initial user fetching.
Base components will use a "premium SaaS" aesthetic with subtle gradients and shadows.
