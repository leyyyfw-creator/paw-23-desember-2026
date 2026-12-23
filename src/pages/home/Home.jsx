import { useState } from 'react'
import { useLoaderData, useRevalidator, useRouteLoaderData } from 'react-router'
import { AlertCircle, CheckCircle2, GraduationCap, RefreshCw, Search, Trash2 } from 'lucide-react'

import http from '../../utils/http'

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const initialData = useLoaderData()
  const revalidator = useRevalidator()
  const [search, setSearch] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [notice, setNotice] = useState(null)

  const faculties = initialData?.items ?? []
  const filteredFaculties = faculties.filter((faculty) =>
    faculty.name.toLowerCase().includes(search.toLowerCase()),
  )

  const handleDelete = async (faculty) => {
    if (!window.confirm(`Yakin ingin menghapus fakultas "${faculty.name}"?`)) return

    setDeletingId(faculty._id)
    setNotice(null)

    try {
      const response = await http.delete(`/fakultas/${faculty._id}`)
      setNotice({ type: 'success', message: response.data?.message || 'Fakultas berhasil dihapus.' })
      await revalidator.revalidate()
    } catch (error) {
      setNotice({
        type: 'error',
        message: error.response?.data?.message || 'Data gagal dihapus. Periksa koneksi API atau hak akses akun.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen w-full bg-base-200">
      <header className="border-b border-base-300 bg-base-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary p-2 text-primary-content"><GraduationCap size={24} /></div>
            <div>
              <h1 className="text-lg font-bold">PAW Fakultas</h1>
              <p className="text-xs text-base-content/60">Manajemen data fakultas</p>
            </div>
          </div>
          <p className="text-sm text-base-content/70">Halo, <strong className="text-base-content">{currentUser?.name || 'Mahasiswa'}</strong></p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Data Master</p>
            <h2 className="mt-1 text-3xl font-bold">Daftar Fakultas</h2>
            <p className="mt-2 text-base-content/60">Lihat dan hapus data fakultas melalui REST API.</p>
          </div>
          <div className="stats border border-base-300 bg-base-100 shadow-sm">
            <div className="stat py-3"><div className="stat-title">Total Fakultas</div><div className="stat-value text-primary">{faculties.length}</div></div>
          </div>
        </section>

        {notice && (
          <div role="alert" className={`alert ${notice.type === 'success' ? 'alert-success' : 'alert-error'}`}>
            {notice.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <span>{notice.message}</span>
            <button className="btn btn-ghost btn-xs" onClick={() => setNotice(null)}>Tutup</button>
          </div>
        )}

        <section className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body gap-4 p-4 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div><h3 className="text-lg font-bold">Data Fakultas</h3><p className="text-sm text-base-content/60">Pilih tombol hapus untuk menghapus data.</p></div>
              <label className="input input-bordered flex w-full items-center gap-2 sm:max-w-xs">
                <Search size={17} className="text-base-content/50" />
                <input type="search" className="grow" placeholder="Cari fakultas..." value={search} onChange={(event) => setSearch(event.target.value)} />
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="table">
                <thead><tr><th className="w-16">No.</th><th>Nama Fakultas</th><th className="text-right">Aksi</th></tr></thead>
                <tbody>
                  {filteredFaculties.map((faculty, index) => (
                    <tr key={faculty._id}>
                      <td>{index + 1}</td>
                      <td className="font-medium">{faculty.name}</td>
                      <td className="text-right">
                        <button type="button" className="btn btn-error btn-sm" onClick={() => handleDelete(faculty)} disabled={deletingId === faculty._id} aria-label={`Hapus fakultas ${faculty.name}`}>
                          {deletingId === faculty._id ? <span className="loading loading-spinner loading-xs" /> : <Trash2 size={15} />}
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredFaculties.length === 0 && <tr><td colSpan={3} className="py-10 text-center text-base-content/60">{search ? 'Fakultas tidak ditemukan.' : 'Belum ada data fakultas.'}</td></tr>}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-base-300 pt-4 text-sm text-base-content/60">
              <span>Menampilkan {filteredFaculties.length} dari {faculties.length} data</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => revalidator.revalidate()} disabled={revalidator.state === 'loading'}>
                <RefreshCw size={15} className={revalidator.state === 'loading' ? 'animate-spin' : ''} /> Muat ulang
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
