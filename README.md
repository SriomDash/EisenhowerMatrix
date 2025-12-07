# ⚡ PriorityFlow Pro

A modern, responsive task management application based on the **Eisenhower Matrix** principle for prioritizing tasks by urgency and importance.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

### Core Functionality
- ✅ **Task Management** - Create, edit, delete, and complete tasks
- 📊 **Eisenhower Matrix** - Automatic categorization into 4 quadrants
- 💾 **Persistent Storage** - Tasks saved automatically to browser storage
- 🔍 **Search & Filter** - Find tasks instantly across all quadrants
- 📈 **Statistics Dashboard** - Track total tasks, priorities, and completion rate

### User Experience
- 🎨 **Modern Dark UI** - Beautiful, eye-friendly design
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Smooth** - Optimized animations and transitions
- ♿ **Accessible** - ARIA labels and keyboard navigation support
- 💾 **Import/Export** - Backup and restore your tasks as JSON

## 🚀 Quick Start

### Installation

1. **Download** all files to a folder:
   ```
   priorityflow-pro/
   ├── index.html
   ├── style.css
   ├── script.js
   └── README.md
   ```

2. **Open** `index.html` in your web browser

That's it! No build process, no dependencies, no server required.

### Alternative: Run with Live Server

If you want to test with a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (with npx)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📖 How to Use

### The Eisenhower Matrix

Tasks are automatically categorized based on **Urgency** (1-5) and **Importance** (1-5):

| Quadrant | Priority | Action | Criteria |
|----------|----------|--------|----------|
| 🔥 **Do First** | Urgent & Important | Do immediately | U ≥ 3 and I ≥ 3 |
| 📅 **Schedule** | Not Urgent / Important | Plan for later | U < 3 and I ≥ 3 |
| 👥 **Delegate** | Urgent / Not Important | Assign to others | U ≥ 3 and I < 3 |
| 🗑️ **Delete** | Not Urgent / Not Important | Eliminate | U < 3 and I < 3 |

### Adding Tasks

1. Enter task name in the input field
2. Adjust **Urgency** slider (1 = low, 5 = high)
3. Adjust **Importance** slider (1 = low, 5 = high)
4. Click **Add Task** or press **Enter**

### Managing Tasks

- **Edit**: Click the ✏️ icon on any task
- **Complete**: Click ⭕ to mark as done (shows ✅)
- **Delete**: Click 🗑️ to remove permanently
- **Search**: Use the search box to find tasks by name
- **Filter**: Click quadrant buttons to view specific categories

### Data Management

- **Export**: Download all tasks as JSON backup
- **Import**: Upload a previously exported JSON file
- **Clear All**: Delete all tasks (with confirmation)

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid & Flexbox
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Storage API** - Browser-based persistent storage

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### File Structure

```
index.html    - Main HTML structure (7.2 KB)
style.css     - All styling and responsive design (14.8 KB)
script.js     - Application logic and storage (10.3 KB)
README.md     - Documentation (this file)
```

## 📱 Mobile Optimization

The app is fully optimized for mobile devices with:

- Touch-friendly buttons and controls
- Responsive grid layout (2 columns → 1 column on mobile)
- Optimized font sizes and spacing
- Swipe-friendly task cards
- Mobile-first design approach

**Tested on:**
- iPhone (iOS 14+)
- Android phones (Android 10+)
- Tablets (iPad, Android tablets)

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary: #6366f1;        /* Main accent color */
    --bg: #0f172a;             /* Background color */
    --text: #f1f5f9;           /* Text color */
    /* ... more variables */
}
```

### Adjusting Quadrant Thresholds

Edit the `getQuadrant()` function in `script.js`:

```javascript
getQuadrant(task) {
    const isUrgent = task.urgency >= 3;      // Change threshold here
    const isImportant = task.importance >= 3; // Change threshold here
    // ...
}
```

## 🐛 Troubleshooting

### Tasks not saving?
- Ensure browser storage is enabled
- Check browser console for errors
- Try clearing browser cache

### Layout issues?
- Hard refresh: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)
- Ensure all three files are in the same folder
- Check browser zoom level (100% recommended)

### Import not working?
- Ensure JSON file is properly formatted
- Check file has `.json` extension
- Verify file was exported from PriorityFlow Pro

## 📝 License

MIT License - feel free to use, modify, and distribute.

## 🤝 Contributing

This is a standalone project, but suggestions are welcome!

## 💡 Tips & Best Practices

1. **Review Daily** - Check your "Do First" quadrant each morning
2. **Schedule Time** - Block time for "Schedule" quadrant tasks
3. **Delegate Wisely** - Move tasks to "Delegate" if possible
4. **Be Ruthless** - Regularly clear out "Delete" quadrant tasks
5. **Weekly Review** - Export and review your completion rates

## 📧 Support

For issues or questions, check the troubleshooting section above.

---

**Made with ⚡ for productivity enthusiasts**

*Version 1.0.0 | Last Updated: 2024*