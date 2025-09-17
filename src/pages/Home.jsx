import Header from "../components/Header"
import HomeworkList from "../components/HomeworkList"
import CreateHomeworkForm from "../components/CreateHomeworkForm"

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <h1>Homework Tracker</h1>
                <HomeworkList />
                <CreateHomeworkForm />
            </main>
        </>
    )
}