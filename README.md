# 📋 Name List Checker

A simple and elegant web application for checking if names from one list exist in another list.

![screenshot](./screenshot.png)
## ✨ Features

- **Dual List Input**: Enter two lists of names (one name per line)
- **Smart Matching**: Case-insensitive name comparison
- **Detailed Results**:
  - Shows names found in both lists
  - Shows names not found
  - Displays comprehensive statistics
- **Beautiful UI**: Modern gradient design with smooth animations
- **Responsive Design**: Works perfectly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## 📖 How to Use

1. **Enter List A**: Paste or type names you want to check (one name per line)
2. **Enter List B**: Paste or type the reference list of names (one name per line)
3. **Click "Check Names"**: The app will process both lists and display results
4. **View Results**:
   - See statistics at the top (total counts, match rate)
   - Green section shows names found in List B
   - Red section shows names not found in List B
5. **Clear All**: Use the clear button to reset and start over

### Example

**List A:**
```
John Smith
Jane Doe
Bob Johnson
```

**List B:**
```
Jane Doe
Alice Brown
Charlie Wilson
```

**Result:** Jane Doe will be marked as "Found" (33.33% match rate)

## 🛠️ Built With

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations

## 📦 Project Structure

```
name-list-checker/
├── src/
│   ├── components/
│   │   ├── NameListChecker.jsx    # Main checker component
│   │   ├── NameListChecker.css
│   │   ├── Results.jsx             # Results display component
│   │   └── Results.css
│   ├── App.jsx                     # Root component
│   ├── App.css
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Features Explanation

### Name Matching Logic
- Converts all names to lowercase for comparison
- Trims whitespace from names
- Filters out empty lines
- Uses Set data structure for efficient O(1) lookup

### Statistics Provided
- **Total in List A**: Count of names to check
- **Total in List B**: Count of reference names
- **Found**: Number of matching names
- **Not Found**: Number of non-matching names
- **Match Rate**: Percentage of names from List A found in List B

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
