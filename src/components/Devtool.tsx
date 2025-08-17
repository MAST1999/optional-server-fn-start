import { createServerFn } from "@tanstack/react-start";

// Should not be included in the final bundle because it's only used in the devtool
const updateDataFn = createServerFn().handler(() => {
  console.log("Called");
  return "Hello";
});

export function Devtool() {
  return (
    <div className="px-4 py-2">
      <button
        onClick={() => {
          updateDataFn();
        }}
      >
        Run
      </button>
    </div>
  );
}
