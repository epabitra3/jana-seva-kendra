# Jana Seva Kendra - Digital Service Solutions Portal

A modern, responsive React.js web application for Jana Seva Kendra, providing comprehensive digital service solutions.

## Features

- **Home Page**: Welcome section with service previews and key features
- **About Page**: Information about Jana Seva Kendra's mission and values
- **Services Page**: Complete listing of all available services with category filtering
- **Service Detail Pages**: Individual pages for each service showing:
  - Required documents
  - Service process
  - Benefits
  - Timeline and fees
- **Contact Page**: Contact form and information

## Technology Stack

- **React 18.2.0**: Modern React with hooks
- **React Router DOM 6.20.0**: Client-side routing
- **CSS3**: Modern styling with gradients and animations
- **Responsive Design**: Mobile-first approach

## Project Structure

```
jana-seva-kendra/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Navigation.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Services.js
│   │   ├── Services.css
│   │   ├── ServiceDetail.js
│   │   ├── ServiceDetail.css
│   │   ├── Contact.js
│   │   └── Contact.css
│   ├── config/
│   │   └── services.js          # Centralized services configuration
│   ├── constants/
│   │   └── index.js             # Application constants
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deploy to GitHub Pages

This project is pre-configured for GitHub Pages using `gh-pages`.

1. Initialize git and create a GitHub repository (if not done yet):
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

2. Deploy:
```bash
npm run deploy
```

3. In GitHub repository settings:
- Go to **Settings -> Pages**
- Under **Build and deployment**, choose **Deploy from a branch**
- Select branch **gh-pages** and folder **/(root)**

4. Your site URL will be:
`https://<your-username>.github.io/<your-repo>/`

## Key Features

### Centralized Configuration
- All services are defined in `src/config/services.js`
- Application constants in `src/constants/index.js`
- No hardcoded values in components

### Error Handling
- Service not found handling
- Form validation with user-friendly error messages
- Graceful error states throughout the application

### Responsive Design
- Mobile-first approach
- Works seamlessly on all device sizes
- Touch-friendly interface

### Best Practices
- Clean, maintainable code structure
- Reusable components
- Semantic HTML
- Accessibility considerations
- Performance optimized

## Available Services

The application includes the following service categories:

- **GST Services**: Registration, Returns, Cancellation
- **Recharge**: Mobile, DTH, Data Card, Landline, Broadband
- **Insurance**: Life, Health, General
- **Tickets**: Train, Air, Bus
- **Tax Services**: Income Tax Return
- **Documents**: PAN Card, Voter ID, Passport
- **Utilities**: Electricity Bill Payment
- **Financial**: Money Transfer, AEPS
- **Other**: Digital Signature

## Customization

### Adding New Services

Edit `src/config/services.js` and add a new service object:

```javascript
new_service: {
  id: 'new_service',
  title: 'New Service',
  category: 'Category Name',
  description: 'Service description',
  icon: '🔧',
  documents: ['Document 1', 'Document 2'],
  information: {
    process: ['Step 1', 'Step 2'],
    benefits: ['Benefit 1', 'Benefit 2'],
    timeline: 'X days',
    fees: 'Pricing info',
  },
}
```

### Modifying Constants

Update values in `src/constants/index.js` to change:
- Company information
- Contact details
- Social media links
- Error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Jana Seva Kendra.

## Contact

For any queries or support, please contact:
- **Helpline**: +91-7008605338
- **Email**: info@janasevakendra.in
- **Address**: Gadagadia Chhak, Balasore, Odisha, Pin-756003

