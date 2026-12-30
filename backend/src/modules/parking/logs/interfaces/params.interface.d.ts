interface ReviewParams {
  userId: string;
}

interface ReviseParams {
  logEntries: { logEntryId: number; amount: number }[];
  userId: string;
}
