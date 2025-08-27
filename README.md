# RBMI Charity Donation Platform

A modern, responsive web application for the Rural Basic Medical Infrastructure (RBMI) Charity platform that enables donations of money, blood, clothes, medicines, and food to help rural communities.

## Features

### 🎯 Core Functionality
- **Multi-type Donations**: Support for money, blood, clothes, medicines, and food donations
- **User Authentication**: Secure login and registration system
- **Donation Tracking**: Users can view their donation history and community impact
- **Anonymous Donations**: Option to donate anonymously
- **Real-time Stats**: Live impact statistics and community metrics

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **Success Stories**: Showcase of community impact and success stories
- **Photo Gallery**: Visual documentation of the charity's work
- **Impact Visualization**: Clear display of how donations make a difference

### 🔧 Technical Features
- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing for smooth navigation
- **JSON Server**: Mock backend for development and demonstration
- **Axios**: HTTP client for API communication
- **Lucide React**: Beautiful, consistent icons
- **Tailwind CSS**: Utility-first CSS framework for styling

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rbmi-charity-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   This command starts both the React development server and the JSON server concurrently.

4. **Access the application**
   - Frontend: http://localhost:3000
   - API/Backend: http://localhost:3001

### Default Users
For testing purposes, the application comes with pre-configured users:

**User 1:**
- Email: john@example.com
- Password: password123

**User 2:**
- Email: jane@example.com  
- Password: password456

## Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   ├── Donation/
│   │   ├── DonationForm.jsx
│   │   ├── DonationCard.jsx
│   │   └── DonationList.jsx
│   ├── Layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── Showcase/
│       ├── ImpactStats.jsx
│       ├── SuccessStories.jsx
│       └── Gallery.jsx
├── pages/
│   ├── Home.jsx
│   ├── Donate.jsx
│   ├── Donations.jsx
│   └── About.jsx
├── services/
│   ├── api.js
│   └── auth.js
├── utils/
│   └── helpers.js
├── App.jsx
├── main.jsx
└── index.css
```

## API Endpoints

The JSON server provides the following endpoints:

- `GET /users` - Get all users
- `POST /users` - Create a new user
- `GET /donations` - Get all donations (with filtering support)
- `POST /donations` - Create a new donation
- `GET /stories` - Get success stories
- `GET /stats` - Get platform statistics

## Available Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run client` - Start only the React development server
- `npm run server` - Start only the JSON server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build

## Donation Types

The platform supports five types of donations:

1. **💰 Money**: Financial contributions for medical equipment and infrastructure
2. **🩸 Blood**: Blood donations to save lives in rural areas
3. **👕 Clothes**: Clothing items for families in need
4. **💊 Medicines**: Medical supplies and pharmaceutical donations
5. **🍽️ Food**: Food packages and nutritional support

## Key Features Explained

### Authentication System
- Secure user registration and login
- Password validation and encryption simulation
- Persistent login state using localStorage
- User-specific donation tracking

### Donation Management
- Type-specific donation forms with validation
- Metadata collection for different donation types
- Anonymous donation options
- Real-time donation listing and filtering

### Impact Tracking
- Community-wide impact statistics
- Individual user donation history
- Success story showcases
- Photo gallery of charity work

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Accessible navigation and forms
- Touch-friendly interactions

## Customization

### Styling
The application uses Tailwind CSS with a custom color palette:
- Primary: Blue shades for main UI elements
- Charity: Red shades for donation-related elements
- Additional semantic colors for different contexts

### Data
Modify `db.json` to customize:
- Initial user accounts
- Sample donations
- Success stories
- Platform statistics

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Security Note

This is a demonstration application using JSON Server for the backend. In a production environment, you would need:
- Proper backend authentication with JWT or session management
- Password hashing and secure storage
- HTTPS encryption
- Input validation and sanitization
- Rate limiting and security headers

## License

This project is created for educational and demonstration purposes. Please ensure you have proper licensing for any commercial use.

## Support

For questions or support, please contact:
- Email: contact@rbmicharity.org
- Phone: +91-9876543210

---

**RBMI Charity** - Transforming lives through rural healthcare accessibility.
