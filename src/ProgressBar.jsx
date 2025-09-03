import React, { useEffect, useState } from "react";

export const ProgressBar = ({ isEmpty, onCompleted }) => {
  const [startTransition, setStartTransition] = useState(false);
  useEffect(() => {
    if (isEmpty || startTransition) {
      return;
    }
    setStartTransition(true);
  }, [isEmpty]);
  return (
    <>
      <div className="bar">
        <div
          className={["bar-contents", startTransition && "bar-contents--filled"]
            .filter(Boolean)
            .join(" ")}
          onTransitionEnd={() => {
            onCompleted();
          }}
        />
      </div>
    </>
  );
};
