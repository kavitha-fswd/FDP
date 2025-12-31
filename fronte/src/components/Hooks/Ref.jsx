import { useEffect, useState, useRef } from "react";

const Ref = () => {
  const [chromePage, movingChromePage] = useState(""); // correct state names
  const prevRender = useRef(""); // use const, not var

  useEffect(() => {
    prevRender.current = chromePage; // store previous value
  }, [chromePage]);

  return (
    <div>
      <h1>Enter a website Name</h1>
      <input
        type="text"
        value={chromePage}
        onChange={(e) => movingChromePage(e.target.value)}
      />
      <h1>The current page rendered is {chromePage}</h1>
      <h2>The previous page rendered is {prevRender.current}</h2>
    </div>
  );
};
export default Ref;
