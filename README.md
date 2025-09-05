# 💖 Diet & Workout Planner

A beautiful, responsive React web application for planning daily meals and workouts with love! Built specifically for tracking weekly diet plans and workout routines with preset options and custom entries.

## ✨ Features

- 📅 **Daily Navigation**: Navigate through each day of the week with intuitive arrow buttons
- 🍽️ **Meal Planning**: Plan Breakfast, Lunch, Snacks, and Dinner with preset options or custom entries
- 🏋️‍♀️ **Workout Scheduling**: Schedule workouts with difficulty levels and duration tracking
- 📝 **Daily Notes**: Add motivational quotes, reminders, and special notes for each day
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop viewing
- 🎨 **Beautiful UI**: Modern design with gradients, animations, and smooth transitions
- 🔢 **Calorie Tracking**: Automatic calorie calculation for preset meals
- 🎯 **Preset Options**: 12 breakfast options, 6 lunch options, 6 snack options, 6 dinner options
- 🏃‍♀️ **8 Workout Types**: From yoga to strength training with auto-filled duration and difficulty

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory:
   ```bash
   cd DietPlanner
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Adding Meals**: Click the "Add Meal" button on any day card, select meal type, add food items, and optionally include calories.

2. **Adding Workouts**: Click the "Add Workout" button, choose session time (Morning/Evening), select workout type, set duration, and difficulty level.

3. **Adding Notes**: Click in the notes section and type motivational quotes, reminders, or any special instructions.

4. **Removing Items**: Click the X button next to any meal or workout item to remove it.

## Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with custom properties
- **Icons**: Lucide React
- **State Management**: React useState hooks

## Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Component-specific styles
├── index.css        # Global styles and design system
├── main.jsx         # Application entry point
└── ...

public/
├── index.html       # HTML template
└── ...
```

## Features in Detail

### Responsive Design
The app adapts to different screen sizes:
- **Desktop**: Multi-column grid layout
- **Tablet**: 2-column layout
- **Mobile**: Single column layout

### Data Persistence
Currently uses local state (React useState). Future versions could include:
- Local Storage persistence
- Database integration
- Cloud sync

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ for planning healthy and active weeks!
