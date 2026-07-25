export function getLessonNumber(lessonId: string): string {
  const match = lessonId.match(/(\d+)$/);
  return match ? match[1].padStart(2, "0") : "01";
}
