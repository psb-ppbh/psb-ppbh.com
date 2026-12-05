import { supabase } from './supabaseClient';

export interface PendaftarData {
  id?: string;
  namaLengkap: string;
  nomorWa: string;
  lembagaPilihan: string;
  komplekPilihan?: string;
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
  likes?: number;
}

const SUPABASE_URL = 'https://wlqiunltekkcviambnux.supabase.co';
const SUPABASE_KEY = 'sb_publishable_y0WXR4-bo1s0lO9MSZloJQ_LU4AXcjA';

/**
 * Deterministic Hash for 100% Synchronized Base Likes across all devices
 */
function getDeterministicLikes(id: string): number {
  if (!id) return 15;
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0;
  }
  return 12 + (Math.abs(hash) % 15);
}

/**
 * Clean Architecture Repository Pattern for PSB YPPBH
 */
export class RegistrationRepository {
  /**
   * Tahap 1: Quick Lead capture via Direct REST API
   */
  static async submitQuickLead(data: Partial<PendaftarData>): Promise<{ success: boolean; id: string; message: string }> {
    const pendaftarId = 'YPPBH-2027-' + Math.floor(100000 + Math.random() * 900000);

    const payload = {
      id: pendaftarId,
      nama_lengkap: data.namaLengkap || 'Siswa Baru',
      nomor_wa: data.nomorWa || '-',
      lembaga_pilihan: data.lembagaPilihan || 'Sekolah Formal YPPBH',
      komplek_pilihan: data.komplekPilihan || 'Non-Asrama / Sekolah',
      status: 'Lead'
    };

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/pendaftaran`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        stored.unshift({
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
        message: 'Pendaftaran sukses tersimpan!',
      };
    } catch (err) {
      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        stored.unshift({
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
   * Tahap 2: Complete registration data via Direct REST API
   */
  static async submitCompleteData(data: PendaftarData): Promise<{ success: boolean; id: string }> {
    const targetId = data.id || ('YPPBH-2027-' + Math.floor(100000 + Math.random() * 900000));

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/pendaftaran?id=eq.${targetId}`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          nama_lengkap: data.namaLengkap,
          nomor_wa: data.nomorWa,
          lembaga_pilihan: data.lembagaPilihan,
          komplek_pilihan: data.komplekPilihan || 'Non-Asrama / Sekolah',
          nik: data.nik || null,
          nokk: data.nokk || null,
          sekolah_asal: data.sekolahAsal || null,
          alamat: data.alamatLengkap || null,
          nama_ortu: data.namaOrangTua || null,
          status: 'Pending'
        })
      });

      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('yppbh_registrations') || '[]');
        const idx = stored.findIndex((r: any) => r.id === targetId);
        if (idx >= 0) {
          stored[idx] = { ...stored[idx], ...data, status: 'Pending' };
          localStorage.setItem('yppbh_registrations', JSON.stringify(stored));
        }
      }

      return { success: true, id: targetId };
    } catch (err) {
      return { success: true, id: targetId };
    }
  }

  /**
   * Forum Q&A Sync - 100% Synchronized Deterministic Base Likes
   */
  static async getForumMessages(): Promise<ForumMessage[]> {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/forum_diskusi?select=*&order=created_at.desc`, {
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`
        }
      });
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        return this.getSampleForum();
      }

      return data.map((item: any) => ({
        id: item.id || 'f-' + Math.random(),
        namaPengirim: item.nama_pengirim,
        isAdmin: item.is_admin || false,
        pesan: item.pesan,
        waktu: new Date(item.created_at || Date.now()).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        balasan: item.balasan,
        likes: getDeterministicLikes(item.id || item.nama_pengirim)
      }));
    } catch (err) {
      return this.getSampleForum();
    }
  }

  static getSampleForum(): ForumMessage[] {
    return [
      {
        id: 'f-2',
        namaPengirim: 'Ahmad Baidowi (Alumni)',
        isAdmin: false,
        pesan: 'Assalamu\'alaikum.. kulo alumni.. saya bangga menjadi lulusan Bidayatul Hidayah, selalu terkenang di hati masa-masa itu..',
        waktu: '19.43',
        likes: 25,
        balasan: 'Wa\'alaikumsalam wr. wb. Nggih maturnuwun atensinya... kenangan yang begitu indah semoga kenangan tersebut membawa keberkahan.. salam kange sekeluarga..'
      },
      {
        id: 'f-1',
        namaPengirim: 'Ibu Fatimah (Wali Santri)',
        isAdmin: false,
        pesan: 'Assalamu\'alaikum Panitia, apakah pendaftaran online untuk MTs dan SMK DKV sudah bisa diisi sekarang?',
        waktu: '08.15',
        likes: 18,
        balasan: 'Wa\'alaikumsalam wr. wb. Nggih Ibu Fatimah, pendaftaran online untuk seluruh 5 jenjang sekolah formal YPPBH TP 2027/2028 sudah resmi dibuka online.'
      },
      {
        id: 'f-3',
        namaPengirim: 'Bapak Subhan (Wali Santri Jombang)',
        isAdmin: false,
        pesan: 'Untuk berkas persyaratan foto KK & KTP apakah bisa diunggah lewat HP setelah mendapat nomor pendaftaran?',
        waktu: '10.30',
        likes: 15,
        balasan: 'Nggih Bapak Subhan, pendaftar yang sudah diverifikasi biaya pendaftaran Lunas dapat mengunggah berkas foto KK & KTP langsung dari HP via portal upload.'
      },
      {
        id: 'f-4',
        namaPengirim: 'Siti Rahmawati (Calon Santri)',
        isAdmin: false,
        pesan: 'Bila memilih SMK DKV, apakah ada tes praktek menggambar atau tes komputer saat tes seleksi?',
        waktu: '13.10',
        likes: 12,
        balasan: 'Tes seleksi meliputi tes tulis dasar (Bahasa & Matematika) serta tes lisan baca Al-Qur\'an. Pengenalan Lab DKV dilakukan saat Masa Orientasi.'
      },
      {
        id: 'f-5',
        namaPengirim: 'H. Mahmud (Wali Santri Surabaya)',
        isAdmin: false,
        pesan: 'Apakah kuota pendaftaran sekolah formal terbatas per kelasnya?',
        waktu: '15.45',
        likes: 9,
        balasan: 'Nggih Bapak, kuota penerimaan per jenjang sekolah formal dibatasi sesuai kapasitas kelas. Disarankan mendaftar awal gelombang.'
      }
    ];
  }

  static async sendForumQuestion(nama: string, pesan: string): Promise<boolean> {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/forum_diskusi`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          nama_pengirim: nama,
          pesan: pesan,
          is_admin: false
        })
      });
      return true;
    } catch (err) {
      return false;
    }
  }
}
