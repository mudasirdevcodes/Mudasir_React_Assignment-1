import React from 'react'
import './App.css'
const App = () => {
  return (
    
    <div className='profile-container'>
      <h1>Mudasir Abid</h1>
      <img className='profile-image' src={`${import.meta.env.BASE_URL}image.png`} alt="ProfileImage" />
      <p>Hi i am a Practice Web developer.I am currently a student of Saylani institution.
        I am a student of 5th Semester.I am pursuing my degree in Bs Computer Science.
        And we are currently working in react.
      </p>
      <h3 className='heading'>Skills</h3>
      <ul className='Skills-List'>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
      <footer className='footer'>Thanku for visiting my profile</footer>
    </div>
  )
}

export default App
