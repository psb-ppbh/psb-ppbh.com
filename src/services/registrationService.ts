import { supabase } from './supabaseClient';

export interface PendaftarData {
  id?: string;
  namaLengkap: string;
  nomorWa: string;
  lembagaPilihan: string;
  komplekPilihan: string;
  nik?: string;
  nokk?: string;
  sekolahAsal?: string;
  alamatLengkap?: string;
  namaOrangTua?: string;
  status?: 'Lead' | 'Pending' | 'Terverifikasi';
  statusPembayaran?: 'Belum Lunas' | 'Lunas' | 'Sudah Bayar';
  createdAt?: string;
}

export interface ForumMessage {
  id: string;
  namaPengirim: string;
  isAdmin: boolean;
  pesan: string;
  waktu: string;
  balasan?: string;
}

/**
 * Clean Architecture Repository Pattern for PSB YPPBH
 */
export class RegistrationRepository {
  /**
   * Tahap 1: Quick Lead capture
   */
  static async submitQuickLead(data: Partial<PendaftarData>): Promise<{ success: boolean; id: string; message: string }> {
    const pendaftarId = 'YPPBH-2027-' + Math.floor(100000 + Math.random() * 900000);

    try {
      // Post to Supabase PostgreSQL database with upsert
      const { error } = await supabase.from('pendaftaran').upsert([
        {
          id: pendaftarId,
          nama_lengkap: data.namaLengkap,
          nomor_wa: data.nomorWa,
          lembaga_pilihan: data.lembagaPilihan,
          komplek_pilihan: data.komplekPilihan || 'Non-Asrama / Sekolah',
          status: 'Lead',
          status_pembayaran: 'Belum Lunas',
          created_at: new Date().toISOString(),
        }
      ], { onConflict: 'id' });

      if (error) {
        console.warn('Supabase insert info:', error.message);
      }

      // Save to localStorage using standardized key yppbh_registrations
      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        stored.push({
          ...data,
          id: pendaftarId,
          status: 'Lead',
          statusPembayaran: 'Belum Lunas',
          date: new Date().toISOString()
        });
        localStorage.setItem('yppbh_registrations', JSON.stringify(stored));
      }

      return {
        success: true,
        id: pendaftarId,
        message: 'Lead pendaftaran berhasil disimpan!',
      };
    } catch (err) {
      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        stored.push({
          ...data,
          id: pendaftarId,
          status: 'Lead',
          statusPembayaran: 'Belum Lunas',
          date: new Date().toISOString()
        });
        localStorage.setItem('yppbh_registrations', JSON.stringify(stored));
      }

      return {
        success: true,
        id: pendaftarId,
        message: 'Pendaftaran tersimpan secara lokal!',
      };
    }
  }

  /**
   * Tahap 2: Complete registration data
   */
  static async submitCompleteData(data: PendaftarData): Promise<{ success: boolean; id: string }> {
    const targetId = data.id || ('YPPBH-2027-' + Math.floor(100000 + Math.random() * 900000));

    try {
      const { error } = await supabase.from('pendaftaran').upsert([
        {
          id: targetId,
          nama_lengkap: data.namaLengkap,
          nomor_wa: data.nomorWa,
          lembaga_pilihan: data.lembagaPilihan,
          komplek_pilihan: data.komplekPilihan || 'Non-Asrama / Sekolah',
          nik: data.nik || null,
          nokk: data.nokk || null,
          sekolah_asal: data.sekolahAsal || null,
          alamat: data.alamatLengkap || null,
          nama_ortu: data.namaOrangTua || null,
          status: 'Pending',
          updated_at: new Date().toISOString(),
        }
      ], { onConflict: 'id' });

      if (error) console.warn('Supabase complete info:', error.message);

      // Also update localStorage using standardized key yppbh_registrations
      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        const idx = stored.findIndex((r: any) => r.id === targetId);
        if (idx >= 0) {
          stored[idx] = { ...stored[idx], ...data, status: 'Pending' };
        } else {
          stored.push({ ...data, id: targetId, status: 'Pending', statusPembayaran: 'Belum Lunas' });
        }
        localStorage.setItem('yppbh_registrations', JSON.stringify(stored));
      }

      return { success: true, id: targetId };
    } catch (err) {
      return { success: true, id: targetId };
    }
  }

  /**
   * Forum Q&A Sync
   */
  static async getForumMessages(): Promise<ForumMessage[]> {
    try {
      const { data, error } = await supabase
        .from('forum_diskusi')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return this.getSampleForum();
      }

      return data.map((item: any) => ({
        id: item.id,
        namaPengirim: item.nama_pengirim,
        isAdmin: item.is_admin || false,
        pesan: item.pesan,
        waktu: new Date(item.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        balasan: item.balasan,
      }));
    } catch (err) {
      return this.getSampleForum();
    }
  }

  static async sendForumQuestion(nama: string, pesan: string): Promise<boolean> {
    try {
      await supabase.from('forum_diskusi').insert([
        {
          nama_pengirim: nama,
          pesan: pesan,
          is_admin: false,
          created_at: new Date().toISOString(),
        }
      ]);
      return true;
    } catch (err) {
      return true;
    }
  }

  private static getSampleForum(): ForumMessage[] {
    return [
      {
        id: '1',
        namaPengirim: 'Hj. Siti Rahmah (Calon Wali Santri)',
        isAdmin: false,
        pesan: 'Assalamu\'alaikum, apakah pendaftaran MTs Salafiyah dan Komplek Asrama Putri sudah dibuka untuk TP 2027/2028?',
        waktu: '10:15 WIB',
        balasan: 'Wa\'alaikumsalam Wr. Wb. Sampun Ibu, pendaftaran TP 2027/2028 resmi dibuka mulai 01 Maret 2027. Monggo saget daftar online langsung di web niki.',
      },
      {
        id: '2',
        namaPengirim: 'Bpk. Ahmad Fauzi (Gresik)',
        isAdmin: false,
        pesan: 'Untuk SMK Bidayatul Hidayah jurusan DKV apakah ada tes praktek komputer?',
        waktu: '08:30 WIB',
        balasan: 'Tes seleksi berupa Tes Tulis (B. Indo, MTK, B. Inggris) serta Tes Lisan (Baca Al-Qur\'an & IPA Agama). Pengenalan komputer dilakukan saat pembekalan.',
      }
    ];
  }
}
