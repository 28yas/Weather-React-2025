
import SearchBar from './SearchBar'; 
import '../styles/Header.css';


//pour date 
const updatedDate = new Date().toLocaleDateString('fr-FR');

export default function Header() {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-top">
                    <h1 className="header-title">🌞 Yasmine's Weather-up</h1>
                    <h3 className="header-date">Mis à jour le {updatedDate}</h3>
                </div>
                 
                <SearchBar />
                

            </div>
        </header>
    );
}
