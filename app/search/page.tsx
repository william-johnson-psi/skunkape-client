import { Suspense } from "react";
import NavBar from "../foundation/NavBar";
import Search from "./Search";

export default function SearchPage() {
  return (
    <div>
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Search</h1>
        <Suspense>
          <Search />
        </Suspense>
      </div>
    </div>
  );
}
