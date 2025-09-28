import { PropsWithChildren, ReactNode } from "react";

export default function Button({ children }: PropsWithChildren) {
  return (
    <button className="py-1 px-4 border rounded-md bg-amber-300">
      {children}
    </button>
  );
}

// type Props = {
//   children: ReactNode;
// };
