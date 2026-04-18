"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Plus, Trash2 } from "lucide-react";

export default function JudulKegiatanContent() {
  return (
    <div className="w-full space-y-4">
      <div>
        <div className="flex justify-between items-center">
          <span>
            <label htmlFor="search">Judul Kegiatan</label>
            <input type="text" className="mx-2" placeholder="Pilih Judul Kegiatan"/>
          </span>
          <button className="ml-2">
            Simpan
          </button>
        </div>
        <div>
          <span>
            <label htmlFor="search">Total Biaya</label>
            <input type="text" className="mx-2" placeholder="Total Biaya"/>
          </span>
        </div>
      </div>
      {/* Toolbar */}
      <div className="flex items-center gap-2">
        <Input placeholder="Cari judul kegiatan..." className="w-full sm:w-72" />
      </div>

      {/* Tabel */}
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-10 text-center">No</TableHead>
              <TableHead className="min-w-[280px]">Judul Kegiatan</TableHead>
              <TableHead className="w-32">Akun</TableHead>
              <TableHead className="w-24 text-right">Volume</TableHead>
              <TableHead className="w-28">Satuan</TableHead>
              <TableHead className="w-36 text-right">Harga Satuan</TableHead>
              <TableHead className="w-36 text-right">Total Biaya</TableHead>
              <TableHead className="w-16 text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                Tidak ada data Judul Kegiatan.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      {/* Footer: pagination */}
      <div className="flex items-center justify-between space-x-2">
        <div className="flex-1 text-sm text-muted-foreground">
          Page 1 of 1 (0 items)
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" disabled>Next</Button>
        </div>
      </div>
    </div>
  );
}