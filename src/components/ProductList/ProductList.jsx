import Card from '../Card/Card'
import "./ProductList.css"
function ProductList({ data }) {
	return (
		<div className='latest-meals'>
			<hr />
			<h1>Latest Meals</h1>
			<div className='product-list'>
				{data.map(item => (
					<Card key={item.idMeal} lunch={item} mealsList={data} />
				))}
			</div>
		</div>
	)
}

export default ProductList
