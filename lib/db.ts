// Lapisan akses database — pengganti lib/dummy-data.ts
// Semua fungsi bersifat async dan hanya boleh dipanggil dari server
// (Server Components, Server Actions, Route Handlers).

import { supabase } from "./supabase";
import { supabaseAdmin } from "./supabase-admin";
import { Ruang, Peminjaman, JenisRuang, StatusPeminjaman } from "./types";
import { cacheTag } from "next/cache";

// ─────────────────────────────────────────────
// RUANG
// ─────────────────────────────────────────────

/** Ambil semua ruang (admin — service_role) */
export async function getAllRuang(): Promise<Ruang[]> {
  const { data, error } = await supabaseAdmin
    .from("ruang")
    .select("*")
    .order("id");
  if (error) throw new Error(`getAllRuang: ${error.message}`);
  return data as Ruang[];
}

/** Ambil semua ruang aktif (publik — anon key, hanya SELECT) */
export async function getRuangAktif(): Promise<Ruang[]> {
  "use cache";
  cacheTag("ruang");
  const { data, error } = await supabase
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("nama");
  if (error) throw new Error(`getRuangAktif: ${error.message}`);
  return data as Ruang[];
}

/** Ambil satu ruang berdasarkan id (publik) */
export async function getRuangById(id: number): Promise<Ruang | null> {
  "use cache";
  cacheTag("ruang", `ruang-${id}`);
  const { data, error } = await supabase
    .from("ruang")
    .select("*")
    .eq("id", id)
    .single();
  if (error) {
    if (error.code === "PGRST116") return null; // not found
    throw new Error(`getRuangById: ${error.message}`);
  }
  return data as Ruang;
}

/** Tambah ruang baru (admin — service_role) */
export async function insertRuang(
  data: Omit<Ruang, "id" | "aktif">
): Promise<Ruang> {
  const { data: inserted, error } = await supabaseAdmin
    .from("ruang")
    .insert({ ...data, aktif: true })
    .select()
    .single();
  if (error) {
    // Kode 23505 = unique_violation (nama duplikat)
    if (error.code === "23505") throw new Error("DUPLICATE_NAME");
    throw new Error(`insertRuang: ${error.message}`);
  }
  return inserted as Ruang;
}

/** Toggle status aktif/nonaktif ruang (admin — service_role)
 *  Menggunakan Postgres function untuk satu round-trip saja.
 */
export async function toggleAktifRuang(id: number): Promise<boolean> {
  const { error } = await supabaseAdmin.rpc("toggle_ruang_aktif", { ruang_id: id });
  if (error) {
    // PGRST116 = row not found (function mengembalikan 0 rows)
    if (error.code === "PGRST116") return false;
    throw new Error(`toggleAktifRuang: ${error.message}`);
  }
  return true;
}

/** Hapus ruang (admin — service_role)
 *  Mengembalikan "ok" | "has_bookings" | "not_found"
 *  Guard cek peminjaman dihapus — FK ON DELETE RESTRICT di DB sudah cukup.
 */
export async function deleteRuang(
  id: number
): Promise<"ok" | "has_bookings" | "not_found"> {
  const { error } = await supabaseAdmin.from("ruang").delete().eq("id", id);
  if (error) {
    // FK RESTRICT: ruang punya riwayat peminjaman (kode 23503)
    if (error.code === "23503") return "has_bookings";
    if (error.code === "PGRST116") return "not_found";
    throw new Error(`deleteRuang: ${error.message}`);
  }
  return "ok";
}

// ─────────────────────────────────────────────
// PEMINJAMAN
// ─────────────────────────────────────────────

/** Ambil semua peminjaman, diurutkan terbaru dulu (admin) */
export async function getAllPeminjaman(): Promise<Peminjaman[]> {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*")
    .order("dibuat", { ascending: false });
  if (error) throw new Error(`getAllPeminjaman: ${error.message}`);
  return data as Peminjaman[];
}

/** Ambil peminjaman berdasarkan status (admin) */
export async function getPeminjamanByStatus(
  status: "semua" | StatusPeminjaman
): Promise<Peminjaman[]> {
  let query = supabaseAdmin
    .from("peminjaman")
    .select("*")
    .order("dibuat", { ascending: false });
  if (status !== "semua") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw new Error(`getPeminjamanByStatus: ${error.message}`);
  return data as Peminjaman[];
}

