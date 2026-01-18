# OPEX Performance Excellence

A professional business performance management application with secure authentication and custom splash screen experience.

## Project Description

OPEX (Omnex Performance Excellence) is a comprehensive mobile application designed for enterprise performance management. The app features a polished authentication system with a custom splash screen, providing users with a professional and secure entry point to track excellence metrics, manage operations, and drive organizational performance.

## Style Guide

### Design Principles
- **Professional & Corporate**: Clean, business-focused interface with emphasis on reliability
- **Trust & Security**: Visual elements that convey security and professional standards
- **Modern Simplicity**: Minimalist design with clear hierarchy and intuitive interactions
- **Brand Consistency**: Strong brand identity through consistent use of OPEX colors and logo

### Typography
- **Headers**: Bold, uppercase tracking for brand emphasis
- **Body Text**: Clean, readable sans-serif fonts
- **Input Fields**: Clear placeholder text with appropriate sizing

### Spacing & Layout
- **Padding**: Generous padding (p-4, p-6) for comfortable touch targets
- **Margins**: Consistent margins (m-4) for visual rhythm
- **Border Radius**: Rounded-full for input fields and buttons, creating a modern, friendly feel
- **Gaps**: gap-4 between form elements for clear separation

## Theme and Color Scheme

### Brand Colors
- **Primary**: #17a2b8 (Teal/Cyan) - Main brand color, trust and professionalism
- **Secondary**: #138496 (Dark Teal) - Depth and gradient support
- **Accent**: #0d7a8a (Deep Teal) - Call-to-action buttons
- **Background**: #17a2b8 to #138496 gradient - Immersive brand experience
- **Surface**: White with transparency (white/20) - Subtle, elegant form elements
- **Text**: #FFFFFF (White) - High contrast on teal background
- **Text Secondary**: rgba(255, 255, 255, 0.7) - Placeholder text with reduced opacity

### Theme Style
- **Style**: Corporate Professional
- **Mood**: Trustworthy, Efficient, Excellence-Focused
- **Visual Weight**: Medium - balanced between minimalism and brand presence

### UI Components
- **Input Fields**: Semi-transparent white backgrounds with rounded-full borders
- **Buttons**: Solid accent color with rounded-full shape and shadow
- **Icons**: White lucide icons for clarity
- **Logo**: Custom OPEX logo with circular elements and bold typography

## Features

### Authentication System
- **Custom Splash Screen**: Animated 3-second splash with OPEX branding
- **Smooth Transitions**: Fade and scale animations for professional feel
- **Login Form**: Username and password inputs with icon indicators
- **Forgot Password**: Easy access to password recovery
- **Mock Authentication**: Frontend-only login simulation

### User Experience
- **Animated Splash**: Spring animation with fade effects
- **Touch Feedback**: Active opacity on interactive elements
- **Input Icons**: Visual indicators for username and password fields
- **Responsive Design**: Optimized for various mobile screen sizes
- **Status Bar**: Themed status bar matching brand colors

### Visual Design
- **Gradient Background**: Smooth teal gradient creating depth
- **Transparent Inputs**: Modern glass-morphism style input fields
- **Brand Logo**: Prominent OPEX logo with tagline
- **Professional Typography**: Clean, readable text with proper hierarchy

## Technologies Used

- **React Native**: Cross-platform mobile development framework
- **Expo Router**: File-based routing for navigation
- **NativeWind**: Tailwind CSS for React Native styling
- **Lucide React Native**: Icon library for UI elements
- **React Native Linear Gradient**: Gradient backgrounds for visual depth
- **TypeScript**: Type-safe development

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd opex-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - **iOS**: Press `i` or run `npm run ios`
   - **Android**: Press `a` or run `npm run android`
   - **Web**: Press `w` or run `npm run web`

## Usage Instructions

### First Launch
1. When you first open the app, you'll see the OPEX splash screen with animated logo
2. The splash screen displays for 3 seconds with smooth fade and scale animations
3. After the splash, you'll be automatically taken to the login screen

### Login Process
1. **Enter Username**: Tap the username field and enter your credentials
2. **Enter Password**: Tap the password field and enter your secure password
3. **Submit**: Press the "SUBMIT" button to authenticate (currently mock functionality)
4. **Forgot Password**: If needed, tap "Forgot Password?" for recovery options

### Navigation
- The app uses a clean, single-screen login experience
- Status bar is themed to match the brand colors
- All interactions provide visual feedback through opacity changes

## Development Notes

- **Mock Data**: Login functionality uses placeholder logic for demonstration
- **No Backend**: This is a frontend-only implementation
- **Extensible**: Ready for backend integration when authentication services are available
- **Responsive**: Adapts to different screen sizes and orientations

## Future Enhancements

- Integration with authentication services
- Dashboard screen after successful login
- Password recovery flow
- Biometric authentication support
- Remember me functionality
- Multi-language support

---

**OPEX - Omnex Performance Excellence**  
*Driving organizational excellence through performance management*
```