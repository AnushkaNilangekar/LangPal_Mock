# LangPal

LangPal is a **cross-platform language learning companion app** built with **React Native** and **Expo**. It allows users to track their language learning progress, connect with language partners, and earn Macaw Points through lessons and achievements. The app focuses on a **vibrant, theme-driven UI** with intuitive navigation and responsive layouts.

---

## Features

### Home
- Welcome dashboard with **feature cards** (Lessons, Roadmap, Macaw Points, Languages, Achievements)
- Quick access to **find a partner**
- Scrollable layout with responsive design

### Partner Search (Conversations)
- Browse potential language partners
- Support for **multiple native and learning languages**
- “Start Conversation” buttons for initiating chats

### Profile
- Display user **avatar, name, languages, stats, achievements, and badges**
- Stats cards for lessons completed, Macaw Points, and streaks
- Achievements and badges shown as **cards and pill-style indicators**
- Quick action feature cards for **Edit Profile, Settings, and Help**

### Theme
- Centralized **theme system** with colors, fonts, and design tokens
- Supports light and dark modes
- Colors used: Blue, Red, Green, Yellow, Cream, Black, White

---

## Technical Details

- **Frontend:** React Native + Expo
- **Navigation:** Expo Router with Bottom Tab Navigator
- **State & Layout:** React hooks, Flexbox with wrapping, ScrollView for scrollable content
- **Styling:** Theme-driven colors and typography
- **Assets:** Logo and avatars are managed locally and via URLs
- **Platform Support:** iOS, Android, Web

---

## Installation

1. Clone the repository:  
git clone https://github.com/yourusername/langpal.git  
cd langpal

2. Install dependencies:  
npm install

3. Start the Expo development server:  
npx expo start

4. Open in simulator, device, or web browser.

---

## Design Choices

- **Theme-first approach** ensures consistent colors and fonts across screens.  
- **ScrollView and flexWrap** used for responsive layouts.  
- **Pill-style indicators** and **cards** make stats, languages, badges, and achievements visually distinct.  
- Inspired by **Duolingo’s structured learning layout** for clean, intuitive navigation.

---

## Screenshots

<img src="https://github.com/user-attachments/assets/51d62429-f1f1-4011-92a7-49174cd4f652" width="200" />
<img src="https://github.com/user-attachments/assets/2c0b624b-d8b5-4248-b7aa-4cb0c404f1af" width="215" />
<img src="https://github.com/user-attachments/assets/10f32b5a-fd7f-40d1-ac3a-bef569817dce" width="180" />
<img src="https://github.com/user-attachments/assets/96ba3d17-3943-4a98-8c93-fab39639cca1" width="220" />

---

## License

MIT License © 2025
