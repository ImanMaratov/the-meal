import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./CardTwo.css"
function CardTwo({ lunch, mealsList = [] }) {
	const navigate = useNavigate();

	const handleClick = () => {
		navigate(`/detailmeal/${lunch.idMeal}`, {
			state: { mealsList: mealsList }
		});
	};

	return (
		<div className='cardtwo cardeki' onClick={handleClick} style={{ cursor: 'pointer' }}>
			<img src={lunch.strMealThumb} alt='' />
			<h2>{lunch.strMeal} </h2>
		</div>
	)
}

export default CardTwo
