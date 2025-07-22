# 💰 PayMe - Debt Management App

<div align="center">
  <img src="./assets/icon.png" alt="PayMe Logo" width="120" height="120">
  
  <p align="center">
    <strong>A modern debt management application built with React Native and Expo</strong>
  </p>

  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#contributing">Contributing</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
    <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
    <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  </p>
</div>

---

## 📱 About

PayMe is a comprehensive debt management application designed to help users track customer debts, payments, and financial relationships. Built with modern React Native technologies, it provides an intuitive interface for managing financial transactions and customer relationships.

## ✨ Features

### 👥 Customer Management

- ✅ Complete CRUD operations for customers
- ✅ Customer debt overview and history
- ✅ Individual customer detail pages
- 🔄 Customer search functionality (coming soon)

### 💳 Debt Management

- ✅ Create and manage customer debts
- ✅ Automatic debt calculation (debt - payments)
- ✅ Status tracking (pending/paid)
- ✅ Edit and delete debt records
- ✅ Date-based debt creation

### 💰 Payment Processing

- ✅ Record payments linked to specific debts
- ✅ Payment validation (cannot exceed debt amount)
- ✅ Payment history tracking
- ✅ Automatic debt status updates

### 📊 Analytics & Reports

- ✅ Debt statistics and summaries
- ✅ Customer financial overview
- ✅ Payment history analysis
- 🔄 Advanced filtering options (in development)

### 🎨 User Experience

- ✅ Modern, responsive UI with NativeWind
- ✅ Smooth animations with Reanimated
- ✅ Custom bottom sheet components
- ✅ Form validation with React Hook Form + Zod
- ✅ Optimistic updates with React Query

## 🛠 Tech Stack

### Core Technologies

- **[React Native](https://reactnative.dev/)** - Mobile app framework
- **[Expo](https://expo.dev/)** - Development platform and toolchain
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Expo Router](https://docs.expo.dev/router/introduction/)** - File-based routing

### State Management & Data

- **[React Query](https://tanstack.com/query/latest)** - Server state management
- **[Drizzle ORM](https://orm.drizzle.team/)** - Type-safe database ORM
- **[SQLite](https://www.sqlite.org/)** - Local database
- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[Zod](https://zod.dev/)** - Schema validation

### UI & Styling

- **[NativeWind](https://www.nativewind.dev/)** - Tailwind CSS for React Native
- **[React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)** - Animations
- **[FlashList](https://shopify.github.io/flash-list/)** - High-performance lists
- **[React Native SVG](https://github.com/software-mansion/react-native-svg)** - SVG support

### Development Tools

- **[Biome](https://biomejs.dev/)** - Linting and formatting
- **[Drizzle Kit](https://orm.drizzle.team/kit-docs/overview)** - Database migrations
- **[Drizzle Studio](https://orm.drizzle.team/drizzle-studio/overview)** - Database GUI

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/payme.git
   cd payme
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up the database**

   ```bash
   npx drizzle-kit generate
   npx drizzle-kit migrate
   ```

4. **Start the development server**

   ```bash
   npm start
   ```

5. **Run on your preferred platform**

   ```bash
   # Android
   npm run android

   # iOS
   npm run ios

   # Web
   npm run web
   ```

### Database Management

View and manage your database with Drizzle Studio:

```bash
npx drizzle-kit studio
```

## 📁 Project Structure

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation screens
│   ├── customer/          # Customer-related screens
│   ├── sale/              # Sale/debt-related screens
│   └── _layout.tsx        # Root layout
├── features/              # Feature-based modules
│   ├── customers/         # Customer management
│   ├── debts/            # Debt management
│   └── payments/         # Payment processing
├── infra/                # Infrastructure layer
│   └── database/         # Database schemas and config
├── services/             # Business logic services
├── shared/               # Shared utilities and components
│   ├── components/       # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   └── utils/           # Utility functions
└── types/               # TypeScript type definitions
```

## 🎯 Key Features Implementation

### Database Schema

The app uses a relational database structure with three main entities:

- **Customers**: Store customer information
- **Debts**: Track customer debts/sales
- **Payments**: Record payments against debts

### State Management

- **React Query** for server state, caching, and synchronization
- **React Hook Form** for form state management
- **Zustand** for client-side state (if needed)

### Form Validation

All forms use **Zod schemas** with **React Hook Form** for type-safe validation:

```typescript
const customerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional(),
});
```

### Currency Handling

Custom currency input component with proper formatting:

- Real-time currency formatting
- Numeric input validation
- Brazilian Real (BRL) formatting

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📱 Screenshots

<!-- Add screenshots here -->

_Screenshots coming soon..._

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style (enforced by Biome)
- Write TypeScript with proper typing
- Add tests for new features
- Update documentation as needed
- Use conventional commit messages

## 📋 Roadmap

- [ ] Advanced filtering and search
- [ ] Data export functionality
- [ ] Push notifications for payment reminders
- [ ] Multi-currency support
- [ ] Backup and sync features
- [ ] Web dashboard
- [ ] API integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [Expo team](https://expo.dev/) for the amazing development platform
- [Drizzle team](https://orm.drizzle.team/) for the excellent ORM
- [TanStack](https://tanstack.com/) for React Query
- All contributors and the open-source community

---

<div align="center">
  <p>Made with ❤️ and React Native</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
