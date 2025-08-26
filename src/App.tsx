import { useState } from "react";
import MarkdownRenderer from "./MarkdownRenderer";

function App() {
  const [markdown, setMarkdown] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMarkdown(e.target.value);
  };

  return (
    <>
      <div className="max-w-[1200px] mx-auto h-screen">
        <div className="grid grid-cols-2 gap-4 h-full">
          <div className="bg-white rounded-lg p-4 border border-neutral-500 h-full">
            <textarea
              className="w-full h-full p-0 outline-1 resize-none"
              placeholder="Enter your markdown here..."
              value={markdown}
              onChange={handleChange}
            />
          </div>
          <div className="bg-white rounded-lg p-4 border border-neutral-500 h-full">
            <MarkdownRenderer content={markdown} withTable />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
