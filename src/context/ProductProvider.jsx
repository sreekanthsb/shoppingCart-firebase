import React, { createContext, useState, useMemo } from 'react'
import ProductList from '../services/ProductList.json'

export const ProductContext = createContext()
function ProductProvider({ children }) {
  const [ProList, setProList] = useState(ProductList)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return ProList
    const q = searchQuery.toLowerCase()
    return ProList.filter((p) => {
      const title = p.title ? p.title.toLowerCase() : ""
      const desc = p.description ? p.description.toLowerCase() : ""
      const categories = p.categories ? p.categories.join(" ").toLowerCase() : ""
      return (
        title.includes(q) ||
        desc.includes(q) ||
        categories.includes(q)
      )
    })
  }, [ProList, searchQuery])

  return (
    <ProductContext.Provider value={{ ProList, setProList, searchQuery, setSearchQuery, filteredProducts }}>
      {children}
    </ProductContext.Provider>
  )
}

export default ProductProvider