# 📸 Instagram Clone

A fully-featured Instagram clone built with React, Vite, and JSON Server. This project replicates the core functionality and design of Instagram with a modern, responsive interface.

![Instagram Clone](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0.1-green?logo=vite)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-purple?logo=bootstrap)

## ✨ Features

### 🎨 **Authentic Instagram UI/UX**
- Pixel-perfect Instagram design with proper colors, fonts, and spacing
- Smooth animations and hover effects
- Mobile-responsive layout that adapts to all screen sizes
- Instagram-style sidebar navigation with active states

### 📱 **Core Instagram Features**
- **Posts**: Like, comment, save, and share posts
- **Stories**: View stories with progress indicators and navigation
- **Search**: Find users with real-time search functionality
- **Messages**: Complete DM interface with chat conversations
- **Notifications**: Activity feed with likes, follows, and comments
- **Profile**: User profiles with photo grid, stats, and tabs
- **Create Post**: Modal for uploading and sharing new posts

### 🚀 **Interactive Elements**
- Double-tap to like posts (just like real Instagram!)
- Heart animation on likes
- Comment system with emoji support
- Story viewer with swipe navigation
- Real-time search suggestions
- Mobile bottom navigation bar

### 📱 **Responsive Design**
- Desktop: Full sidebar + feed + suggestions layout
- Tablet: Sidebar + feed (suggestions hidden)
- Mobile: Bottom navigation + full-width feed

## 🛠️ Tech Stack

- **Frontend**: React 18.3.1 with Vite
- **Styling**: Bootstrap 5.3.3 + Custom CSS
- **Icons**: Bootstrap Icons
- **Routing**: React Router DOM
- **API**: JSON Server (Mock REST API)
- **State Management**: React Hooks (useState, useEffect)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/instagram-clone.git
   cd instagram-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server** (in one terminal)
   ```bash
   npx json-server --watch db/db.json --port 3000
   ```

4. **Start the development server** (in another terminal)
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
instagram-clone/
├── src/
│   ├── components/
│   │   ├── App.jsx           # Main app component with modals
│   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   ├── Feed.jsx          # Main feed container
│   │   ├── Posts.jsx         # Posts with interactions
│   │   ├── Stories.jsx       # Stories carousel
│   │   ├── Suggestions.jsx   # Friend suggestions panel
│   │   ├── Profile.jsx       # User profile page
│   │   ├── Messages.jsx      # DM interface
│   │   └── ViewStory.jsx     # Full-screen story viewer
│   ├── index.css             # Global styles and Instagram theme
│   └── main.jsx              # App entry point with routing
├── db/
│   └── db.json               # Mock database for JSON Server
├── public/
│   └── index.html            # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🎯 API Endpoints

The JSON Server provides these endpoints:

- `GET /posts` - Get all posts
- `GET /posts/:id` - Get specific post
- `GET /story` - Get all stories
- `GET /story/:id` - Get specific story
- `GET /profile` - Get user profile
- `GET /suggestions` - Get friend suggestions

## 📱 Features Guide

### **Posts**
- **Like**: Click heart icon or double-tap image
- **Comment**: Type in comment box and press Enter
- **Save**: Click bookmark icon
- **View Comments**: Click "View all X comments"

### **Stories**
- **View**: Click any story bubble
- **Navigate**: Use arrow keys or click arrows
- **Progress**: Visual progress bar at top
- **Close**: Click X or press Escape

### **Search**
- **Open**: Click Search in sidebar
- **Search**: Type username to find users
- **Results**: Click on any user result

### **Messages**
- **Open**: Click Messages in sidebar
- **Chat**: Select conversation from left panel
- **Send**: Type message and press Enter or click Send

### **Profile**
- **View**: Click Profile in sidebar
- **Tabs**: Switch between Posts, Saved, Tagged
- **Grid**: Hover over posts to see likes/comments

## 🎨 Customization

### **Themes**
The app uses CSS custom properties for easy theming:

```css
:root {
  --ig-primary-text: #262626;
  --ig-secondary-text: #8e8e8e;
  --ig-border-color: #dbdbdb;
  --ig-background: #fafafa;
  --ig-blue: #0095f6;
  --ig-red: #ed4956;
}
```

### **Adding New Features**
1. Create component in `src/` directory
2. Add routing in `main.jsx`
3. Update navigation in `Sidebar.jsx`
4. Add API endpoints to `db.json`

## 📱 Mobile Support

The app is fully responsive with:
- **Desktop**: Full 3-column layout
- **Tablet**: 2-column layout (sidebar + feed)
- **Mobile**: Single column with bottom navigation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Instagram for the original design inspiration
- React team for the amazing framework
- Vite for the lightning-fast build tool
- Bootstrap for the responsive grid system

## 📞 Support

If you have any questions or issues, please open an issue on GitHub or contact the maintainers.

---

**Made with ❤️ and React**

*This is a clone project for educational purposes only. Instagram is a trademark of Meta Platforms, Inc.*