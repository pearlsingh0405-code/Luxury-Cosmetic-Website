"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/Misc";
import { useToast } from "@/lib/toast";
import { getAddresses, saveAddress, deleteAddress } from "@/lib/account-data";
import type { Address } from "@/lib/types";

const INDIAN_STATES = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", "Telangana", "Gujarat", "Uttar Pradesh", "Rajasthan", "Punjab"];

const EMPTY: Omit<Address, "id"> = { name: "", phone: "", line1: "", line2: "", landmark: "", city: "", state: INDIAN_STATES[0], pincode: "", country: "India", isDefaultShipping: false };

export default function AddressesPage() {
  const { push } = useToast();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [editing, setEditing] = useState<Omit<Address, "id"> | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setAddresses(getAddresses());
  }, []);

  function startNew() {
    setEditing(EMPTY);
    setEditingId(null);
  }

  function startEdit(a: Address) {
    setEditing(a);
    setEditingId(a.id);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const address: Address = { ...editing, id: editingId ?? crypto.randomUUID() };
    setAddresses(saveAddress(address));
    setEditing(null);
    setEditingId(null);
    push("Address saved");
  }

  function handleDelete(id: string) {
    setAddresses(deleteAddress(id));
    push("Address removed");
  }

  if (editing) {
    return (
      <form onSubmit={handleSave} className="max-w-lg space-y-4">
        <h2 className="text-body-md font-medium text-ink">{editingId ? "Edit address" : "Add address"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
          <Input label="Phone" type="tel" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} required />
        </div>
        <Input label="Pincode" value={editing.pincode} onChange={(e) => setEditing({ ...editing, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} required />
        <Input label="House/Flat, Building" value={editing.line1} onChange={(e) => setEditing({ ...editing, line1: e.target.value })} required />
        <Input label="Street/Area (optional)" value={editing.line2 ?? ""} onChange={(e) => setEditing({ ...editing, line2: e.target.value })} />
        <Input label="Landmark (optional)" value={editing.landmark ?? ""} onChange={(e) => setEditing({ ...editing, landmark: e.target.value })} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="City" value={editing.city} onChange={(e) => setEditing({ ...editing, city: e.target.value })} required />
          <Select label="State" value={editing.state} onChange={(e) => setEditing({ ...editing, state: e.target.value })}>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
        <Checkbox label="Set as default shipping address" checked={!!editing.isDefaultShipping} onChange={(e) => setEditing({ ...editing, isDefaultShipping: e.target.checked })} />
        <div className="flex gap-2">
          <Button type="submit">Save address</Button>
          <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-body-md font-medium text-ink">Addresses</h2>
        <Button size="sm" onClick={startNew} disabled={addresses.length >= 10}>
          <Plus className="h-3.5 w-3.5" aria-hidden /> Add address
        </Button>
      </div>
      {addresses.length === 0 ? (
        <EmptyState title="No saved addresses" description="Add an address to speed up checkout." action={<Button onClick={startNew}>Add address</Button>} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {addresses.map((a) => (
            <li key={a.id} className="rounded-md border border-line-subtle p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-body-sm font-medium text-ink">{a.name}</p>
                {a.isDefaultShipping && <Badge tone="accent">Default</Badge>}
              </div>
              <p className="mt-1 text-body-sm text-ink-muted">
                {a.line1}
                {a.line2 && `, ${a.line2}`}
                <br />
                {a.city}, {a.state} {a.pincode}
                <br />
                {a.phone}
              </p>
              <div className="mt-3 flex gap-3">
                <button onClick={() => startEdit(a)} className="flex items-center gap-1 text-body-xs text-accent hover:underline">
                  <Pencil className="h-3 w-3" aria-hidden /> Edit
                </button>
                <button onClick={() => handleDelete(a.id)} className="flex items-center gap-1 text-body-xs text-critical hover:underline">
                  <Trash2 className="h-3 w-3" aria-hidden /> Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
