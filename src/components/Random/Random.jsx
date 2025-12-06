import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Random.css"
function Random({ lunch, mealsList = [] }) {
	const navigate = useNavigate();

	const handleClick = () => {
		navigate(`/detailmeal/${lunch.idMeal}`, {
			state: { mealsList: mealsList }
		});
	};

	return (
		<div className='random' onClick={handleClick} style={{ cursor: 'pointer' }}>
			<img src={lunch.strMealThumb} alt='' />
			<h2>{lunch.strMeal} </h2>
			<p>{lunch.strArea} </p>
		</div>
	)
}

export default Random
