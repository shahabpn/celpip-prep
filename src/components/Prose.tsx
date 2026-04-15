export default function Prose({ html }: { html: string }) {
  return (
    <div
      className="prose prose-neutral dark:prose-invert max-w-none
        prose-headings:font-semibold prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-8
        prose-p:leading-7 prose-li:my-1
        prose-table:text-sm prose-th:bg-neutral-100 dark:prose-th:bg-neutral-900
        prose-code:rounded prose-code:bg-neutral-100 dark:prose-code:bg-neutral-900 prose-code:px-1
        prose-pre:bg-neutral-950 prose-pre:text-neutral-100"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
