import { useState } from 'react'
import { Heart, Plus, UtensilsCrossed, Dumbbell, StickyNote, X, ChevronLeft, ChevronRight } from 'lucide-react'
import './App.css'

// Preset meals and workouts
const presetMeals = {
  Breakfast: [
    'Oatmeal with berries and honey',
    'Greek yogurt with granola',
    'Avocado toast with eggs',
    'Smoothie bowl with fruits',
    'Whole grain cereal with milk',
    'Scrambled eggs with vegetables',
    'Pancakes with fresh fruits',
    'French toast with maple syrup',
    'Chia seed pudding with nuts',
    'Protein smoothie with banana',
    'Breakfast burrito with beans',
    'Toast with peanut butter and banana'
  ],
  Lunch: [
    'Grilled chicken salad',
    'Quinoa bowl with vegetables',
    'Turkey and avocado wrap',
    'Lentil soup with bread',
    'Buddha bowl with tofu',
    'Chicken stir-fry with rice'
  ],
  Snacks: [
    'Mixed nuts and dried fruits',
    'Apple slices with peanut butter',
    'Greek yogurt with berries',
    'Hummus with carrot sticks',
    'Protein smoothie',
    'Cheese and crackers'
  ],
  Dinner: [
    'Grilled salmon with vegetables',
    'Chicken breast with sweet potato',
    'Vegetable curry with rice',
    'Pasta with marinara sauce',
    'Stir-fried tofu with broccoli',
    'Lean beef with quinoa'
  ]
}

const presetWorkouts = {
  Yoga: { duration: 30, difficulty: 'Easy' },
  Running: { duration: 45, difficulty: 'Medium' },
  'Strength Training': { duration: 60, difficulty: 'Intense' },
  Cardio: { duration: 30, difficulty: 'Medium' },
  Swimming: { duration: 45, difficulty: 'Medium' },
  Cycling: { duration: 60, difficulty: 'Medium' },
  Pilates: { duration: 40, difficulty: 'Easy' },
  Dancing: { duration: 30, difficulty: 'Easy' }
}

