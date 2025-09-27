"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SquarePen, Trash } from "lucide-react";

import { eventTypes, EventType } from "./events";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
 
} from "@/components/ui/sheet";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EventTypeItemProps {
  type: EventType;
  onEdit: (type: EventType) => void;
  onDelete: (id: string) => void;
}

const EventTypeItem: React.FC<EventTypeItemProps> = ({ type, onEdit, onDelete }) => (
  <>
    <li className="my-2 flex justify-between items-center">
      <p className="text-sm">{type.name}</p>
      <div className="flex gap-2">
        {/* Edit Button */}
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 p-0"
          onClick={() => onEdit(type)}
        >
          <SquarePen className="h-4 w-4" />
        </Button>
        {/* Delete Button */}
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 p-0"
          onClick={() => onDelete(type.id)}
        >
          <Trash className="h-4 w-4" />
        </Button>
      </div>
    </li>
    <Separator />
  </>
);

export default function EventTypesPage() {
  const [types, setTypes] = useState<EventType[]>(eventTypes);

  // Add Event Type
  const [addOpen, setAddOpen] = useState(false);
  const [newType, setNewType] = useState("");

  // Edit Event Type
  const [editOpen, setEditOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<EventType | null>(null);
  const [editName, setEditName] = useState("");

  // Delete Event Type
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);

  // Add
  const handleAdd = () => {
    if (!newType) return;
    const newEventType: EventType = { id: Math.random().toString(), name: newType };
    setTypes((prev) => [...prev, newEventType]);
    setNewType("");
    setAddOpen(false);
  };

  // Edit
  const handleEditOpen = (type: EventType) => {
    setSelectedType(type);
    setEditName(type.name);
    setEditOpen(true);
  };

  const handleEditSave = () => {
    if (selectedType) {
      setTypes((prev) =>
        prev.map((t) => (t.id === selectedType.id ? { ...t, name: editName } : t))
      );
    }
    setEditOpen(false);
  };

  // Delete
  const handleDeleteClick = (id: string) => {
    setSelectedDeleteId(id);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedDeleteId) {
      setTypes((prev) => prev.filter((t) => t.id !== selectedDeleteId));
    }
    setDeleteOpen(false);
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <div className="px-6">
            {/* Header and Add Button */}
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold">Event Types</h2>

              {/* Add Event Type Sheet */}
              <Sheet open={addOpen} onOpenChange={setAddOpen}>
                <SheetTrigger asChild>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                    + Add Event Type
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[400px] sm:w-[500px] p-4">
                  <SheetHeader>
                    <SheetTitle>Add Event Type</SheetTitle>
                    <SheetDescription>Fill in the details below to add a new type.</SheetDescription>
                  </SheetHeader>
                  <div className="mt-4 space-y-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="add-name">Event Type Name</Label>
                      <Input
                        id="add-name"
                        placeholder="Enter event type"
                        value={newType}
                        onChange={(e) => setNewType(e.target.value)}
                      />
                    </div>
                    <Button
                      onClick={handleAdd}
                      className="bg-orange-500 hover:bg-orange-600 text-white w-full"
                    >
                      Save
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* List Card */}
            <Card className="w-full py-0">
              <CardContent className="px-6">
                <ul>
                  {types.map((type) => (
                    <EventTypeItem
                      key={type.id}
                      type={type}
                      onEdit={handleEditOpen}
                      onDelete={handleDeleteClick}
                    />
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Edit Sheet */}
      <Sheet open={editOpen} onOpenChange={setEditOpen}>
        <SheetContent side="right" className="w-[400px] sm:w-[500px] p-4">
          <SheetHeader>
            <SheetTitle>Edit Event Type</SheetTitle>
            <SheetDescription>Modify the details and save changes.</SheetDescription>
          </SheetHeader>
          <div className="mt-4 space-y-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-name">Event Type Name</Label>
              <Input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <Button
              onClick={handleEditSave}
              className="bg-orange-500 hover:bg-orange-600 text-white w-full"
            >
              Save Changes
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this event type? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-white"
              onClick={handleConfirmDelete}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}