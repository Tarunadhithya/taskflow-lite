# TaskFlow Lite ✓️

> A modern, client-side task manager built with vanilla JavaScript - Task 2: Interactive Frontend Project

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://tarunadhithya.github.io/taskflow-lite/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## 🚀 Live Demo

**[View Live Application](https://tarunadhithya.github.io/taskflow-lite/)**

## 📸 Features

- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- 💾 **Persistent Storage**: Data saved in localStorage
- 🎨 **Dark/Light Theme**: Toggle between themes with persistent preference
- 📊 **Task Filtering**: View All, Active, or Completed tasks
- ✅ **Input Validation**: Prevents empty and overly long tasks (200 char limit)
- 📊 **Statistics**: Real-time task counts (total, active, completed)
- 📢 **Toast Notifications**: User feedback for actions
- 📱 **Responsive Design**: Works on all devices
- ♿ **Accessible**: ARIA labels and semantic HTML
- ⚡ **Performance**: Optimized rendering and event delegation

## 💻 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid, Animations
- **Vanilla JavaScript (ES6+)** - No frameworks or libraries
- **localStorage API** - Client-side data persistence

## 📚 Project Structure

```
taskflow-lite/
├── index.html          # Main HTML file
├── css/
│   ├── main.css        # Main styles with theming
│   └── utility.css     # Utility helper classes
├── js/
│   └── app.js          # Application logic (modular architecture)
└── README.md           # Project documentation
```

## 🏛️ Architecture

### Modular Design

The application follows a modular architecture with separation of concerns:

#### **StorageModule**
- Handles all localStorage operations
- Get/save tasks and theme preferences
- Error handling for storage operations

#### **ValidationModule**
- Input validation logic
- Min/max length checks
- Sanitization

#### **UIModule**
- DOM manipulation
- Rendering tasks
- Updating statistics
- Managing UI state
- Event handling helpers

#### **ThemeModule**
- Theme switching (dark/light)
- Persistent theme preference
- Dynamic CSS variable updates

#### **TaskFlowApp (Main Controller)**
- Coordinates all modules
- Manages application state
- Event listener setup
- CRUD operations orchestration

## 📦 Data Schema

### Task Object
```javascript
{
  id: number,           // Timestamp-based unique ID
  text: string,         // Task description (1-200 chars)
  completed: boolean,   // Completion status
  createdAt: string     // ISO 8601 timestamp
}
```

### localStorage Keys
- `taskflow_tasks`: Array of task objects
- `taskflow_theme`: Theme preference ('light' or 'dark')

## ⚡ Event Flow

1. **App Initialization**
   - Load tasks from localStorage
   - Apply saved theme
   - Setup event listeners
   - Render initial UI

2. **Add Task**
   - User inputs task text
   - Validate input
   - Create task object
   - Save to storage
   - Re-render UI
   - Show success toast

3. **Toggle Task**
   - User clicks checkbox
   - Update task completion status
   - Save to storage
   - Re-render UI
   - Show status toast

4. **Delete Task**
   - User clicks delete button
   - Remove from tasks array
   - Save to storage
   - Re-render UI
   - Show deletion toast

5. **Filter Tasks**
   - User clicks filter button
   - Update active filter
   - Re-render with filtered tasks

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Tarunadhithya/taskflow-lite.git
```

2. Navigate to the project directory:
```bash
cd taskflow-lite
```

3. Open `index.html` in your browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or simply drag and drop `index.html` into your browser!

## 🎯 Usage

1. **Add a Task**: Type your task in the input field and click "Add Task" or press Enter
2. **Complete a Task**: Click the checkbox next to the task
3. **Delete a Task**: Click the "Delete" button on the task
4. **Filter Tasks**: Use the filter buttons (All/Active/Completed)
5. **Toggle Theme**: Click the theme toggle button (moon/sun icon)

## 🎨 Styling

### CSS Custom Properties
The app uses CSS variables for theming:

```css
:root {
  --primary-color: #4f46e5;
  --bg-primary: #ffffff;
  --text-primary: #111827;
  /* ... more variables */
}

[data-theme="dark"] {
  --primary-color: #6366f1;
  --bg-primary: #111827;
  --text-primary: #f9fafb;
  /* ... more variables */
}
```

## 🛠️ Development

### Code Quality
- **Modular Architecture**: Separated concerns
- **Event Delegation**: Efficient event handling
- **Error Handling**: Try-catch blocks for storage operations
- **Input Sanitization**: XSS prevention
- **Semantic HTML**: Accessibility-first
- **CSS Variables**: Easy theming
- **ES6+ Features**: Modern JavaScript

### Performance Optimizations
- Event delegation for task list
- Debounced character counter
- Efficient DOM updates
- Minimal reflows/repaints

## 🎯 Future Enhancements

- [ ] Task editing inline
- [ ] Drag-and-drop reordering
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Search functionality
- [ ] Export/Import tasks
- [ ] Undo/Redo operations
- [ ] Task priority levels
- [ ] Multi-language support

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Tarunadhithya**
- GitHub: [@Tarunadhithya](https://github.com/Tarunadhithya)

## 🙏 Acknowledgments

- Task 2: Interactive Frontend with JavaScript
- Built as part of Full Stack Development Training
- Demonstrates proficiency in vanilla JavaScript, DOM manipulation, and modern web development practices

---

🌟 If you found this project helpful, please consider giving it a star!
