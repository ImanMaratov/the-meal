import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiClient } from '../../axios/apiClient'
import ProductList from '../ProductList/ProductList'


function Flag() {
  const { name } = useParams()
  const [flag, setFlag] = useState([])
  async function getFlagProduct() {
    try {
      const res = await apiClient.get(`filter.php?a=${name}`)
      console.log(res)
      setFlag(res.data.meals)
    } catch (error) {
      console.log('707 Found')
    }
  }
useEffect(() => {
    getFlagProduct()
  })
  useEffect(() => {
    getFlagProduct()
  }, [])
  
  return (
    <div className='flag-container'>
      <h1>Meals from the {name} area </h1>
      <ProductList data={flag} />
    </div>
  )
}

export default Flag