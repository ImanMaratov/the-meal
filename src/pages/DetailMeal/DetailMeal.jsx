import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { apiClient } from '../../axios/apiClient';
import { flag } from '../../data/flag';
import "./DetailMeal.css";

const IMAGES = "https://www.themealdb.com/images/ingredients/";
const API = "https://www.themealdb.com/images/icons/flags/big/64/";

function DetailMeal() {
  const { id } = useParams();
  const location = useLocation();
  const [info, setInfo] = useState(null);
  const [mealsFromArea, setMealsFromArea] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const navigate = useNavigate();

  async function getDetailMeal(mealId) {
    try {
      const res = await apiClient.get(`lookup.php?i=${mealId}`);
      if (res.data.meals) {
        setInfo(res.data.meals[0]);
        return res.data.meals[0];
      } else {
        setInfo(null);
        return null;
      }
    } catch (err) {
      console.error(err);
      setInfo(null);
      return null;
    }
  }

  async function getMealsFromArea(area) {
    try {
      const res = await apiClient.get(`filter.php?a=${area}`);
      if (res.data.meals) {
        setMealsFromArea(res.data.meals);
        return res.data.meals;
      }
      return [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  useEffect(() => {
    async function loadData() {
      const mealData = await getDetailMeal(id);
      
      if (location.state && location.state.mealsList && location.state.mealsList.length > 0) {
        const meals = location.state.mealsList;
        setMealsFromArea(meals);
        const index = meals.findIndex(meal => meal.idMeal === id);
        setCurrentIndex(index);
      } else if (mealData && mealData.strArea) {
        const meals = await getMealsFromArea(mealData.strArea);
        const index = meals.findIndex(meal => meal.idMeal === id);
        setCurrentIndex(index);
      }
    }
    loadData();
  }, [id, location.state]);

  const handlePrevious = () => {
    if (mealsFromArea.length > 0 && currentIndex > 0) {
      const prevMeal = mealsFromArea[currentIndex - 1];
      navigate(`/detailmeal/${prevMeal.idMeal}`, {
        state: { mealsList: mealsFromArea }
      });
    }
  };

  const handleNext = () => {
    if (mealsFromArea.length > 0 && currentIndex < mealsFromArea.length - 1) {
      const nextMeal = mealsFromArea[currentIndex + 1];
      navigate(`/detailmeal/${nextMeal.idMeal}`, {
        state: { mealsList: mealsFromArea }
      });
    }
  };

  if (!info) return <p>Блюдо не найдено.</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const nameIng = info[`strIngredient${i}`];
    if (nameIng) ingredients.push(nameIng);
  }

  const findName = flag.find(x => x.name === info.strArea);
 
  return (
    <div className='detail-meal'>
      <div className="top">
        <h1>{info.strMeal}</h1>
        <div className="flags">
          <img
            onClick={handlePrevious}
            src="https://www.themealdb.com/images/icons/Arrow-Left.png"
            alt="Previous"
            className="left"
            style={{ cursor: currentIndex > 0 ? 'pointer' : 'not-allowed', opacity: currentIndex > 0 ? 1 : 0.5 }}
          />
          {findName && (
            <img
              src={`${API}${findName.img}.png`}
              className="flag"
              alt={info.strArea}
            />
          )}
          <img
            onClick={handleNext}
            src="https://www.themealdb.com/images/icons/Arrow-Right.png"
            alt="Next"
            className="right"
            style={{ cursor: currentIndex < mealsFromArea.length - 1 ? 'pointer' : 'not-allowed', opacity: currentIndex < mealsFromArea.length - 1 ? 1 : 0.5 }}
          />
        </div>
      </div>

      <div className="center">
        <div className="left">
          <img src={info.strMealThumb} alt={info.strMeal} />
        </div>
        <div className="right">
          {ingredients.map((item, index) => (
            <div key={index}>
              <img src={`${IMAGES}${item}.png`} alt={item} />
            </div>
          ))}
        </div>
      </div>

      <div className="end">
        <h1>Instructions</h1>
        <p>{info.strInstructions}</p>
      </div>
    </div>
  );
}

export default DetailMeal;
