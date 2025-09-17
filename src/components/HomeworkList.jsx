import HomeworkListElement from "./HomeworkListElement"
import { HomeworkContext } from "../contexts/contexts"
import { useContext } from "react"

export default function HomeworkList() {
    const [homeworkData, setHomeworkData] = useContext(HomeworkContext)

    function homeworkElements() {
        return (
            homeworkData.map((homework) => (
                <HomeworkListElement
                    key={homework.id}
                    id={homework.id}
                    title={homework.title}
                    desc={homework.desc}
                    bgcolor={homework.bgcolor}
                    dueDate={homework.dueDate}
                />
            ))
        )
    }

    return (
        <div className="homework-list">
            {homeworkElements()}
        </div>
    )
}