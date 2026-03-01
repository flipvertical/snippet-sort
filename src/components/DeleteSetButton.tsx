"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteSetButton({
  setId,
  setName,
}: {
  setId: number;
  setName: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(`Delete "${setName}"? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      await fetch(`/api/sets/${setId}`, { method: "DELETE" });
      router.refresh();
    } catch {
      alert("Failed to delete set");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="text-sm text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded disabled:opacity-50"
    >
      {deleting ? "..." : "Delete"}
    </button>
  );
}
