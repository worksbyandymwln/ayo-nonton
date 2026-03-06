"use client";

import { useState } from "react";

export function PurchaseButton({ filmId, price }: { filmId: string; price: number }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handlePurchase() {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const res = await fetch("/api/purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filmId })
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Gagal membeli film.");
      return;
    }

    setSuccess(true);
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handlePurchase}
        disabled={loading}
        className="rounded-full bg-primary px-4 py-2 text-sm font-medium hover:bg-red-500 disabled:opacity-60"
      >
        {loading ? "Memproses..." : `Beli akses (${price} koin)`}
      </button>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {success && (
        <p className="text-xs text-accent">
          Pembelian berhasil. Muat ulang halaman untuk menonton.
        </p>
      )}
    </div>
  );
}

