"use client";

import { useState } from "react";

interface EnsInputFormProps {
  onSubmit: (ensName: string) => void;
  loading?: boolean;
}

export default function EnsInputForm({ onSubmit, loading }: EnsInputFormProps) {
  const [ensName, setEnsName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!ensName.trim()) {
      setError("Please enter an ENS name");
      return;
    }

    // Ensure it ends with .eth
    const normalizedEns = ensName.trim().toLowerCase();
    if (!normalizedEns.endsWith(".eth")) {
      setError("ENS name must end with .eth");
      return;
    }

    onSubmit(normalizedEns);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="mb-4">
        <label
          htmlFor="ens-input"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          ENS Name
        </label>
        <div className="flex gap-2">
          <input
            id="ens-input"
            type="text"
            value={ensName}
            onChange={(e) => setEnsName(e.target.value)}
            placeholder="vitalik.eth"
            disabled={loading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Loading..." : "Generate"}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      <div className="text-sm text-gray-500">
        <p className="mb-1">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {["vitalik.eth", "0xthrpw.eth", "caveman.eth"].map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setEnsName(example)}
              disabled={loading}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-xs"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

