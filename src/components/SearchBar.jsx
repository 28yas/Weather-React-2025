import '../styles/Search.css';

function SearchBar() {
   

    return (
        <div className="search-container">
            <form className="search-form">

                <input
                    type="text"
                    className="search-input"
                    placeholder="Rechercher une ville..."  
                />

                <button type="submit" className="search-button"> 🔍</button>

            </form>
        </div>
    );
}

export default SearchBar;