/** Ambil satu peminjaman berdasarkan id (server) */
export async function getPeminjamanById(
  id: number
): Promise<Peminjaman | null> {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*")
    .eq("id", id)
    .single();
  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(`getPeminjamanById: ${error.message}`);
  }
  return data as Peminjaman;
}

/** Ambil satu peminjaman beserta nama ruang (untuk struk /cek) */
export async function getPeminjamanByIdDenganRuang(
  id: number
): Promise<(Peminjaman & { nama_ruang: string }) | null> {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*, ruang(nama)")
    .eq("id", id)
    .single();
  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(`getPeminjamanByIdDenganRuang: ${error.message}`);
  }
  const p = data as unknown as Peminjaman & { ruang: { nama: string } | { nama: string }[] };
  const namaRuang = Array.isArray(p.ruang)
    ? (p.ruang[0]?.nama ?? `Ruang #${p.ruang_id}`)
    : (p.ruang?.nama ?? `Ruang #${p.ruang_id}`);
  return { ...p, nama_ruang: namaRuang };
}

/** Ambil jadwal disetujui semua ruang (publik — tanpa nama peminjam) */
export async function getPeminjamanDisetujui(): Promise<Peminjaman[]> {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("id, ruang_id, tanggal, mulai, selesai")
    .eq("status", "disetujui")
    .order("tanggal")
    .order("mulai");
  if (error) throw new Error(`getPeminjamanDisetujui: ${error.message}`);
  return data as Peminjaman[];
}

/** Ambil jadwal disetujui untuk satu ruang (publik — tanpa nama peminjam) */
export async function getPeminjamanDisetujuiByRuang(
  ruangId: number
): Promise<Peminjaman[]> {
  "use cache";
  cacheTag("jadwal", `jadwal-ruang-${ruangId}`);
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("id, ruang_id, tanggal, mulai, selesai")
    .eq("ruang_id", ruangId)
    .eq("status", "disetujui")
    .order("tanggal")
    .order("mulai");
  if (error) throw new Error(`getPeminjamanDisetujuiByRuang: ${error.message}`);
  return data as Peminjaman[];
}

/** Cek bentrok jadwal dengan peminjaman yang sudah disetujui.
 *  excludeId: kecualikan ID tertentu (dipakai saat re-check sebelum approve).
 *  Kondisi bertumpuk: mulai_baru < selesai_lama AND selesai_baru > mulai_lama
 */
export async function cekBentrok(
  ruangId: number,
  tanggal: string,
  mulai: string,
  selesai: string,
  excludeId?: number
): Promise<boolean> {
  let query = supabaseAdmin
    .from("peminjaman")
    .select("id", { count: "exact", head: true })
    .eq("ruang_id", ruangId)
    .eq("tanggal", tanggal)
    .eq("status", "disetujui")
    .lt("mulai", selesai)   // mulai_lama < selesai_baru
    .gt("selesai", mulai);  // selesai_lama > mulai_baru

  if (excludeId !== undefined) {
    query = query.neq("id", excludeId);
  }

  const { count, error } = await query;
  if (error) throw new Error(`cekBentrok: ${error.message}`);
  return (count ?? 0) > 0;
}

/** Insert pengajuan baru (server) */
export async function insertPeminjaman(
  data: Omit<Peminjaman, "id" | "status" | "alasan_tolak" | "dibuat">
): Promise<Peminjaman> {
  const { data: inserted, error } = await supabaseAdmin
    .from("peminjaman")
    .insert({ ...data, status: "menunggu", alasan_tolak: null })
    .select()
    .single();
  if (error) throw new Error(`insertPeminjaman: ${error.message}`);
  return inserted as Peminjaman;
}

/** Update status peminjaman: disetujui atau ditolak (admin) */
export async function updateStatusPeminjaman(
  id: number,
  status: "disetujui" | "ditolak",
  alasanTolak?: string
): Promise<boolean> {
  const payload: Record<string, unknown> = { status };
  if (status === "ditolak") payload.alasan_tolak = alasanTolak ?? null;

  const { error } = await supabaseAdmin
    .from("peminjaman")
    .update(payload)
    .eq("id", id);
  if (error) throw new Error(`updateStatusPeminjaman: ${error.message}`);
  return true;
}

