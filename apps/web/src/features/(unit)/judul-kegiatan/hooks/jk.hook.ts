import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@workspace/ui/components/sonner";
import { JkFilter } from "../types/jk.type";
import { createJk, deleteJk, searchJk, updateJk } from "../api/jk.api";

export const useSearchJk = (filters: JkFilter) => {
  return useQuery({
    queryKey: ["search-jk", filters],
    queryFn: () => searchJk(filters),
  });
};

export const useCreateJk = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createJk,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["search-jk"] });
      toast.success("Judul kegiatan berhasil ditambahkan");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Gagal menambahkan judul kegiatan");
    },
  });
};

export const useUpdateJk = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: Parameters<typeof updateJk>[1] }) =>
      updateJk(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["search-jk"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Gagal memperbarui judul kegiatan");
    },
  });
};

export const useDeleteJk = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteJk,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["search-jk"] });
      toast.success("Judul kegiatan berhasil dihapus");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Gagal menghapus judul kegiatan");
    },
  });
};
