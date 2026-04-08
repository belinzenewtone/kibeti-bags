"use client";

import { useMemo, useState } from "react";
import { Loader2, MapPin, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emitBanner } from "@/lib/feedback/banner-events";

type DeliveryZoneRecord = {
  id: string;
  name: string;
  flatFee: number;
  sortOrder: number;
  isActive: boolean;
};

type EditableDeliveryZone = {
  id: string;
  name: string;
  flatFeeKes: number;
  sortOrder: number;
  isActive: boolean;
};

type DeliveryZonesManagerProps = {
  zones: DeliveryZoneRecord[];
};

function toEditable(zone: DeliveryZoneRecord): EditableDeliveryZone {
  return {
    id: zone.id,
    name: zone.name,
    flatFeeKes: Number((zone.flatFee / 100).toFixed(2)),
    sortOrder: zone.sortOrder,
    isActive: zone.isActive,
  };
}

export function DeliveryZonesManager({ zones }: DeliveryZonesManagerProps) {
  const [rows, setRows] = useState<EditableDeliveryZone[]>(zones.map(toEditable));
  const [creating, setCreating] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [newZone, setNewZone] = useState({
    name: "",
    flatFeeKes: 0,
    sortOrder: rows.length,
    isActive: true,
  });

  const sortedRows = useMemo(
    () => [...rows].sort((a, b) => (a.sortOrder === b.sortOrder ? a.name.localeCompare(b.name) : a.sortOrder - b.sortOrder)),
    [rows],
  );

  function updateRow(id: string, patch: Partial<EditableDeliveryZone>) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function createZone() {
    if (!newZone.name.trim()) {
      emitBanner({ tone: "warning", message: "Destination name is required." });
      return;
    }

    setCreating(true);

    const response = await fetch("/api/admin/delivery-zones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newZone.name.trim(),
        flatFee: Math.round(newZone.flatFeeKes * 100),
        sortOrder: Math.max(0, Math.round(newZone.sortOrder)),
        isActive: newZone.isActive,
      }),
    });

    const result = (await response.json().catch(() => ({}))) as { error?: string; zone?: DeliveryZoneRecord };
    if (!response.ok || !result.zone) {
      emitBanner({ tone: "danger", message: result.error ?? "Unable to add destination." });
      setCreating(false);
      return;
    }

    setRows((current) => [...current, toEditable(result.zone as DeliveryZoneRecord)]);
    setNewZone((current) => ({
      ...current,
      name: "",
      flatFeeKes: 0,
      sortOrder: current.sortOrder + 1,
    }));
    emitBanner({ tone: "success", message: "Destination added." });
    setCreating(false);
  }

  async function saveZone(zone: EditableDeliveryZone) {
    setSavingId(zone.id);

    const response = await fetch(`/api/admin/delivery-zones/${zone.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: zone.name.trim(),
        flatFee: Math.round(zone.flatFeeKes * 100),
        sortOrder: Math.max(0, Math.round(zone.sortOrder)),
        isActive: zone.isActive,
      }),
    });

    const result = (await response.json().catch(() => ({}))) as { error?: string; zone?: DeliveryZoneRecord };
    if (!response.ok || !result.zone) {
      emitBanner({ tone: "danger", message: result.error ?? "Unable to update destination." });
      setSavingId(null);
      return;
    }

    setRows((current) =>
      current.map((row) => (row.id === zone.id ? toEditable(result.zone as DeliveryZoneRecord) : row)),
    );
    emitBanner({ tone: "success", message: "Destination updated." });
    setSavingId(null);
  }

  async function deleteZone(id: string, name: string) {
    const confirmed = window.confirm(`Delete destination "${name}"?`);
    if (!confirmed) {
      return;
    }

    setDeletingId(id);

    const response = await fetch(`/api/admin/delivery-zones/${id}`, {
      method: "DELETE",
    });

    const result = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      emitBanner({ tone: "danger", message: result.error ?? "Unable to delete destination." });
      setDeletingId(null);
      return;
    }

    setRows((current) => current.filter((row) => row.id !== id));
    emitBanner({ tone: "warning", message: "Destination deleted." });
    setDeletingId(null);
  }

  return (
    <section className="space-y-5">
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-4 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[var(--accent)]" />
          <h2 className="font-medium text-[var(--text-primary)]">Add delivery destination</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="zone-name">Destination name</Label>
            <Input
              id="zone-name"
              value={newZone.name}
              onChange={(event) => setNewZone((current) => ({ ...current, name: event.target.value }))}
              placeholder="Nairobi CBD"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zone-fee">Delivery fee (KES)</Label>
            <Input
              id="zone-fee"
              type="number"
              min={0}
              step="1"
              value={newZone.flatFeeKes}
              onChange={(event) =>
                setNewZone((current) => ({ ...current, flatFeeKes: Number(event.target.value || 0) }))
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zone-sort">Sort order</Label>
            <Input
              id="zone-sort"
              type="number"
              min={0}
              value={newZone.sortOrder}
              onChange={(event) => setNewZone((current) => ({ ...current, sortOrder: Number(event.target.value || 0) }))}
            />
          </div>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
          <input
            type="checkbox"
            checked={newZone.isActive}
            onChange={(event) => setNewZone((current) => ({ ...current, isActive: event.target.checked }))}
          />
          Active destination
        </label>
        <Button type="button" className="mt-4" onClick={createZone} disabled={creating}>
          {creating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add destination
            </>
          )}
        </Button>
      </div>

      <div className="space-y-3">
        {sortedRows.length > 0 ? (
          sortedRows.map((zone) => (
            <article key={zone.id} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="grid gap-3 md:grid-cols-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor={`name-${zone.id}`}>Destination</Label>
                  <Input
                    id={`name-${zone.id}`}
                    value={zone.name}
                    onChange={(event) => updateRow(zone.id, { name: event.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`fee-${zone.id}`}>Fee (KES)</Label>
                  <Input
                    id={`fee-${zone.id}`}
                    type="number"
                    min={0}
                    step="1"
                    value={zone.flatFeeKes}
                    onChange={(event) => updateRow(zone.id, { flatFeeKes: Number(event.target.value || 0) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`sort-${zone.id}`}>Sort order</Label>
                  <Input
                    id={`sort-${zone.id}`}
                    type="number"
                    min={0}
                    value={zone.sortOrder}
                    onChange={(event) => updateRow(zone.id, { sortOrder: Number(event.target.value || 0) })}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={zone.isActive}
                    onChange={(event) => updateRow(zone.id, { isActive: event.target.checked })}
                  />
                  Active
                </label>
                <div className="flex items-center gap-2 sm:ml-auto">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => saveZone(zone)}
                    disabled={savingId === zone.id || deletingId === zone.id}
                  >
                    {savingId === zone.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        Save
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    onClick={() => deleteZone(zone.id, zone.name)}
                    disabled={savingId === zone.id || deletingId === zone.id}
                  >
                    {deletingId === zone.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
            No delivery destinations configured yet.
          </div>
        )}
      </div>
    </section>
  );
}
