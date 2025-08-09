export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-16'

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET'
)

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID'
)
export const token = assertValue(
  "skjAPSncPS1oAVGbh4YjnYZUI8fSJ330ZFdfmAQfo1HQTJQgmhQot3bIhcjj48i9lkMmR6cXYfwWTKiUGziUlqzuQMt6lYoOoAh3ob8EN35kNkPu5xjZuAr2t6tKxgpG3qh2FAiMmM068UDJAJiyuAvk4fQtqY6wSQhpVVMT4UhhFc0EgY6Z",
  'Missing environment variable: SANITY_API_TOKEN'
)
function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }

  return v
}