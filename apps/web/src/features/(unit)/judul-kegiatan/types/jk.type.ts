import { Satuan } from "@/src/features/(admin)/satuan/types/satuan.type";

export interface JkType {
  id: number;
  usulan_kegiatanId: number;
  akun_detailId: number;
  satuanId: number;
  judul_kegiatan: string;
  volume: number;
  harga_satuan: number;
  total_biaya: number;
  satuan: Satuan;
  akun_detail: { id: number; kode: string; name: string };
  usulan_kegiatan: { id: number; tahun_anggaran: string };
}

export interface JkFilter {
  search?: string;
  page: number;
  limit: number;
  sortBy: string;
  sortOrder: "ASC" | "DESC";
}
