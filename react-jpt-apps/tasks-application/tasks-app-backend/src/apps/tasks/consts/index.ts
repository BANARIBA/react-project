export const TaskStatus = {
  PENDING: 'PENDING',
  ON_HOLD: 'ON HOLD',
  COMPLETED: 'COMPLETED',
  IN_PROGRESS: 'IN PROGRESS',
  UNDER_REVIEW: 'UNDER REVIEW',
} as const;

export type TaskStatusType = (typeof TaskStatus)[keyof typeof TaskStatus];
