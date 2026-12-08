import Navbar from "./components/Navbar.jsx"
import Main from "./components/Main.jsx"
import Suggested from "./components/Suggested.jsx"


/**
 * Challenge: Build the Header component in a separate file
 * and render it here in the App component
 */

export default function App() {
  return (
      <>
        <Navbar />
        <Main />
        <Suggested />
      </>
  )
}
