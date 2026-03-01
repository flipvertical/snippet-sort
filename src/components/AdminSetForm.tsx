"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { parseBlocks } from "@/lib/parseBlocks";
import BlockPreview from "./BlockPreview";

interface AdminSetFormProps {
  initialName?: string;
  initialRawText?: string;
  setId?: number;
}

export default function AdminSetForm({
  initialName = "",
  initialRawText = "",
  setId,
}: AdminSetFormProps) {
  const [name, setName] = useState(initialName);
  const [rawText, setRawText] = useState(initialRawText);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const parsedBlocks = parseBlocks(rawText);
  const isEdit = setId !== undefined;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !rawText.trim()) {
      setError("Name and text are required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const url = isEdit ? `/api/sets/${setId}` : "/api/sets";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), rawText: rawText.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }

      router.push("/admin-y");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Set Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Macbeth Act 2 Scene 2 — Sleep"
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="rawText" className="block text-sm font-medium text-gray-700 mb-1">
          Blocks (one per line, format: <code className="bg-gray-100 px-1 rounded">Type: Content text...</code>)
        </label>
        <textarea
          id="rawText"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          rows={12}
          placeholder={`Question: How does Shakespeare...\nEvidence: Immediately after the murder...\nTechnique: Shakespeare uses personification...\nExplanation: By having Macbeth say...\nPoint: Shakespeare uses the idea...\nRelevance: This moment shows...`}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <BlockPreview blocks={parsedBlocks} />

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || parsedBlocks.length === 0}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : isEdit ? "Update Set" : "Create Set"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin-y")}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
