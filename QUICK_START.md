# 🚀 QUICK START GUIDE

## Get Started in 3 Steps

### Step 1: Verify Prerequisites
Make sure Node.js is installed:
```bash
node --version
```
If not installed, download from: https://nodejs.org/

### Step 2: Start the Application

#### Windows (Easy Way):
Double-click `start.bat`

#### Manual Way:
```bash
npm install
npm start
```

### Step 3: Explore!
The app will automatically open at http://localhost:3000

---

## 🎯 What You'll See

### Home Screen
- **Featured Playlist**: Large hero banner at the top
- **Trending Section**: Horizontal carousel of hot playlists
- **New Releases**: Grid of recently added playlists
- **Mood Explorer**: Quick access to all 8 mood categories

### Features to Try
1. **Browse**: Scroll through playlists with different moods
2. **Search**: Type in the search bar to find playlists
3. **Filter**: Click mood chips to filter by mood
4. **View Details**: Click any playlist card
5. **Preview Tracks**: Click play button on tracks
6. **Add Favorites**: Click heart icons

---

## 🎨 Mood Categories

| Mood | Color Scheme | Best For |
|------|-------------|----------|
| 🟣 Relax | Purple gradient | Meditation, unwinding |
| 🔴 Focus | Pink-coral gradient | Work, studying |
| 🟠 Workout | Pink-yellow gradient | Exercise, running |
| 🔵 Party | Cyan-purple gradient | Celebrations, dancing |
| 🟢 Chill | Mint-pink gradient | Leisure, relaxing |
| 🟡 Energetic | Orange-red gradient | Motivation, energy boost |
| 🟤 Romantic | Peach gradient | Date nights, romance |
| 🔵 Melancholic | Blue gradient | Reflection, contemplation |

---

## 💡 Tips

### Keyboard Shortcuts
- `Esc`: Close playlist detail view
- `Ctrl+C`: Stop the server (in terminal)

### Search Tips
- Search by playlist name: "Focus", "Workout"
- Search by mood: "relax", "party"
- Search by artist: "Luna Rivers"
- Search by track: "Morning Breeze"

### Filter Combinations
- Multiple moods: Click multiple mood chips
- Mood + Tempo: Combine mood filters with tempo dropdown
- Sort results: Choose from popularity, recent, or duration

---

## 🔧 Troubleshooting

### App Won't Start
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Port Already in Use
The script will offer an alternative port automatically

### Browser Doesn't Open
Manually open: http://localhost:3000

---

## 📱 Mobile Testing

The app is responsive! Test on mobile by:
1. Start the app on your computer
2. Find your computer's IP address
3. On mobile browser: http://YOUR_IP:3000

---

## ⏱️ Expected Timing

- **First Install**: 2-5 minutes (downloads dependencies)
- **Subsequent Starts**: 5-10 seconds
- **Hot Reload**: Instant (changes reflect immediately)

---

## 🎉 You're Ready!

Just run `start.bat` and enjoy exploring MoodTunes!

For detailed documentation, see `README.md`
For technical details, see `PROJECT_SUMMARY.md`
