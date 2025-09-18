import Header from "../components/Header"
import HomeworkList from "../components/HomeworkList"
import CreateHomeworkForm from "../components/CreateHomeworkForm"

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <div className="app-container">
                    <HomeworkList />
                    <CreateHomeworkForm />
                </div>
            </main>
        </>
    )
}