/* eslint-disable no-unused-vars */

import { useContext } from "react"
import { HomeworkContext } from "../contexts/contexts"

export default function CreateHomeworkForm() {
    const [homeworkData, setHomeworkData] = useContext(HomeworkContext)

    function addHomework(formData) {
        const uniqueKey = Date.now().toString()
        setHomeworkData((prev) => (
            [
                ...prev,
                {
                    id: [uniqueKey],
                    title: formData.get("title"),
                    desc: formData.get("desc"),
                    dueDate: formData.get("dueDate")
                }
            ]
        ))
    }

    return (
        <form className="create_homework_form" action={addHomework}>
            <input type="text" name="title" placeholder="Title" required />
            <textarea name="desc" placeholder="Description" required />
            <input type="date" name="dueDate" />
            <button type="submit">Create</button>
        </form>
    )
}