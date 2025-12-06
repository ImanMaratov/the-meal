import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

function Header() {
	const [text, setText] = useState('')
	const navigate = useNavigate()

	const searchMeal = e => {
		if (e.keyCode === 13) {
			navigate(`/search/${text}`)
		}
	}

	return (
		<div>
			<header className='header'>
				<Link to='/'>
					<img
						className='logo'
						src='https://www.themealdb.com/images/logo.svg'
						alt=''
					/>
				</Link>
				<div className='buttons'>
					<button className='home'>Home</button>
					<button className='api'>API</button>
					<input
							onKeyDown={searchMeal}
							value={text}
							onChange={e => setText(e.target.value)}
						type='text'
						placeholder='Search'
						className='search'
					/>
				</div>
			</header>

			<h1>{text}</h1>
		</div>
	)
}

export default Header
