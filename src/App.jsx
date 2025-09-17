import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Settings from "./pages/Settings"
import { useLocalStorage } from "./hooks/useLocalStorage"
import { HomeworkContext } from "./contexts/contexts"

export default function App() {
    const [homeworkData, setHomeworkData] = useLocalStorage("homeworkData", [])

	return (
        <HomeworkContext value={[homeworkData, setHomeworkData]}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </BrowserRouter>
        </HomeworkContext>
	)
}
