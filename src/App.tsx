import { useEffect, useState } from "react";
import LZString from "lz-string";
import Textarea from "./components/textarea";

export default function App() {
  const [text, setText] = useState("");
  const [activeTab, setActiveTab] = useState("");

  // 🔁 Load from URL on first render
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const data = params.get("data");

    if (data) {
      const decompressed = LZString.decompressFromEncodedURIComponent(data);

      if (decompressed) {
        setText(decompressed);
        setActiveTab("textarea");
      } else {
        console.error("Invalid compressed data in URL");
      }
    }
  }, []);

  // 🔗 Update URL when text changes
  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;
    setText(value);

    const compressed = LZString.compressToEncodedURIComponent(value);

    const newUrl = `${window.location.pathname}?data=${compressed}`;
    window.history.replaceState(null, "", newUrl);
  }

  return (
    <>
      {/* <button
        onClick={() => setActiveTab("textarea")}
        className="cursor-pointer"
      >
        Text area
      </button>
      {activeTab === "textarea" && (
        <Textarea value={text} onChange={handleChange} />
      )} */}
      <Textarea value={text} onChange={handleChange} />
    </>
  );
}
