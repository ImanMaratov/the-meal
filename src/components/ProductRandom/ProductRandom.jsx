import React from 'react'
import Random from '../Random/Random'
import  './ProductRandom.css'
function ProductRandom({ data }) {
	return (
<div className='random-meals'>
			<hr />
			<h1>Random Meals</h1>
			<div className='product-random'>
				{data.map(item => (
					<Random key={item.idMeal} lunch={item} mealsList={data} />
				))}
			</div>
		</div>
	)
}

export default ProductRandom
