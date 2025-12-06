import { createBrowserRouter } from 'react-router-dom'

import DetailMeal from './pages/DetailMeal/DetailMeal'
import LetterMeals from './pages/LetterMeals/LetterMeals'
import Search from '../../the-meal/src/pages/Search/Search'
import Layout from './layout/Layout'
import Home from './pages/Home/Home'
import Flag from './components/Flag/Flag'

export const myRouter = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				path: '/',
				element: <Home />,
			},
			{
				path: '/detailmeal/:id',
				element: <DetailMeal />,
			},
			{
				path: '/flag/:name',
				element: <Flag />,
			},
			{
				path: '/letter/:letter',
				element: <LetterMeals />,
			},
			{
				path: '/search/:text',
				element: <Search />,
			},
		],
	},
])
