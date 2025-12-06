import { useEffect, useState } from 'react'
import { apiClient } from '../../axios/apiClient'
import Country from '../../components/Country/Country'
import ProductCard from '../../components/ProductCard/ProductCard'
import ProductList from '../../components/ProductList/ProductList'
import ProductRandom from '../../components/ProductRandom/ProductRandom'
import SearchMeal from '../../pages/SearchMeal/SearchMeal'
import './Home.css'

function Home() {
	const [product, setProduct] = useState([])

	async function getProduct() {
		try {
			const res = await apiClient.get('/search.php?s=a')
			setProduct(res.data.meals)
		} catch (error) {
			console.log('404 error')
		}
	}

	useEffect(() => {
		getProduct()
	}, [])

	const [popular, setPopular] = useState([])

	async function getPopular() {
		try {
			const res = await apiClient.get('/filter.php?i=chicken_breast')
			setPopular(res.data.meals)
		} catch (error) {
			console.log('404 error')
		}
	}

	useEffect(() => {
		getPopular()
	}, [])

	const [random, setRandom] = useState([])

	async function getRandom() {
		try {
			const res = await apiClient.get('/filter.php?i=chicken_breast')
			setRandom(res.data.meals)
		} catch (error) {
			console.log('404 error')
		}
	}

	useEffect(() => {
		getRandom()
	}, [])

	async function searchMeal(text) {
		try {
			const res = await apiClient.get(`/search.php?s=${text}`)
			setProduct(res.data.meals || [])
		} catch (error) {
			console.log('search error')
		}
	}

	return (
		<div>
			<section className='section1'>
				<div className='images'>
					<img
						className='birinchi'
						src='https://www.themealdb.com/images/meal-icon.png'
						alt=''
					/>
					<img
						className='ekinchi'
						src='https://www.themealdb.com/images/meal-icon.png'
						alt=''
					/>
				</div>

				<div className='textte'>
					<h1>Welcome to TheMealDB</h1>

					<p>
						Welcome to TheMealDB: An open, crowd-sourced database of recipes
						from around the world. <br />
						We offer a{' '}
						<a href='https://www.themealdb.com/api.php'> free recipe API</a> for
						anyone wanting to use it, with additional premium features if
						required.
					</p>

					<div className='textte-btns'>
						<button className='btn-free'>Free API</button>
						<button className='btn-Prem'>Go Premium</button>
					</div>

					<p>
						Click above to upgrade the free Recipe API to premium for{' '}
						<a href='https://www.paypal.com/ncp/payment/V4F62XVUMPPYW'>
							$10 lifetime one-off
						</a>{' '}
						<br />
						293 premium supporters.
					</p>

					<hr />

					<SearchMeal onSearch={searchMeal} />

					<div className='textte-total'>
						<img
							src='https://www.themealdb.com/images/icons/meal-icon6.png'
							alt=''
						/>
						<h3>Total Meals:490</h3>

						<img
							src='https://www.themealdb.com/images/icons/meal-icon4.png'
							alt=''
						/>
						<h3>Total Ingredients: 762</h3>

						<img
							src='https://www.themealdb.com/images/icons/image2.png'
							alt=''
						/>
						<h3> Images: 490</h3>
					</div>
				</div>
			</section>

			<ProductList data={product} />
			<hr />
			<ProductCard data={popular} />
			<ProductRandom data={random} />
			<Country />
		</div>
	)
}

export default Home
