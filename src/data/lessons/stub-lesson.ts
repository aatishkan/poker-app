// Helper to generate a stub lesson quickly
import type { Lesson } from '../../types'

export function makeStubLesson(
  id: string,
  trackId: string,
  title: string,
  conceptTags: string[],
  estimatedMinutes = 8,
): Lesson {
  return {
    id,
    trackId,
    title,
    estimatedMinutes,
    conceptTags,
    prerequisiteLessonIds: [],
    content: {
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Content coming soon',
          body: `The full lesson content for "${title}" is being written. Check back soon!`,
        },
      ],
    },
    drills: [],
  }
}
