import MainMini from "./MainMini.jsx"
export default function Main() {
    return (
        <>
            <main className="main">
                <form className="main-form">
                    <input className="input" placeholder="e.g. oregano"/>
                    <button className="first-button">+ Add ingredient</button>
                </form>
                <h1 className="ingred-head">Ingredients on hand:</h1>
                <ul className="ingre-list">
                    <li>Ckicken breasts</li>
                    <li>Most of the main spices</li>
                    <li>Olive oil</li>
                    <li>Heavy cream</li>
                    <li>Chicken broth</li>
                    <li>Parmesan cheese</li>
                    <li>Spinach</li>
                </ul>
                <MainMini />
            </main>
        </>
    )
}