// ─────────────────────────────────────────────
// JOINED QUERIES
// ─────────────────────────────────────────────

export type PeminjamanDenganRuang = Peminjaman & { nama_ruang: string };

/** Statistik ringkasan untuk dashboard admin
 *  Menggunakan count-only queries (HEAD request ke Supabase) agar tidak
 *  menarik semua baris hanya untuk dihitung di JS.
 */
export async function getStatistikAdmin(): Promise<{
  totalRuang: number;
  ruangAktif: number;
  totalPeminjaman: number;
  menunggu: number;
  disetujui: number;
  ditolak: number;
}> {
  const [totalRuangRes, ruangAktifRes, menungguRes, disetujuiRes, ditolakRes] =
    await Promise.all([
      supabaseAdmin.from("ruang").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("ruang").select("*", { count: "exact", head: true }).eq("aktif", true),
      supabaseAdmin.from("peminjaman").select("*", { count: "exact", head: true }).eq("status", "menunggu"),
      supabaseAdmin.from("peminjaman").select("*", { count: "exact", head: true }).eq("status", "disetujui"),
      supabaseAdmin.from("peminjaman").select("*", { count: "exact", head: true }).eq("status", "ditolak"),
    ]);

  if (totalRuangRes.error)   throw new Error(`getStatistik totalRuang: ${totalRuangRes.error.message}`);
  if (ruangAktifRes.error)   throw new Error(`getStatistik ruangAktif: ${ruangAktifRes.error.message}`);
  if (menungguRes.error)     throw new Error(`getStatistik menunggu: ${menungguRes.error.message}`);
  if (disetujuiRes.error)    throw new Error(`getStatistik disetujui: ${disetujuiRes.error.message}`);
  if (ditolakRes.error)      throw new Error(`getStatistik ditolak: ${ditolakRes.error.message}`);

  const totalRuang      = totalRuangRes.count  ?? 0;
  const ruangAktif      = ruangAktifRes.count  ?? 0;
  const menunggu        = menungguRes.count     ?? 0;
  const disetujui       = disetujuiRes.count    ?? 0;
  const ditolak         = ditolakRes.count      ?? 0;
  const totalPeminjaman = menunggu + disetujui + ditolak;

  return { totalRuang, ruangAktif, totalPeminjaman, menunggu, disetujui, ditolak };
}

export async function getAllPeminjamanDenganRuang(
  status?: "semua" | StatusPeminjaman
): Promise<PeminjamanDenganRuang[]> {
  let query = supabaseAdmin
    .from("peminjaman")
    .select("*, ruang(nama)")
    .order("dibuat", { ascending: false });
  if (status && status !== "semua") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw new Error(`getAllPeminjamanDenganRuang: ${error.message}`);
  return (data as unknown as Array<Peminjaman & { ruang: { nama: string } | { nama: string }[] }>).map((p) => ({
    ...p,
    nama_ruang: Array.isArray(p.ruang)
      ? (p.ruang[0]?.nama ?? `Ruang #${p.ruang_id}`)
      : (p.ruang?.nama ?? `Ruang #${p.ruang_id}`),
  }));
}

/** Ambil jadwal disetujui semua ruang beserta nama ruang (halaman publik /peminjaman) */
export async function getPeminjamanDisetujuiDenganRuang(): Promise<
  Array<Pick<Peminjaman, "id" | "ruang_id" | "tanggal" | "mulai" | "selesai"> & { nama_ruang: string }>
> {
  "use cache";
  cacheTag("jadwal");
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("id, ruang_id, tanggal, mulai, selesai, ruang(nama)")
    .eq("status", "disetujui")
    .order("tanggal")
    .order("mulai");
  if (error) throw new Error(`getPeminjamanDisetujuiDenganRuang: ${error.message}`);
  return (
    data as unknown as Array<
      Pick<Peminjaman, "id" | "ruang_id" | "tanggal" | "mulai" | "selesai"> & {
        ruang: { nama: string } | { nama: string }[];
      }
    >
  ).map((p) => {
    const namaRuang = Array.isArray(p.ruang)
      ? (p.ruang[0]?.nama ?? `Ruang #${p.ruang_id}`)
      : (p.ruang?.nama ?? `Ruang #${p.ruang_id}`);
    return { ...p, nama_ruang: namaRuang };
  });
}
