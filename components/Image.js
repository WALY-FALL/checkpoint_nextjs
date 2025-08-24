import React from 'react'
//import photo from "photo.png"

const Image = () => {
  return (
    <div className='div-container-image'>
        <div className='div-image'>
            <h1 className='h1pwf'>PAPA WALY FALL</h1>
            <h2>Ingénieur de conception des télécommunications</h2>
            <h2>Développeur web Fulstack</h2>
            <h2>Professeur de mathématiques</h2>
            <h2>Professeur de physique chimie</h2>
            <h2>Professeur d'informatique</h2>
        </div>
        <img src="/photo.png" className='photo'/>
    </div>
  )
}

export default Image