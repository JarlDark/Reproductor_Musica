import React, { useRef, useState } from 'react';
import { SpotifyPlayer } from './SpotifyPlayer';
import { v4 as uuid } from 'uuid'; 

export const MyPlaylist = () => {
    
    const urlRef = useRef();
    const favoriteRef = useRef();

    const [mensaje, setMensaje] = useState('');

    const [playlist, setPlaylist] = useState([
        { id: uuid(), url: '33qkK1brpt6t8unIpeM20y', favorite: true },
        { id: uuid(), url: '0H6TddUF2M63ZSHGvhk5yy', favorite: true },
        { id: uuid(), url: '3fn4HfVz5dhmE0PG24rh6h', favorite: true },
        { id: uuid(), url: 'ODQyTVcDhK9wm0f6RaErWO', favorite: true }
    ]);

    const addSong = () => {
        const url = urlRef.current.value;
        const favorite = favoriteRef.current.checked;

        if (url.trim() === '') {
            setMensaje('Campos vacíos');
            setTimeout(() => {
                setMensaje('');
            }, 3000);
            return; 
        }

        setPlaylist((prevPlaylist) => {
            const newSong = {
                id: uuid(),
                url: url,
                favorite: favorite
            };
            return [...prevPlaylist, newSong];
        });
        
        urlRef.current.value = '';
    };

    const removeSong = () => {
        setPlaylist((prevPlaylist) => {
            return prevPlaylist.filter((song) => song.favorite === true);
        });
    };

    const setFavorite = (id) => {
        setPlaylist((prevPlaylist) => {
            const newPlaylist = [...prevPlaylist];
            const song = newPlaylist.find((song) => song.id === id);
            if (song) {
                song.favorite = !song.favorite;
            }
            return newPlaylist;
        });
    };

    return (
        <div className='container'>
            <h1 className='title text-center mt-5'>My favorite songs</h1>
            
            <div className='d-flex align-items-center'>
                <input 
                    ref={urlRef} 
                    type='text' 
                    className='form-control' 
                    placeholder='Ingrese el código del álbum aquí...'
                />
                
                <div className='form-check ms-2'>
                    <input 
                        ref={favoriteRef} 
                        className='form-check-input' 
                        type='checkbox' 
                    />
                    <label className='form-check-label'>
                        Favorite
                    </label>
                </div>

                <button onClick={addSong} className='btn btn-success ms-2'>
                    <i className="bi bi-plus-circle-fill"></i>
                </button>
                
                <button onClick={removeSong} className='btn btn-danger ms-2'>
                    <i className="bi bi-trash"></i>
                </button>
            </div>

            {}
            {mensaje && (
                <div className="alert alert-danger mt-2" role="alert">
                    {mensaje}
                </div>
            )}

            {}
            <div>
                {
                    playlist.map(song => (
                        <SpotifyPlayer 
                            key={song.id} 
                            song={song} 
                            setFavorite={setFavorite} 
                        />
                    ))
                }
            </div>
        </div>
    );
};