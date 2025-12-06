import React from 'react'
import "./ProductCard"
import CardEki from '../CardEki/CardTwo'

function ProductCard({data}) {
	return (
			<div className='popular-ingredients'>
			<h1>Popular Ingredients</h1>
			<div className='product-card'>
				{data.map(item => (
					<CardEki key={item.idMeal} lunch={item} mealsList={data} />
				))}
			</div>
		</div>
	)
}

export default ProductCard
