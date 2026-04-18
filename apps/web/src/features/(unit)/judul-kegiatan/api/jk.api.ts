import axiosInstance from "@/src/lib/axios";
import { JkFilter, JkType } from "../types/jk.type";
import { Meta } from "@/src/types/search-global.type";

export const searchJk = async (
  filters: JkFilter,
): Promise<{ data: JkType[]; meta: Meta }> => {
  const { data: res } = await axiosInstance.get<{
    data: { data: JkType[]; meta: Meta };
  }>("/judul-kegiatan/search", { params: filters });
  return res.data;
};

export const createJk = async (
  body: Omit<JkType, "id" | "satuan" | "akun_detail" | "usulan_kegiatan">,
): Promise<JkType> => {
  const { data: res } = await axiosInstance.post<{ data: JkType }>(
    "/judul-kegiatan",
    body,
  );
  return res.data;
};

export const updateJk = async (
  id: number,
  body: Partial<Pick<JkType, "judul_kegiatan" | "volume" | "harga_satuan" | "satuanId" | "akun_detailId">>,
): Promise<JkType> => {
  const { data: res } = await axiosInstance.patch<{ data: JkType }>(
    `/judul-kegiatan/${id}`,
    body,
  );
  return res.data;
};

export const deleteJk = async (id: number): Promise<JkType> => {
  const { data: res } = await axiosInstance.delete<{ data: JkType }>(
    `/judul-kegiatan/${id}`,
  );
  return res.data;
};