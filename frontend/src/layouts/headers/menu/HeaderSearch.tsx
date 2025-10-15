import { useState } from "react";

/**
 * Composant HeaderSearch - Popup de recherche
 * @param {Object} props
 * @param {boolean} props.isSearch - Si la popup est ouverte
 * @param {function} props.setIsSearch - Fonction pour contrôler l'état d'ouverture
 */
const HeaderSearch = ({ isSearch, setIsSearch }: { isSearch: boolean; setIsSearch: (value: boolean) => void }) => {
  const [searchValue, setSearchValue] = useState("");

  /**
   * Gère le changement de valeur dans l'input
   * @param {React.ChangeEvent<HTMLInputElement>} event
   */
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  /**
   * Soumet le formulaire de recherche
   * @param {React.FormEvent} e
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchValue(''); // Réinitialise la recherche
    setIsSearch(false); // Ferme la popup
    // Ici vous pourrez ajouter la logique de recherche réelle
  };

  return (
    <>
      {/* Popup de recherche - Classes originales conservées */}
      <div className={`search__popup ${isSearch ? "search-opened" : ""}`}>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="search__wrapper">
                {/* Bouton de fermeture */}
                <div className="search__close">
                  <button 
                    onClick={() => setIsSearch(false)} 
                    type="button" 
                    className="search-close-btn"
                    aria-label="Fermer la recherche"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>

                {/* Formulaire de recherche */}
                <div className="search__form">
                  <form onSubmit={handleSubmit}>
                    <div className="search__input">
                      <input
                        className="search-input-field"
                        type="text"
                        placeholder="Rechercher un cours..."
                        value={searchValue}
                        onChange={handleSearchChange}
                        aria-label="Champ de recherche"
                      />
                      <span className="search-focus-border"></span>
                      <button type="submit" aria-label="Lancer la recherche">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M9.55 18.1C14.272 18.1 18.1 14.272 18.1 9.55C18.1 4.82797 14.272 1 9.55 1C4.82797 1 1 4.82797 1 9.55C1 14.272 4.82797 18.1 9.55 18.1Z" 
                            stroke="currentColor" strokeWidth="1.5" />
                          <path d="M19.0002 19.0002L17.2002 17.2002" 
                            stroke="currentcolor" strokeWidth="1.5" />
                        </svg>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay - disparaît quand la recherche est fermée */}
      <div 
        onClick={() => setIsSearch(false)} 
        className={`search-popup-overlay ${isSearch ? "search-popup-overlay-open" : ""}`}
        aria-hidden="true"
      />
    </>
  );
};

export default HeaderSearch;