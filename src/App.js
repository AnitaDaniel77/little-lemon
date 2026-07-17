// Fragment used instead of a div — no wrapper element needed in the DOM
import Header from './Header'; // Little Lemon logo lives here
import Nav from './Nav'; // Site navigation links
import Main from './Main'; // Primary page content
import Footer from './Footer'; // Footer content

function App() {
  return (
    <> {/* Fragment replaces the non-semantic div */}
      <Header />
      <Nav />
      <Main />
      <Footer />
    </>
  );
}

export default App;