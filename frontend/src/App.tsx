import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Login from './pages/authentication/Login';
import Registration from './pages/authentication/Registration';
import CalendarPage from './pages/calendar/CalendarPage';
import Home from './pages/home/Home';
import MoodDetailsPage from './pages/moods/MoodDetailsPage';
import MoodSummary from './pages/analytics/MoodSummary';

function App() {
	return (
		<>
			<Router>
				<Routes>
					<Route path="/home" element={<Home />} />
					<Route path="/calendar" element={<CalendarPage />} />
					<Route path="/moods" element={<MoodDetailsPage />} />
					<Route path="/auth/login" element={<Login />} />
					<Route path="/auth/register" element={<Registration />} />
					<Route path="/analytics" element={<MoodSummary />} />
					<Route path="*" element={<Home />} />
				</Routes>
			</Router>
		</>
	);
}

export default App;
