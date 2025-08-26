import markdownit from "markdown-it";

// comment out the code below to use the default markdown renderer
// const MarkdownComponents: Components = {
//   code({
//     inline,
//     className,
//     ...props
//   }: {
//     inline?: boolean;
//     className?: string;
//   } & Record<string, unknown>): ReactNode {
//     return <code className={className} {...props} />;
//   },
//   h1: 'b',
//   h2: 'b',
//   h3: 'b',
//   li({
//     inline,
//     className,
//     index,
//     ordered,
//     ...props
//   }: {
//     index?: number;
//     inline?: boolean;
//     className?: string;
//   } & Record<string, unknown>): ReactNode {
//     return typeof index === 'number' ? (
//       <div className="flex gap-2 items-start">
//         {ordered ? (
//           <div className="flex flex-shrink-0">
//             <span>{index + 1}</span>
//             <span>.</span>
//           </div>
//         ) : (
//           <div className="flex flex-shrink-0">
//             <span>-</span>
//           </div>
//         )}
//         <span className={className} {...props} />
//       </div>
//     ) : (
//       <span className={className} {...props} />
//     );
//   },
// };

type Props = {
  content: string;
  withTable?: boolean;
  isPreamble?: boolean;
};

// Function to remove links in format (https://...)
const removeLinksInParentheses = (text: string): string => {
  // Regex to match (https://...) or (http://...) patterns, but exclude ](https://...) patterns
  return text.replace(/(?<!\])\s*\(https?:\/\/[^)]+\)/g, "");
};

const MarkdownRenderer: React.FC<Props> = ({ content, withTable = false }) => {
  return (
    <>
      {content ? (
        <div
          className={`hol-markdown ${withTable ? "with-table" : ""}`}
          dangerouslySetInnerHTML={{
            __html: (() => {
              // Remove links in parentheses before rendering
              const cleanedContent = removeLinksInParentheses(content);

              const html = markdownit({
                breaks: true,
                html: withTable,
              }).render(cleanedContent);
              const div = document.createElement("div");
              div.innerHTML = html;
              const olElements = div.getElementsByTagName("ol");
              if (olElements?.length > 0) {
                Array.from(olElements).forEach((ol) => {
                  ol.setAttribute("style", "list-style-type: decimal");
                  ol.setAttribute("style", "padding-left: 1.25rem");
                });
              }

              const ulElements = div.getElementsByTagName("ul");
              if (ulElements?.length > 0) {
                Array.from(ulElements).forEach((ol) => {
                  ol.setAttribute("style", "list-style-type: disc");
                  ol.setAttribute("style", "padding-left: 1.25rem");
                });
              }

              // Replace all <a> tags with <span> tags
              const aElements = div.getElementsByTagName("a");
              if (aElements?.length > 0) {
                Array.from(aElements).forEach((a) => {
                  const span = document.createElement("span");
                  // Copy all attributes except href
                  Array.from(a.attributes).forEach((attr) => {
                    if (attr.name !== "href") {
                      span.setAttribute(attr.name, attr.value);
                    }
                  });
                  // Copy inner content
                  span.innerHTML = a.innerHTML;
                  // Add a class to identify converted links if needed
                  span.classList.add("converted-link");
                  // Replace the <a> tag with <span>
                  a.parentNode?.replaceChild(span, a);
                });
              }

              return div.innerHTML;
            })(),
          }}
        />
      ) : (
        ""
      )}
    </>
  );
};

export default MarkdownRenderer;
