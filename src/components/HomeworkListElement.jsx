import { HomeworkContext } from "../contexts/contexts"
import { useContext } from "react"

export default function HomeworkListElement(props) {
    const [homeworkData, setHomeworkData] = useContext(HomeworkContext)
    
    function removeSelf() {
        setHomeworkData(prev => (
            prev.filter(homework => !(
                homework.id === props.id
            ))
        ))
    }

    return (
        <article>
            <h2>{props.title}</h2>
            <p>{props.desc}</p>
            <p>Due: {props.dueDate}</p>
            <button onClick={removeSelf}>Remove</button>
        </article>
    )
}