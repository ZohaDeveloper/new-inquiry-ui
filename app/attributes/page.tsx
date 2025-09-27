"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SquarePen, Trash, LucideProps } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetFooter,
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

import { venueAttributes, VenueAttribute } from "./attributes";

// Fix: use proper LucideProps instead of any
interface VenueAttributeFixed extends Omit<VenueAttribute, "icon"> {
  icon?: React.ComponentType<LucideProps>;
}

interface AttributeItemProps {
  attribute: VenueAttributeFixed;
  onEdit: (attribute: VenueAttributeFixed) => void;
  onDelete: (id: string) => void;
}

const AttributeItem: React.FC<AttributeItemProps> = ({
  attribute,
  onEdit,
  onDelete,
}) => {
  const Icon = attribute.icon;

  return (
    <>
      <li className="my-2 flex justify-between items-center">
        <p className="text-sm flex items-center gap-2">
          {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
          {attribute.name}
        </p>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 p-0"
            onClick={() => onEdit(attribute)}
          >
            <SquarePen className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(attribute.id)}
          >
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      </li>
      <Separator />
    </>
  );
};

export default function AttributesPage() {
  const [attributes, setAttributes] = useState<VenueAttributeFixed[]>(venueAttributes);

  // Add Attribute
  const [addName, setAddName] = useState("");

  // Edit Attribute
  const [editOpen, setEditOpen] = useState(false);
  const [selectedAttr, setSelectedAttr] = useState<VenueAttributeFixed | null>(null);
  const [editName, setEditName] = useState("");

  // Delete Attribute
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);

  // Add
  const handleAdd = () => {
    if (!addName) return;
    const newAttr: VenueAttributeFixed = {
      id: Math.random().toString(),
      name: addName,
      // icon is optional
    };
    setAttributes((prev) => [...prev, newAttr]);
    setAddName("");
  };

  // Edit
  const handleEditOpen = (attribute: VenueAttributeFixed) => {
    setSelectedAttr(attribute);
    setEditName(attribute.name);
    setEditOpen(true);
  };

  const handleEditSave = () => {
    if (selectedAttr) {
      setAttributes((prev) =>
        prev.map((attr) =>
          attr.id === selectedAttr.id ? { ...attr, name: editName } : attr
        )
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
      setAttributes((prev) => prev.filter((attr) => attr.id !== selectedDeleteId));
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
              <h2 className="text-2xl font-bold">Attributes</h2>

              {/* Attribute Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                    + Add Attribute
                  </Button>
                </SheetTrigger>
                <SheetContent className="p-4">
                  <SheetHeader>
                    <SheetTitle>Add New Attribute</SheetTitle>
                    <SheetDescription>
                      Fill in the details below to add a new attribute.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="py-4 space-y-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="add-name">Attribute Name</Label>
                      <Input
                        id="add-name"
                        placeholder="e.g., WiFi, Parking"
                        value={addName}
                        onChange={(e) => setAddName(e.target.value)}
                      />
                    </div>
                  </div>
                  <SheetFooter>
                    <Button
                      className="bg-pink-500 hover:bg-pink-600 text-white"
                      onClick={handleAdd}
                    >
                      Save Attribute
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>

            {/* List Card */}
            <Card className="w-full py-0">
              <CardContent className="px-6">
                <ul>
                  {attributes.map((attribute) => (
                    <AttributeItem
                      key={attribute.id}
                      attribute={attribute}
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
        <SheetContent className="p-4">
          <SheetHeader>
            <SheetTitle>Edit Attribute</SheetTitle>
            <SheetDescription>
              Modify the details of this attribute and save changes.
            </SheetDescription>
          </SheetHeader>
          <div className="py-4 space-y-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-name">Attribute Name</Label>
              <Input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
          </div>
          <SheetFooter>
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-white"
              onClick={handleEditSave}
            >
              Save Changes
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this attribute? This action cannot be undone.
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