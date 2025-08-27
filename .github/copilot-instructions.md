# GitHub Copilot Instructions - RBMI Charity Donation Platform

## Project Overview
This is a charity donation platform for RBMI (Rural Basic Medical Infrastructure) charity that allows users to donate various items and money while showcasing the charity's impact and achievements.

## Technology Stack
- **Frontend**: React.js with functional components and hooks
- **Backend**: JSON Server for REST API simulation
- **Database**: db.json file for data persistence
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React icons
- **State Management**: React useState and useEffect hooks

## Project Structure
```
rbmi-charity-platform/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── Donation/
│   │   │   ├── DonationForm.jsx
│   │   │   ├── DonationList.jsx
│   │   │   └── DonationCard.jsx
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Navigation.jsx
│   │   └── Showcase/
│   │       ├── ImpactStats.jsx
│   │       ├── SuccessStories.jsx
│   │       └── Gallery.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Donate.jsx
│   │   ├── Donations.jsx
│   │   └── About.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── auth.js
│   ├── utils/
│   │   └── helpers.js
│   └── App.jsx
├── db.json
├── package.json
└── README.md
```

## Donation Types Supported
1. **Money** - Monetary donations with amount tracking
2. **Blood** - Blood donation records with blood type
3. **Clothes** - Clothing donations with category and condition
4. **Medicines** - Medicine donations with type and expiry tracking
5. **Food** - Food donations with type and quantity

## Key Features to Implement
### Authentication System
- User registration with validation
- Login/logout functionality
- Protected routes for donation features
- User session management

### Donation Management
- Multi-type donation form with dynamic fields
- Donation history and tracking
- Public donation feed (anonymized)
- Donation statistics and analytics

### Showcase Features
- Impact statistics dashboard
- Success stories and testimonials
- Photo gallery of charity work
- Achievement highlights

## Database Schema (db.json)
```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "password": "hashed_password",
      "phone": "+91-9876543210",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "donations": [
    {
      "id": 1,
      "userId": 1,
      "type": "money|blood|clothes|medicines|food",
      "amount": 1000,
      "description": "Donation description",
      "isAnonymous": false,
      "createdAt": "2024-01-01T00:00:00Z",
      "metadata": {
        // Type-specific fields
        "bloodType": "O+", // for blood donations
        "clothingCategory": "winter", // for clothes
        "medicineType": "tablets", // for medicines
        "foodType": "grains" // for food
      }
    }
  ],
  "stories": [
    {
      "id": 1,
      "title": "Success Story Title",
      "description": "Story content",
      "image": "image_url",
      "date": "2024-01-01T00:00:00Z"
    }
  ],
  "stats": {
    "totalDonations": 50000,
    "donorsCount": 1250,
    "beneficiariesHelped": 5000,
    "projectsCompleted": 15
  }
}
```

## Coding Guidelines

### React Components
- Use functional components with hooks
- Implement proper prop validation
- Follow component composition patterns
- Use descriptive component and variable names
- Implement error boundaries for robust error handling

### State Management
- Use useState for local component state
- Use useEffect for side effects and API calls
- Implement loading and error states
- Use context for global state when needed

### API Integration
- Create service functions for API calls
- Implement proper error handling
- Use async/await for API operations
- Handle loading states appropriately

### Styling Guidelines
- Use Tailwind CSS utility classes
- Implement responsive design (mobile-first)
- Use consistent color scheme:
  - Primary: Blue (blue-600, blue-700)
  - Secondary: Green (green-500, green-600)
  - Accent: Red for hearts/charity (red-500)
  - Success: Green (green-500)
  - Error: Red (red-500)
  - Warning: Yellow (yellow-500)

### Form Handling
- Implement proper form validation
- Use controlled components
- Provide user feedback for form submission
- Handle form reset after successful submission

## API Endpoints (JSON Server)
```
GET    /users           - Get all users
POST   /users           - Create new user
GET    /users/:id       - Get specific user

GET    /donations       - Get all donations
POST   /donations       - Create new donation
GET    /donations/:id   - Get specific donation

GET    /stories         - Get success stories
POST   /stories         - Create new story

GET    /stats           - Get impact statistics
```

## Security Considerations
- Implement input validation and sanitization
- Use environment variables for sensitive data
- Implement rate limiting for API calls
- Hash passwords before storing
- Sanitize user inputs to prevent XSS

## Performance Optimization
- Implement lazy loading for components
- Use React.memo for expensive components
- Optimize re-renders with useCallback and useMemo
- Implement pagination for donation lists
- Compress images and assets

## Accessibility Guidelines
- Use semantic HTML elements
- Implement proper ARIA labels
- Ensure keyboard navigation support
- Maintain proper color contrast ratios
- Provide alt texts for images

## Testing Considerations
- Write unit tests for utility functions
- Test API integration with mock data
- Implement integration tests for user flows
- Test form validation and error handling

## Deployment Instructions
1. Build the React application
2. Set up JSON Server on hosting platform
3. Configure environment variables
4. Test all functionality in production environment

## Common Patterns to Follow

### API Service Pattern
```javascript
export const donationService = {
  async createDonation(donationData) {
    // Implementation
  },
  async getDonations(filters = {}) {
    // Implementation
  }
};
```

### Custom Hooks Pattern
```javascript
export const useDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  // Implementation
  return { donations, loading, refreshDonations };
};
```

### Error Handling Pattern
```javascript
try {
  setLoading(true);
  const result = await api.call();
  // Handle success
} catch (error) {
  setError(error.message);
} finally {
  setLoading(false);
}
```

## Code Review Checklist
- [ ] Component follows single responsibility principle
- [ ] Proper error handling implemented
- [ ] Loading states handled appropriately
- [ ] Responsive design implemented
- [ ] Accessibility considerations met
- [ ] Code is properly commented
- [ ] No console.logs in production code
- [ ] Props are properly validated

## Environment Setup
```bash
# Install dependencies
npm install react react-dom lucide-react tailwindcss

# Install development dependencies
npm install -D json-server concurrently

# Start development servers
npm run dev  # Starts both React and JSON Server
```

Remember to always prioritize user experience, maintain clean code structure, and implement proper error handling throughout the application.