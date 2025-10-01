import { useState, useEffect } from 'react'

function MyMain() {

    const filmList = ['inception', 'shutter island', 'island dom'];


    const [tasks] = useState(filmList);
    const [filteredTasks, setFilteredTasks] = useState(filmList);
    const [search, setSearch] = useState("");

    useEffect(() => {
        setFilteredTasks(
            tasks.filter(task => {
                return task.toLowerCase().includes(search.toLowerCase().trim())
            })
        );
    }, [search, tasks]);

    return (
        <>
            <ul>
                {filteredTasks.map((task, index) => (
                    <li
                        key={index}>{task}
                    </li>
                ))}
            </ul>

            <input type="text"
                placeholder='Cerca'
                value={search}
                onChange={(e) => { setSearch(e.target.value) }}
            />
        </>
    )

}
export default MyMain