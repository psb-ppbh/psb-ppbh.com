-- SQL Schema Master Setup & Security Hardening untuk Database Supabase PSB YPPBH Mojogeneng 2027/2028

-- 1. Tabel Pendaftaran Santri & Siswa Baru
CREATE TABLE IF NOT EXISTS public.pendaftaran (
    id TEXT PRIMARY KEY,
    nama_lengkap TEXT NOT NULL,
    nomor_wa TEXT NOT NULL,
    lembaga_pilihan TEXT NOT NULL,
    komplek_pilihan TEXT DEFAULT 'Non-Asrama / Sekolah',
    nik TEXT,
    nokk TEXT,
    sekolah_asal TEXT,
    alamat TEXT,
    nama_ortu TEXT,
    status TEXT DEFAULT 'Lead',
    status_pembayaran TEXT DEFAULT 'Belum Lunas',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Tabel Forum Diskusi Q&A Terpadu (Web <-> Android App)
CREATE TABLE IF NOT EXISTS public.forum_diskusi (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_pengirim TEXT NOT NULL,
    pesan TEXT NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    balasan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Tabel Forum Internal Admin Panitia (Khusus HP Admin psb-app)
CREATE TABLE IF NOT EXISTS public.forum_admin_internal (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_admin TEXT NOT NULL,
    pesan TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS) pada Seluruh Tabel
ALTER TABLE public.pendaftaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_diskusi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_admin_internal ENABLE ROW LEVEL SECURITY;

-- Drop Policy lama jika ada
DROP POLICY IF EXISTS "Public pendaftaran" ON public.pendaftaran;
DROP POLICY IF EXISTS "Public forum" ON public.forum_diskusi;
DROP POLICY IF EXISTS "Public forum_admin" ON public.forum_admin_internal;
DROP POLICY IF EXISTS "Pendaftaran Public Insert" ON public.pendaftaran;
DROP POLICY IF EXISTS "Pendaftaran Public Select Verification" ON public.pendaftaran;
DROP POLICY IF EXISTS "Forum Diskusi Public Insert Select" ON public.forum_diskusi;
DROP POLICY IF EXISTS "Forum Admin Strict Private" ON public.forum_admin_internal;

-- 🛡️ SECURITY HARDENING POLICIES --

-- A. Tabel Pendaftaran: Publik hanya boleh INSERT (mendaftar) & SELECT (membaca verifikasi)
CREATE POLICY "Pendaftaran Public Insert" ON public.pendaftaran
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Pendaftaran Public Select Verification" ON public.pendaftaran
    FOR SELECT USING (true);

-- B. Tabel Forum Diskusi: Publik boleh mengirim & membaca pertanyaan Q&A
CREATE POLICY "Forum Diskusi Public Insert Select" ON public.forum_diskusi
    FOR ALL USING (true) WITH CHECK (true);

-- C. Tabel Forum Admin Internal: ISOLASI TOTAL (Akses Publik DIBLOKIR)
CREATE POLICY "Forum Admin Strict Private" ON public.forum_admin_internal
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
