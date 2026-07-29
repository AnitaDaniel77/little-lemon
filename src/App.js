import './App.css';
import Header from './Header'; // Little Lemon logo lives here
import Nav from './Nav'; // Site navigation links
import Main from './Main'; // Primary page content
import Footer from './Footer'; // Footer content

function App() {
  return (
    <>
      <Nav />
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;