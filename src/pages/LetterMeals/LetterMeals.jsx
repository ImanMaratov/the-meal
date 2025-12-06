import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiClient } from '../../axios/apiClient'
import Card from '../../components/Card/Card'
import './LetterMeals.css'

function LetterMeals() {
  const { letter } = useParams()
  const [meals, setMeals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchMeals() {
      setIsLoading(true)
      setError(null)
      try {
        const res = await apiClient.get(`/search.php?f=${letter}`)
        setMeals(res.data.meals || [])
      } catch (err) {
        console.error(err)
        setMeals([])
        setError('Не удалось загрузить блюда')
      } finally {
        setIsLoading(false)
      }
    }
    fetchMeals()
  }, [letter])

  return (
    <section className='letter-page'>
      <h1>
        Meals starting with '<span>{letter}</span>'
      </h1>

      {isLoading && <p className='status'>Loading...</p>}
      {error && <p className='status error'>{error}</p>}
      {!isLoading && meals.length === 0 && !error && (
        <p className='status'>Nothing found for letter '{letter}'.</p>
      )}

      <div className='letter-grid'>
        {meals.map(meal => (
          <Card key={meal.idMeal} lunch={meal} mealsList={meals} />
        ))}
      </div>
    </section>
  )
}

export default LetterMeals

