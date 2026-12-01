import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <>
        <h1>Produk tidak ditemukan</h1>
        <Link to="/products">Kembali ke daftar produk</Link>
      </>
    )
  }

  return (
    <>
      <h1>{product.name}</h1>
      <p>Kategori: {product.category}</p>
      <p>Harga: Rp {product.price.toLocaleString('id-ID')}</p>
      <Link to="/products">Kembali ke daftar produk</Link>
    </>
  )
}
