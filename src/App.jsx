import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchType, setSearchType] = useState("title"); // "title" or "number"

  useEffect(() => {
    chrome.runtime.sendMessage({ type: "GET_RATINGS" }, (res) => {
      setData(res.data);
    });
  }, []);

  useEffect(() => {
    if (!query) {
      setResults([]);
    } else {
      const filtered = data.filter((p) => {
        if (searchType === "number") {
          // Search by problem number (ID or number in title)
          const problemNumber = query.replace(/\D/g, ""); // Remove non-digits
          if (!problemNumber) return false;

          return (
            p.ID.toString().includes(problemNumber) ||
            p.Title.match(new RegExp(`^${problemNumber}\\.`, "i")) ||
            p.Title.includes(problemNumber)
          );
        } else {
          // Search by title or slug
          return (
            p.Title.toLowerCase().includes(query.toLowerCase()) ||
            p.TitleSlug.toLowerCase().includes(query.toLowerCase())
          );
        }
      });
      setResults(filtered.slice(0, 15));
    }
  }, [query, data, searchType]);

  const getDifficultyColor = (rating) => {
    if (rating < 1400) return "text-green-400";
    if (rating < 1700) return "text-yellow-400";
    if (rating < 2000) return "text-orange-400";
    return "text-red-400";
  };

  const getDifficultyBg = (rating) => {
    if (rating < 1400) return "bg-green-500/20 border-green-500/30";
    if (rating < 1700) return "bg-yellow-500/20 border-yellow-500/30";
    if (rating < 2000) return "bg-orange-500/20 border-orange-500/30";
    return "bg-red-500/20 border-red-500/30";
  };

  return (
    <div className="w-[500px] h-96 bg-gray-900 text-white overflow-hidden">
      <div className="h-full flex flex-col">
        {/* Compact Header */}
        <div className="px-4 py-4 bg-gradient-to-b from-gray-800 to-gray-900 flex-shrink-0">
          <div className="flex items-center justify-center mb-4">
            <img 
              src="/icon.png" 
              alt="LeetCode Ratings" 
              className="w-6 h-6 mr-2"
            />
            <h1 className="text-xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              LeetCode Question Ratings
            </h1>
          </div>

          {/* Compact Search Type Selector */}
          <div className="bg-gray-800 rounded-lg p-1 mb-4 flex max-w-sm mx-auto">
            <button
              onClick={() => setSearchType("title")}
              className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-all duration-200 ${
                searchType === "title"
                  ? "bg-blue-500 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              By Title
            </button>
            <button
              onClick={() => setSearchType("number")}
              className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-all duration-200 ${
                searchType === "number"
                  ? "bg-blue-500 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              By Number
            </button>
          </div>

          {/* Compact Search Input */}
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder={
                searchType === "number"
                  ? "Enter number (e.g., 1, 200)"
                  : "Search title..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <svg
                  className="h-4 w-4 text-gray-400 hover:text-white transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Compact Results */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {query && results.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <svg
                className="mx-auto h-12 w-12 mb-3 opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.441.935-5.98 2.452M16.5 18a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
                />
              </svg>
              <p className="text-sm font-medium">No problems found</p>
              <p className="text-xs mt-1 text-gray-500">
                Try a different search term
              </p>
            </div>
          )}

          <div className="space-y-2">
            {results.map((p) => (
              <div
                key={p.ID}
                className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:bg-gray-750 transition-all duration-200 hover:scale-[1.01] hover:shadow-lg hover:border-gray-600"
              >
                <div className="p-3">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-white leading-tight flex-1 mr-3 text-sm">
                      {p.Title}
                    </h3>
                    <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded flex-shrink-0 font-mono">
                      #{p.ID}
                    </span>
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div
                      className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium border ${getDifficultyBg(
                        p.Rating
                      )}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mr-2 ${getDifficultyColor(
                          p.Rating
                        ).replace("text-", "bg-")}`}
                      ></span>
                      <span className={getDifficultyColor(p.Rating)}>
                        {Math.round(p.Rating)}
                      </span>
                    </div>

                    {p.ContestSlug && (
                      <span className="text-xs text-blue-400 bg-blue-500/20 px-2 py-1 rounded border border-blue-500/30">
                        {p.ContestSlug.replace(
                          "weekly-contest-",
                          "WC-"
                        ).replace("biweekly-contest-", "BC-")}
                      </span>
                    )}
                  </div>

                  {p.TitleSlug && (
                    <div className="mt-2 text-xs text-gray-500 font-mono bg-gray-900/50 px-2 py-1 rounded">
                      {p.TitleSlug}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {results.length >= 15 && (
            <div className="text-center mt-4 text-gray-400 text-xs bg-gray-800 py-2 rounded border border-gray-700">
              Showing first 15 results •{" "}
              <span className="text-blue-400">Refine search for more</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
