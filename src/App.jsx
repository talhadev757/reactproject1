import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Service from './components/Service/Service'
import Success from './components/Success/Success'
import Work from './components/Work/Work'
import Review from './components/Review/Review'
import WhyChoose from './components/WhyChoose/WhyChoose'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Success></Success>
      <Service></Service>
      <Work></Work>
      <WhyChoose></WhyChoose>
      <Review></Review>
      <Contact></Contact>
      <Footer></Footer>
    </>
  )
}

export default App
