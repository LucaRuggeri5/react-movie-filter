import { useState, useEffect } from 'react'

function MyMain() {

    const filmList = [
        { title: 'Inception', genre: 'Fantascienza' },
        { title: 'Il Padrino', genre: 'Thriller' },
        { title: 'Titanic', genre: 'Romantico' },
        { title: 'Batman', genre: 'Azione' },
        { title: 'Interstellar', genre: 'Fantascienza' },
        { title: 'Pulp Fiction', genre: 'Thriller' },
    ];


    const [movies] = useState(filmList);
    const [filteredMovies, setFilteredMovies] = useState([]);
    const [search] = useState("");
    const [select, setSelect] = useState("seleziona")

    useEffect(() => {
        if (select === "seleziona" || select === "") {
            setFilteredMovies(movies);
        } else {
            setFilteredMovies(
                movies.filter(movie => movie.genre === select)
            )
        }
    }, [search, movies, select]);

    return (
        <>
            <form>
                <label htmlFor="">Scegli un Genere:</label>
                <select name="genres" value={select} onChange={(e) => { setSelect(e.target.value) }}>
                    <option value="seleziona">Scegli opzione</option>
                    <option value="Fantascienza">Fantascienza</option>
                    <option value="Thriller">Thriller</option>
                    <option value="Romantico">Romantico</option>
                    <option value="Azione">Azione</option>
                </select>
            </form>
            <ul>
                {filteredMovies.map((movie, index) => (
                    <li
                        key={index}>{movie.title}
                    </li>
                ))}
            </ul>
        </>
    )

}
export default MyMain