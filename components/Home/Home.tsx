import React from 'react'
import Hero from './Hero/Hero'
import About from '../About/About'
import Services from '../Services/Services'
import Skills from '../Skills/Skills'
import Projects from '../Projects/Projects'
import Experiences from '../Experiences/Experiences'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'

const Home = () => {
  return (
    <div className='overflow-hidden scroll-smooth'>
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="services"><Services /></section>
      <section id="skills"><Skills /></section>
      <section id="projects"><Projects /></section>
      <section id="experiences"><Experiences /></section>
      <section id="contact"><Contact /></section>
      <Footer />
    </div>
  )
}

export default Home