// Initial data structure with preset content for all days
const initialWeekData = {
  Monday: { 
    meals: [
      { id: 1, type: 'Breakfast', food: 'BESAN PANCAKE 2 MINIMUM', calories: 320 },
      { id: 2, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH 2 ROTI', calories: 450 },
      { id: 3, type: 'Snacks', food: 'FRUIT SALAD OR ANYTHING ROASTED', calories: 220 },
      { id: 4, type: 'Dinner', food: 'ROTIS AND VEGGIES(MUMMYJI MADE)', calories: 520 }
    ], 
    workouts: [
      { id: 1, type: 'LAT PULL DOWN(BACK DAY) AND 20 MIN CARDIO', duration: 40, difficulty: 'Easy', session: 'Morning' }
    ], 
    notes: 'Start the week strong! 💪 Remember to stay hydrated. Your bf needs ur intense breathing sound hehe' 
  },
  Tuesday: { 
    meals: [
      { id: 5, type: 'Breakfast', food: 'SOOJI PANCAKE 2 MINIMUM WITH BANANA SHAKE', calories: 280 },
      { id: 6, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH 1 ROTI AND REST RICE', calories: 480 },
      { id: 7, type: 'Snacks', food: 'SPROUTS', calories: 180 },
      { id: 8, type: 'Dinner', food: 'ASK MUMMYJI TO MAKE PANNER', calories: 460 }
    ], 
    workouts: [
      { id: 2, type: 'ARMS AND 20 MIN CARDIO', duration: 40, difficulty: 'EASY', session: 'Evening' }
    ], 
    notes: 'Push yourself a little more today!,  Your bf needs ur intense breathing sound hehe' 
  },
  Wednesday: { 
    meals: [
      { id: 9, type: 'Breakfast', food: 'BESAN PANCAKE 2 MINIMUM', calories: 380 },
      { id: 10, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH 2 ROTI', calories: 420 },
      { id: 11, type: 'Snacks', food: 'ANY SHAKE', calories: 150 },
      { id: 12, type: 'Dinner', food: 'ROTIS AND VEGGIES(MUMMYJI MADE)', calories: 440 }
    ], 
    workouts: [
      { id: 3, type: 'CHEST WORKOUT AND 20 MIN CARDIO', duration: 40, difficulty: 'EASY', session: 'Morning' }
    ], 
    notes: 'Midweek motivation! You\'re doing great! ✨,  Your bf needs ur intense breathing sound hehe' 
  },
  Thursday: { 
    meals: [
      { id: 13, type: 'Breakfast', food: 'Smoothie bowl with fruits', calories: 350 },
      { id: 14, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH REST RICE', calories: 380 },
      { id: 15, type: 'Snacks', food: 'SPROUTS', calories: 140 },
      { id: 16, type: 'Dinner', food: 'ASK MUMMYJI TO MAKE PANNER', calories: 380 }
    ], 
    workouts: [
      { id: 4, type: 'LEGS AND 20 MIN CARDIO', duration: 40, difficulty: 'Medium', session: 'Evening' }
    ], 
    notes: 'Keep the momentum going! 🔥, Your bf needs ur intense breathing sound hehe' 
  },
  Friday: { 
    meals: [
      { id: 17, type: 'Breakfast', food: 'ANYTHING WHICH MUMMYJI MADE WITH ANYFRUIT SHAKE', calories: 250 },
      { id: 18, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH 2 ROTI', calories: 520 },
      { id: 19, type: 'Snacks', food: 'FRUIT SALAD', calories: 200 },
      { id: 20, type: 'Dinner', food: 'EGGS IN ANYFORM', calories: 320 }
    ], 
    workouts: [
      { id: 5, type: 'CARDIO 30 MINS', duration: 30, difficulty: 'Medium', session: 'Morning' }
    ], 
    notes: 'TGIF! Treat yourself but stay on track 🎉,  Your bf needs ur intense breathing sound hehe' 
  },
  Saturday: { 
    meals: [
      { id: 21, type: 'Breakfast', food: 'BOILED CHANA OR SPROUTS', calories: 290 },
      { id: 22, type: 'Lunch', food: '2 GLASS BUTTERMILK WITH 1 ROTI AND REST RICE', calories: 490 },
      { id: 23, type: 'Snacks', food: 'ANY SHAKE', calories: 160 },
      { id: 24, type: 'Dinner', food: 'ANYTHING WHICH MUMMYJI MADE', calories: 550 }
    ], 
    workouts: [
      { id: 6, type: 'LAT PULL DOWN(BACK DAY) AND 20 MIN CARDIO', duration: 40, difficulty: 'Medium', session: 'Morning' }
    ], 
    notes: 'Weekend vibes! Enjoy your active day 🚴‍♀️' 
  },
  Sunday: { 
    meals: [
      { id: 25, type: 'Breakfast', food: 'CHEAT DAY LOVEE', calories: 150 },
      { id: 26, type: 'Lunch', food: 'ANYTHING U LOVE HONEY', calories: 450 },
      { id: 27, type: 'Snacks', food: 'TREAT YOURSELF MY LOVERGIRL', calories: 220 },
      { id: 28, type: 'Dinner', food: 'EAT UR FAVOURITE NO RESTRICTIONS THEN EAT UR BF', calories: 520 }
    ], 
    workouts: [
      { id: 7, type: 'cuddle ur bf and sleep peacefully', duration: 100, difficulty: 'hard', session: 'Morning' }
    ], 
    notes: 'Rest day or light activity. Prepare for next week! 🌟' 
  }
}

const mealTypes = ['Breakfast', 'Lunch', 'Snacks', 'Dinner']
const workoutTypes = ['Yoga', 'Running', 'Strength Training', 'Cardio', 'Swimming', 'Cycling', 'Pilates', 'Dancing']
const difficultyLevels = ['Easy', 'Medium', 'Intense']

const mealEmojis = {
  'Breakfast': '🌅',
  'Lunch': '☀️',
  'Snacks': '🍎',
  'Dinner': '🌙'
}

const workoutEmojis = {
  'Yoga': '🧘‍♀️',
  'Running': '🏃‍♀️',
  'Strength Training': '💪',
  'Cardio': '❤️',
  'Swimming': '🏊‍♀️',
  'Cycling': '🚴‍♀️',
  'Pilates': '🤸‍♀️',
  'Dancing': '💃'
}

function App() {
  const [weekData, setWeekData] = useState(initialWeekData)
  const [selectedDay, setSelectedDay] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('') // 'meal' or 'workout'
  const [formData, setFormData] = useState({})
  const [usePreset, setUsePreset] = useState(false)
  const [currentDayIndex, setCurrentDayIndex] = useState(0) // 0 = Monday, 1 = Tuesday, etc.

  const days = Object.keys(initialWeekData)
  
  const getCurrentDate = (dayName) => {
    const today = new Date()
    const currentDay = today.getDay()
    const dayIndex = days.indexOf(dayName)
    const mondayIndex = currentDay === 0 ? -6 : 1 - currentDay
    const targetDate = new Date(today)
    targetDate.setDate(today.getDate() + mondayIndex + dayIndex)
    return targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const getCurrentDayName = () => {
    return days[currentDayIndex]
  }

  const getDayStats = (dayName) => {
    const dayData = weekData[dayName]
    const calories = dayData.meals.reduce((sum, meal) => sum + (Number(meal.calories) || 0), 0)
    const totalWorkoutMinutes = dayData.workouts.reduce((sum, workout) => sum + (Number(workout.duration) || 0), 0)
    return {
      calories,
      totalWorkoutMinutes,
      mealsCount: dayData.meals.length,
      workoutsCount: dayData.workouts.length,
      notesLength: dayData.notes?.length || 0
    }
  }

  const navigateDay = (direction) => {
    setCurrentDayIndex(prev => {
      const newIndex = prev + direction
      if (newIndex < 0) return days.length - 1 // Go to Sunday if before Monday
      if (newIndex >= days.length) return 0 // Go to Monday if after Sunday
      return newIndex
    })
  }

  const jumpToDay = (dayName) => {
    const targetIndex = days.indexOf(dayName)
    if (targetIndex >= 0) {
      setCurrentDayIndex(targetIndex)
    }
  }

  const currentDayName = getCurrentDayName()
  const currentDate = getCurrentDate(currentDayName)
  const currentStats = getDayStats(currentDayName)

  const openModal = (type, day) => {
    setModalType(type)
    setSelectedDay(day)
    setFormData({})
    setUsePreset(false)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setModalType('')
    setSelectedDay(null)
    setFormData({})
    setUsePreset(false)
  }

  const updateWeekData = (updatedData) => {
    setWeekData(updatedData)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    
    if (modalType === 'meal') {
      let calories = formData.calories
      
      // Auto-calculate calories for preset meals
      if (usePreset && formData.food) {
        const mealCalories = {
          // Breakfast calories
          'Oatmeal with berries and honey': 320,
          'Greek yogurt with granola': 280,
          'Avocado toast with eggs': 380,
          'Smoothie bowl with fruits': 350,
          'Whole grain cereal with milk': 250,
          'Scrambled eggs with vegetables': 290,
          'Pancakes with fresh fruits': 420,
          'French toast with maple syrup': 380,
          'Chia seed pudding with nuts': 310,
          'Protein smoothie with banana': 270,
          'Breakfast burrito with beans': 450,
          'Toast with peanut butter and banana': 340,
          // Lunch calories
          'Grilled chicken salad': 450,
          'Quinoa bowl with vegetables': 420,
          'Turkey and avocado wrap': 480,
          'Lentil soup with bread': 380,
          'Buddha bowl with tofu': 520,
          'Chicken stir-fry with rice': 490,
          // Snacks calories
          'Mixed nuts and dried fruits': 180,
          'Apple slices with peanut butter': 220,
          'Greek yogurt with berries': 150,
          'Hummus with carrot sticks': 140,
          'Protein smoothie': 200,
          'Cheese and crackers': 160,
          // Dinner calories
          'Grilled salmon with vegetables': 520,
          'Chicken breast with sweet potato': 460,
          'Vegetable curry with rice': 440,
          'Pasta with marinara sauce': 380,
          'Stir-fried tofu with broccoli': 320,
          'Lean beef with quinoa': 550
        }
        calories = mealCalories[formData.food] || calories
      }
      
      const newMeal = {
        id: Date.now(),
        type: formData.mealType,
        food: formData.food,
        calories: calories || null
      }
      
      const updatedData = {
        ...weekData,
        [selectedDay]: {
          ...weekData[selectedDay],
          meals: [...weekData[selectedDay].meals, newMeal]
        }
      }
      updateWeekData(updatedData)
    } else if (modalType === 'workout') {
      const newWorkout = {
        id: Date.now(),
        type: formData.workoutType,
        duration: formData.duration,
        difficulty: formData.difficulty,
        session: formData.session || 'Morning'
      }
      
      const updatedData = {
        ...weekData,
        [selectedDay]: {
          ...weekData[selectedDay],
          workouts: [...weekData[selectedDay].workouts, newWorkout]
        }
      }
      updateWeekData(updatedData)
    }
    
    closeModal()
  }

  const updateNotes = (day, notes) => {
    const updatedData = {
      ...weekData,
      [day]: {
        ...weekData[day],
        notes
      }
    }
    updateWeekData(updatedData)
  }

  const removeItem = (day, type, id) => {
    const updatedData = {
      ...weekData,
      [day]: {
        ...weekData[day],
        [type]: weekData[day][type].filter(item => item.id !== id)
      }
    }
    updateWeekData(updatedData)
  }

  return (
    <div className="app">
      <div className="app-sheen" aria-hidden="true" />
      <div className="container">
        <header className="hero">
          <div className="hero-text">
            <div className="eyebrow">Weekly rhythm</div>
            <div className="hero-title">
              <Heart className="inline" size={40} />
              <span>Diet & Workout Planner</span>
            </div>
            <p className="hero-subtitle">A calm place to choreograph your meals, workouts, and mindful notes.</p>
          </div>
          <div className="hero-actions">
            <div className="hero-day">
              <span className="label">Focus day</span>
              <div className="hero-day-name">{currentDayName}</div>
              <div className="hero-day-date">{currentDate}</div>
            </div>
            <div className="week-navigation">
              <button 
                className="nav-button"
                onClick={() => navigateDay(-1)}
                aria-label="Previous day"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                className="nav-button"
                onClick={() => navigateDay(1)}
                aria-label="Next day"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="day-chip-row">
          {days.map(day => (
            <button
              key={day}
              className={`day-chip ${day === currentDayName ? 'active' : ''}`}
              onClick={() => jumpToDay(day)}
            >
              <span className="chip-day">{day}</span>
              <span className="chip-date">{getCurrentDate(day)}</span>
            </button>
          ))}
        </div>

        <div className="stat-grid">
          <div className="stat-card primary">
            <div className="stat-label">Total calories</div>
            <div className="stat-value">{currentStats.calories || 0}</div>
            <div className="stat-meta">planned for {currentDayName}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Meals</div>
            <div className="stat-value">{currentStats.mealsCount}</div>
            <div className="stat-meta">detailed for the day</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Workout minutes</div>
            <div className="stat-value">{currentStats.totalWorkoutMinutes}</div>
            <div className="stat-meta">across {currentStats.workoutsCount} sessions</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Notes</div>
            <div className="stat-value">{currentStats.notesLength}</div>
            <div className="stat-meta">characters logged</div>
          </div>
        </div>

        <div className="day-layout">
          <div className="day-card-large">
            <div className="day-header-large">
              <div>
                <div className="eyebrow">Plan canvas</div>
                <div className="day-name-large">{currentDayName}</div>
                <div className="day-date-large">{currentDate}</div>
              </div>
              <div className="pill-list">
                <span className="pill">Meals · {currentStats.mealsCount}</span>
                <span className="pill">Workouts · {currentStats.workoutsCount}</span>
              </div>
            </div>

            <div className="day-content-large">
              <div className="section">
                <div className="section-title">
                  <UtensilsCrossed size={22} />
                  <div>
                    <div>Meals</div>
                    <small className="section-hint">Nourish with balance and color</small>
                  </div>
                </div>
                <div className="meals-list">
                  {weekData[currentDayName].meals.length === 0 ? (
                    <div className="empty-state">No meals planned for today</div>
                  ) : (
                    weekData[currentDayName].meals.map(meal => (
                      <div key={meal.id} className="meal-item">
                        <div className="item-head">
                          <div className="item-title">
                            <span className="emoji">{mealEmojis[meal.type]}</span>
                            <span className="item-type">{meal.type}</span>
                            {meal.calories && (
                              <span className="calories-badge">{meal.calories} cal</span>
                            )}
                          </div>
                          <button 
                            onClick={() => removeItem(currentDayName, 'meals', meal.id)}
                            className="icon-button danger"
                            aria-label="Remove meal"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="item-body">{meal.food}</div>
                      </div>
                    ))
                  )}
                </div>
                <button 
                  className="add-button"
                  onClick={() => openModal('meal', currentDayName)}
                >
                  <Plus size={16} />
                  Add meal
                </button>
              </div>

              <div className="section">
                <div className="section-title">
                  <Dumbbell size={22} />
                  <div>
                    <div>Workouts</div>
                    <small className="section-hint">Stack your sessions with intention</small>
                  </div>
                </div>
                <div className="workout-list">
                  {weekData[currentDayName].workouts.length === 0 ? (
                    <div className="empty-state">No workouts planned for today</div>
                  ) : (
                    weekData[currentDayName].workouts.map(workout => (
                      <div key={workout.id} className="workout-item">
                        <div className="item-head">
                          <div className="item-title">
                            <span className="emoji">{workoutEmojis[workout.type] || '🏋️'}</span>
                            <span className="item-type">{workout.session}</span>
                            <span className={`difficulty-badge difficulty-${workout.difficulty.toLowerCase()}`}>
                              {workout.difficulty}
                            </span>
                          </div>
                          <button 
                            onClick={() => removeItem(currentDayName, 'workouts', workout.id)}
                            className="icon-button danger"
                            aria-label="Remove workout"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="item-body">{workout.type}</div>
                        <div className="item-meta">Duration: {workout.duration} minutes</div>
                      </div>
                    ))
                  )}
                </div>
                <button 
                  className="add-button"
                  onClick={() => openModal('workout', currentDayName)}
                >
                  <Plus size={16} />
                  Add workout
                </button>
              </div>

              <div className="section notes-section">
                <div className="section-title">
                  <StickyNote size={22} />
                  <div>
                    <div>Notes</div>
                    <small className="section-hint">Capture reminders, mood, or wins</small>
                  </div>
                </div>
                <textarea
                  placeholder="Add motivational quotes, reminders, or special notes for today..."
                  value={weekData[currentDayName].notes}
                  onChange={(e) => updateNotes(currentDayName, e.target.value)}
                  className="note-area"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">
                Add {modalType === 'meal' ? 'Meal' : 'Workout'} · {selectedDay}
              </h2>
              <button className="close-button" onClick={closeModal}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {modalType === 'meal' ? (
                <>
                  <div className="form-group">
                    <label>Meal Type</label>
                    <select
                      required
                      value={formData.mealType || ''}
                      onChange={(e) => {
                        setFormData({...formData, mealType: e.target.value, food: ''})
                        setUsePreset(false)
                      }}
                    >
                      <option value="">Select meal type</option>
                      {mealTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  
                  {formData.mealType && (
                    <div className="form-group">
                      <div className="radio-row">
                        <label>
                          <input
                            type="radio"
                            name="mealInput"
                            checked={usePreset}
                            onChange={() => {
                              setUsePreset(true)
                              setFormData({...formData, food: ''})
                            }}
                          />
                          Choose from presets
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="mealInput"
                            checked={!usePreset}
                            onChange={() => {
                              setUsePreset(false)
                              setFormData({...formData, food: ''})
                            }}
                          />
                          Custom meal
                        </label>
                      </div>
                      
                      {usePreset ? (
                        <select
                          required
                          value={formData.food || ''}
                          onChange={(e) => setFormData({...formData, food: e.target.value})}
                        >
                          <option value="">Select a preset meal</option>
                          {presetMeals[formData.mealType]?.map(meal => (
                            <option key={meal} value={meal}>{meal}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          required
                          placeholder="e.g., Oats with berries, Grilled chicken salad"
                          value={formData.food || ''}
                          onChange={(e) => setFormData({...formData, food: e.target.value})}
                        />
                      )}
                    </div>
                  )}
                  
                  <div className="form-group">
                    <label>Calories {usePreset ? '(auto-filled)' : '(optional)'}</label>
                    <input
                      type="number"
                      placeholder="e.g., 350"
                      value={formData.calories || ''}
                      onChange={(e) => setFormData({...formData, calories: e.target.value})}
                      disabled={usePreset}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Session</label>
                    <select
                      required
                      value={formData.session || 'Morning'}
                      onChange={(e) => setFormData({...formData, session: e.target.value})}
                    >
                      <option value="Morning">Morning</option>
                      <option value="Evening">Evening</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Workout Type</label>
                    <select
                      required
                      value={formData.workoutType || ''}
                      onChange={(e) => {
                        const workout = e.target.value
                        const preset = presetWorkouts[workout]
                        setFormData({
                          ...formData, 
                          workoutType: workout,
                          duration: preset?.duration || '',
                          difficulty: preset?.difficulty || ''
                        })
                      }}
                    >
                      <option value="">Select workout type</option>
                      {workoutTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Duration (minutes)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g., 30"
                      value={formData.duration || ''}
                      onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Difficulty Level</label>
                    <select
                      required
                      value={formData.difficulty || ''}
                      onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                    >
                      <option value="">Select difficulty</option>
                      {difficultyLevels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="form-actions">
                <button type="button" className="button button-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="button button-primary">
                  Add {modalType === 'meal' ? 'Meal' : 'Workout'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
