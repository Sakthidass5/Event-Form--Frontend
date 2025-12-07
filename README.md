Install dependencies: npm install

Start the development server: npm start

Responsive UI

Folder Structure:
my-app/
├── node_modules/
├── package-lock.json
├── public/
│   └── index.html
├── src/
│   ├── index.js              # Entry point, wraps App with Redux Provider
│   ├── index.css             # Tailwind base styles
│   ├── App.js                # Main app layout + routing
│   ├── App.test.js           
│   ├── reportWebVitals.js    
│   ├── setupTests.js         
│   ├── ReduxStore/
│   │   └── MainStore.js      # Redux Toolkit store setup
│   ├── services/
│   │   └── api.js            # RTK Query API slice
│   ├── pages/
│   │   ├── CreateEventPage.jsx
│   │   └── EventsListPage.jsx
│   ├── components/
│   │   ├── EditEventModal.jsx
│   │   ├── EventForm.js
│   │   └── Navbar.js
├── tailwind.config.js        # Tailwind config at root ✅
├── package.json
