// ── Mock Data untuk Development ──

export const JURUSAN = [
  { id: 1, nama: 'Rekayasa Perangkat Lunak', kode: 'RPL' },
  { id: 2, nama: 'Teknik Komputer & Jaringan', kode: 'TKJ' },
  { id: 3, nama: 'Akuntansi', kode: 'AKT' },
  { id: 4, nama: 'Administrasi Perkantoran', kode: 'AP' },
]

export const KELAS = [
  { id: 1, nama: 'X RPL 1', tingkat: 'X', jurusan: 'RPL' },
  { id: 2, nama: 'X RPL 2', tingkat: 'X', jurusan: 'RPL' },
  { id: 3, nama: 'XI RPL 1', tingkat: 'XI', jurusan: 'RPL' },
  { id: 4, nama: 'XI RPL 2', tingkat: 'XI', jurusan: 'RPL' },
  { id: 5, nama: 'XII RPL 1', tingkat: 'XII', jurusan: 'RPL' },
  { id: 6, nama: 'X TKJ 1', tingkat: 'X', jurusan: 'TKJ' },
  { id: 7, nama: 'XI TKJ 1', tingkat: 'XI', jurusan: 'TKJ' },
  { id: 8, nama: 'XII TKJ 1', tingkat: 'XII', jurusan: 'TKJ' },
  { id: 9, nama: 'X AKT 1', tingkat: 'X', jurusan: 'AKT' },
  { id: 10, nama: 'XI AKT 1', tingkat: 'XI', jurusan: 'AKT' },
  { id: 11, nama: 'X AP 1', tingkat: 'X', jurusan: 'AP' },
  { id: 12, nama: 'XI AP 1', tingkat: 'XI', jurusan: 'AP' },
]

const namaSiswa = [
  'Andi Pratama','Budi Santoso','Citra Dewi','Dian Rahayu','Eko Wahyudi',
  'Fajar Nugroho','Gita Permata','Hendra Kusuma','Indah Sari','Joko Prabowo',
  'Kartika Wulandari','Lina Marlina','Maulana Akbar','Nadia Putri','Oki Setiawan',
  'Putri Rahmawati','Qori Annisa','Rizky Firmansyah','Sari Dewi','Taufik Hidayat',
]

export const SISWA = namaSiswa.map((nama, i) => ({
  id: i + 1,
  nama,
  nis: `2210${String(1001 + i).padStart(4, '0')}`,
  kelas: KELAS[i % 12].nama,
  jurusan: JURUSAN[i % 4].kode,
  jenisKelamin: i % 3 === 0 ? 'Perempuan' : 'Laki-laki',
  tahunMasuk: 2022 + (i % 3),
}))

const namaGuru = [
  'Ahmad Fauzi, S.Kom','Budi Raharjo, S.T','Citra Lestari, S.Pd',
  'Dewi Anggraini, S.E','Eko Santoso, M.Kom','Fitri Handayani, S.Pd',
  'Guntur Wicaksono, S.T','Hani Pratiwi, S.Pd','Irfan Maulana, S.Kom',
  'Junaedi Prasetyo, M.Pd',
]

export const GURU = namaGuru.map((nama, i) => ({
  id: i + 1,
  nama,
  nip: `19${70 + i}${String(i + 1).padStart(6, '0')}`,
  mapel: ['Pemrograman Web','Basis Data','Jaringan Komputer','Matematika','Bahasa Indonesia'][i % 5],
  email: `guru${i + 1}@smkangkasa.sch.id`,
  noHp: `08${String(1234567890 + i * 111).slice(0, 10)}`,
}))

export const MATA_PELAJARAN = [
  'Pemrograman Web','Basis Data','Jaringan Komputer','Matematika',
  'Bahasa Indonesia','Bahasa Inggris','Fisika','PKK','Pemrograman Berorientasi Objek',
]

export const JADWAL_GURU = [
  { id: 1, hari: 'Senin',   jam: '07.30 – 09.00', mapel: 'Pemrograman Web', kelas: 'XI RPL 1', sudahAbsen: true },
  { id: 2, hari: 'Senin',   jam: '09.15 – 10.45', mapel: 'Basis Data',      kelas: 'XI RPL 2', sudahAbsen: false },
  { id: 3, hari: 'Selasa',  jam: '07.30 – 09.00', mapel: 'Pemrograman Web', kelas: 'X RPL 1',  sudahAbsen: false },
  { id: 4, hari: 'Rabu',    jam: '10.00 – 11.30', mapel: 'Basis Data',      kelas: 'XII RPL 1',sudahAbsen: true },
  { id: 5, hari: 'Kamis',   jam: '07.30 – 09.00', mapel: 'Pemrograman Web', kelas: 'XI RPL 2', sudahAbsen: false },
  { id: 6, hari: 'Jumat',   jam: '07.30 – 09.00', mapel: 'Basis Data',      kelas: 'X RPL 2',  sudahAbsen: false },
]

export const REKAP_ABSENSI = Array.from({ length: 30 }, (_, i) => {
  const hadir = Math.floor(Math.random() * 10) + 20
  const izin  = Math.floor(Math.random() * 3)
  const sakit = Math.floor(Math.random() * 3)
  const alpha = Math.floor(Math.random() * 2)
  const total = hadir + izin + sakit + alpha
  return {
    id: i + 1,
    tanggal: new Date(2025, 0, i + 1).toLocaleDateString('id-ID'),
    kelas: KELAS[i % 12].nama,
    mapel: MATA_PELAJARAN[i % 9],
    guru: namaGuru[i % 10],
    hadir, izin, sakit, alpha,
    persen: Math.round((hadir / total) * 100),
  }
})
