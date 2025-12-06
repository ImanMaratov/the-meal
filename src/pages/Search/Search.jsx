import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiClient } from '../../axios/apiClient'
import Card from '../../components/Card/Card'
import './Search.css'
function Search() {
  const { text } = useParams()
  const [meals, setMeals] = useState(null)

  async function getSearchMeal() {
    const res = await apiClient.get(`/search.php?s=${text}`)
    setMeals(res.data.meals) 
  }

  useEffect(() => {
    getSearchMeal()
  }, [text])

  return (
    <div className="container">
      
      {meals === null && <h2>Loading...</h2>}

      {meals && meals.length > 0 && (
        meals.map(item => (
          <Card key={item.idMeal} lunch={item} />
        ))
      )}

      {meals && meals.length === 0 && (
        <h2>Товары не найдены</h2>
      )}

    </div>
  )
}

export default Search
