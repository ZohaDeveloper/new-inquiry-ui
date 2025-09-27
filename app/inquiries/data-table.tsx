// data-table.tsx

'use client';

import * as React from 'react';
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';


import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar'; 
import { ChevronsUpDown, Settings2, CalendarIcon } from 'lucide-react'; 
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
    
      <div className="flex w-full justify-between mb-4">
        <div className="flex gap-2">
          <Input
            placeholder="Filter by name or venue"
            value={(table.getColumn('contactPerson')?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn('contactPerson')?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
          />


          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-[120px] justify-between capitalize"
              >
                All
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[120px] p-0">
             
              <p className="p-2 text-sm">Filter options...</p>
            </PopoverContent>
          </Popover>

          {/* Dummy Date Picker Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="justify-between font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                Select date
                <ChevronsUpDown className="ml-2 h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                // Implement date state/logic
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex gap-2">
        
          <Button variant="outline">
            Views <Settings2 className="ml-2 h-4 w-4" />
          </Button>

          {/* Add Inquiry Button */}
          <Link href="/inquiries/create">
            <Button className="bg-orange-500/95 text-white hover:bg-orange-400
">
              + Add Inquiry
            </Button>
          </Link>
        </div>
      </div>
      {/* End of Filters and Actions Bar */}

      <div className="overflow-hidden rounded-md border mt-2">
        <div className="relative w-full overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className="px-4">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="p-2 align-middle whitespace-nowrap px-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      {/* Pagination */}
<div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
  {/* Showing info */}
  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
    <Select
      value={String(table.getState().pagination.pageSize)}
      onValueChange={(value) => table.setPageSize(Number(value))}
    >
      <SelectTrigger className="w-[80px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {[10, 20, 50, 100].map((pageSize) => (
          <SelectItem key={pageSize} value={String(pageSize)}>
            {pageSize}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    <span>
      Showing {table.getRowModel().rows.length} out of{" "}
      {table.getPrePaginationRowModel().rows.length}
    </span>
  </div>

  {/* Pagination buttons */}
  <div className="flex items-center space-x-2">
    <Button
      variant="outline"
      size="sm"
      className="cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:text-black"
      onClick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
    >
      Previous
    </Button>

    {Array.from({ length: table.getPageCount() }, (_, i) => (
      <Button
        key={i}
        size="sm"
        variant="outline"
        className={`cursor-pointer transition-all duration-200 
          ${i === table.getState().pagination.pageIndex
            ? "bg-gray-200 text-black font-medium"
            : "hover:bg-gray-100 hover:text-black"}`}
        onClick={() => table.setPageIndex(i)}
      >
        {i + 1}
      </Button>
    ))}

    <Button
      variant="outline"
      size="sm"
      className="cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:text-black"
      onClick={() => table.nextPage()}
      disabled={!table.getCanNextPage()}
    >
      Next
    </Button>
  </div>
</div>

    </div>
  );
}