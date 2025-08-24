# <img src="./public/icon.png" alt="LeetCode Ratings" width="32" height="32" style="vertical-align: middle;"> LeetCode Problem Rating Chrome Extension

A powerful Chrome extension that enhances your LeetCode experience by displaying problem difficulty ratings and providing an elegant search interface to find problems by rating, title, or number.

## 📸 **Preview**

### LeetCode Integration
![LeetCode Page Integration](./public/image1.png)

### Extension Popup Interface
![Extension Popup](./public/image2.png)

> **🎨 Try the Live Preview**: Open [`preview.html`](./preview.html) in your browser to see the extension UI without installation!

## 🌟 Features

### 📊 **Problem Rating Display**
- **Automatic Rating Badges**: Shows difficulty ratings directly on LeetCode problem pages
- **Contest Information**: Displays which contest the problem appeared in
- **Color-Coded Ratings**: Visual indicators for different difficulty levels
  - 🟢 **Green** (< 1400): Easy problems
  - 🟡 **Yellow** (1400-1699): Medium problems  
  - 🟠 **Orange** (1700-1999): Hard problems
  - 🔴 **Red** (≥ 2000): Expert problems

### 🔍 **Advanced Search Interface**
- **Dual Search Modes**: 
  - Search by problem title or slug
  - Search by problem number (supports various formats)
- **Real-time Filtering**: Instant results as you type
- **Compact Design**: Clean, iOS-inspired dark theme
- **Responsive Layout**: Optimized for extension popup window

### 💾 **Smart Data Management**
- **Automatic Caching**: Downloads rating data once per day
- **Background Updates**: Keeps data fresh without user intervention
- **Offline Support**: Works even when internet is unavailable

## 🏗️ **How It Works**

### **Data Flow**
1. **Installation**: Downloads rating data from zerotrac API
2. **Background Processing**: Service worker caches data locally  
3. **Page Enhancement**: Content script detects LeetCode problem pages
4. **Badge Injection**: Rating badges are inserted into the page DOM
5. **Search Interface**: Popup provides advanced search capabilities

## 🎨 **UI Design**

### **Design Philosophy**
- **iOS-Inspired**: Modern, clean interface with dark theme
- **Compact Layout**: Maximizes information density
- **Responsive**: Adapts to different screen sizes
- **Accessible**: High contrast colors and clear typography

### **Key UI Elements**
- **Search Toggle**: Seamless switching between search modes
- **Problem Cards**: Compact cards showing title, rating, contest info
- **Color Coding**: Intuitive visual indicators for difficulty levels
- **Loading States**: Smooth loading animations and states

## 🛠️ **Technical Stack**



## 📂 **Project Structure**

```
lc-problem-rating-extension/
├── public/
│   ├── manifest.json      # Extension configuration
│   ├── background.js      # Service worker for data management
│   ├── content.js         # Content script for badge injection
│   └── index.html         # Popup HTML template
├── src/
│   ├── App.jsx           # Main React component
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles and Tailwind
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md             # This file
```

## 🚀 **How It Works**

### **Data Flow**
1. **Installation**: Extension downloads rating data from zerotrac API
2. **Background Processing**: Service worker caches data locally
3. **Page Enhancement**: Content script detects LeetCode problem pages
4. **Badge Injection**: Rating badges are inserted into the page DOM
5. **Search Interface**: Popup provides advanced search capabilities

### **Search Algorithms**

**Title Search:** Matches problem titles and slugs
**Number Search:** Finds problems by ID or number in title

## 🎯 **Use Cases**

- **Rating Analysis**: Understand problem difficulty before attempting
- **Contest Preparation**: Find problems from specific contest ranges  
- **Interview Prep**: Start with easier problems and advance gradually
- **Efficient Search**: Quickly find problems by various criteria

## 📊 **Data Source**

The extension uses rating data from **[zerotrac's LeetCode Problem Rating](https://zerotrac.github.io/leetcode_problem_rating/#/)** project, which provides:
- **Comprehensive Coverage**: Ratings for 2500+ LeetCode problems
- **Contest Information**: Which contest each problem appeared in
- **Regular Updates**: Data is maintained and updated regularly
- **Reliable API**: Stable endpoint for consistent data access

**Frontend Site**: `https://zerotrac.github.io/leetcode_problem_rating/#/`  
**API Endpoint**: `https://zerotrac.github.io/leetcode_problem_rating/data.json`

*This extension uses the same data that powers the zerotrac frontend site.*

## 🚀 **Installation Guide**

### **Quick Setup (5 minutes)**

1. **Clone the Repository**
   ```bash
   git clone https://github.com/nikhil-87/lc-problem-rating-extension.git
   cd lc-problem-rating-extension
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Build the Extension**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with the built extension files.

4. **Load in Chrome**
   - Open Chrome browser
   - Go to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top right)
   - Click **"Load unpacked"**
   - Select the `dist` folder from your project
   - Done! 🎉

5. **Start Using**
   - Visit any LeetCode problem page
   - See rating badges appear automatically
   - Click the extension icon for search interface


## ❓ **What I'm Using**

### **Core Technologies**
- **[React 18](https://react.dev/)** - Modern UI library with hooks
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Vite](https://vitejs.dev/)** - Fast build tool and dev server
- **[Chrome Extension API](https://developer.chrome.com/docs/extensions/)** - Manifest V3

### **Key Libraries & APIs**
- **Chrome Storage API** - For caching rating data locally
- **Chrome Runtime API** - Message passing between components
- **Zerotrac API** - LeetCode problem ratings data source

---

**Built with ❤️ for the LeetCode community**
