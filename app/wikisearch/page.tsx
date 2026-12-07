import { Suspense } from "react";
import NavBar from "../foundation/NavBar";
import WikiSearch from "./WikiSearch";

export default function WikiSearchPage() {
  return (
    <div>
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">WikiSearch</h1>
        <Suspense>
          <WikiSearch />
        </Suspense>
      </div>
    </div>
  );
}
