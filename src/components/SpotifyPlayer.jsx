import React from 'react';

/**
 * Componente que muestra cada canción individualmente.
 * Recibe el objeto 'song' y la función 'setFavorite' desde el padre.
 */
export const SpotifyPlayer = ({ song, setFavorite }) => {
    
    // Extraemos los datos del objeto song
    const { id, url, favorite } = song;
    
    // Construimos la URL completa
    const urlSong = "https://open.spotify.com/embed/album/" + url;

    // Función auxiliar para manejar el click en la estrella
    const newFavorite = () => setFavorite(id);

    // Renderizado condicional: si es favorito muestra estrella rellena, si no, vacía.
    if (favorite) {
        return (
            <div className="d-flex my-5">
                <iframe 
                    src={urlSong} 
                    width="100%" 
                    height="80" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    title="Spotify Player"
                ></iframe>
                <button onClick={newFavorite} className="btn">
                    <i className="bi bi-star-fill"></i>
                </button>
            </div>
        )
    } else {
        return (
            <div className="d-flex my-5">
                <iframe 
                    src={urlSong} 
                    width="100%" 
                    height="80" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    title="Spotify Player"
                ></iframe>
                <button onClick={newFavorite} className="btn">
                    <i className="bi bi-star"></i>
                </button>
            </div>
        )
    }
}