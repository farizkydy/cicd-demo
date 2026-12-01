# Day 35 - Demo CI/CD (Jenkins & GitLab CI/CD)

Fullstack / Frontend Web Developer Batch 13 · dibimbing.id · Mentor: Fariz

Project toko online kecil (Vite + React Router) untuk belajar **membaca pipeline CI/CD**.
Aplikasinya sederhana, fokusnya ada di file pipeline: `Jenkinsfile` dan `.gitlab-ci.yml`.

## Prasyarat
- Node.js 20 atau lebih baru
- Akun GitHub (untuk repo), akun Netlify dan Vercel (untuk praktek deploy)
- Opsional untuk demo: akun GitLab.com

## Menjalankan lokal
```bash
npm install
npm run dev      # development di http://localhost:5173
npm run lint     # cek kode
npm run build    # hasil di folder dist/
npm run preview  # coba hasil build
```

## Isi repo

| File | Fungsi | Dipakai oleh |
|---|---|---|
| `public/_redirects` | Mengarahkan semua alamat ke `index.html` (SPA routing) | Netlify |
| `vercel.json` | Rewrites untuk SPA routing | Vercel |
| `netlify.toml` | Build command `npm run build`, publish `dist` | Netlify |
| `.gitlab-ci.yml` | Pipeline: lint, build, deploy | GitLab CI/CD |
| `Jenkinsfile` | Pipeline: install, lint, build, deploy | Jenkins |

Pipeline di kedua file melakukan hal yang sama: **install, lint, build, lalu deploy ke Netlify** (deploy hanya dari branch utama).

## Branch

| Branch | Isi | Kapan dipakai |
|---|---|---|
| `starter` | Aplikasi saja, belum ada file pipeline dan konfigurasi hosting | Mulai dari sini kalau ingin menulis pipeline sendiri |
| `main` | Aplikasi + `_redirects`, `vercel.json`, `netlify.toml`, `Jenkinsfile`, `.gitlab-ci.yml` | Versi lengkap (kunci jawaban) |
| `demo-lint-gagal` | `main` + 1 baris kode yang sengaja membuat lint gagal | Demo: pipeline berhenti di tahap lint, deploy tidak jalan |

## Praktek deploy (Netlify dan Vercel)
1. Push project ini ke repo GitHub kamu sendiri (branch `main`).
2. **Netlify**: Add new site, Import from Git, pilih repo. Build command `npm run build`, publish directory `dist` (sudah ada di `netlify.toml`).
3. **Vercel**: Add New, Project, import repo. Framework Preset: Vite.
4. Buka `/products/1` di kedua URL, lalu refresh. Tidak boleh 404.

## Mencoba GitLab CI/CD (demo mentor, opsional)
1. Di GitLab.com, buat project kosong, lalu push repo ini ke sana:
   ```bash
   git remote add gitlab https://gitlab.com/<username>/day35-cicd-demo.git
   git push gitlab main
   ```
2. Buka **Build > Pipelines**. Pipeline berjalan otomatis: `lint` lalu `build` lalu `deploy_netlify`.
3. Job `deploy_netlify` akan gagal sampai variabel diisi. Buka **Settings > CI/CD > Variables**, tambahkan `NETLIFY_AUTH_TOKEN` dan `NETLIFY_SITE_ID` (aktifkan **Mask variable**), lalu jalankan ulang pipeline.
   - Token: Netlify, User settings, Applications, Personal access tokens.
   - Site ID: Netlify, Site configuration, Site ID.
4. Coba `git checkout demo-lint-gagal` dan push branch itu: pipeline berhenti di `lint`, `build` dan `deploy` tidak jalan. Di branch selain `main`, deploy memang tidak dijalankan.

## Mencoba Jenkins (referensi, tidak dipraktekkan di kelas)
Butuh server Jenkins dengan plugin **Docker Pipeline** dan Docker pada node-nya.
1. Tambahkan 2 credential bertipe *Secret text*: `netlify-token` dan `netlify-site-id`.
2. Buat job **Multibranch Pipeline** yang menunjuk ke repo ini. Jenkins akan membaca `Jenkinsfile`.
3. Jalankan build. Tahap `Deploy` hanya berjalan di branch `main`.

## Aturan keamanan
- Token dan secret **tidak boleh** ditulis di file atau di-commit. Simpan di CI/CD Variables (GitLab) atau Credentials (Jenkins).
- `.env` sudah ada di `.gitignore`.
- Semua yang masuk ke frontend (variabel `VITE_...`) bisa dilihat pengunjung. Jangan taruh secret di sana.

## Catatan
- Sintaks `.gitlab-ci.yml` sudah dicek sebagai YAML dan `npm ci`, `npm run lint`, `npm run build` sudah dijalankan. Pipeline sendiri **belum pernah dijalankan** di GitLab.com atau Jenkins. Coba sekali sebelum kelas.
- Versi dan label menu Netlify, Vercel, GitLab, Jenkins bisa berubah.
