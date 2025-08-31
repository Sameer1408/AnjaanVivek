import react from "react"
import './FirstLoadingPage.css'
import artistImage from  "../images/artist_photo1-removebg-preview.png" 
import { useNavigate } from "react-router-dom"

const FirstLoadingPage = ()=>{

    let history = useNavigate() 

    return (<>
        <div className="backgroundPainging">
        </div>
        <div className="backgroundPaingingDiv">
            <h1>Experience the Artistry of Anjaan Vivek </h1>
            <h4>— Where Creativity Becomes Legacy.</h4>
            <div className="artistImage1"></div>
            <button className="btn btn-lg btn-outline-success loadingPageContinueButton" onClick={()=>{
                history("/home")
            }}>Continue</button>
        </div>
    </>)
}

export default FirstLoadingPage