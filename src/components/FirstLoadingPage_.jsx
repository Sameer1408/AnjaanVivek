import "./FirstLoadingPage_.css"
import { useNavigate } from "react-router-dom"
import artistImage from "../images/artist_photo1-removebg-preview.png"

const FirstLoadingPage_ = () => {
    let history = useNavigate()

    return (
        <>
            <div className="backgroundPainging">
                <div className="left_div_backgroundPainging">
                    <h1>Experience the Artistry of Anjaan Vivek </h1>
                    <h4>— Where Creativity Becomes Legacy.</h4>
                    <button className="btn btn-lg btn-outline-success loadingPageContinueButton_" onClick={() => {
                        history("/home")
                    }}>Continue</button>
                </div>
                <div className="right_div_backgroundPainging">
                    <div className="artist_photo"></div>
                </div>
            </div>

            {/* <div className="MbackgroundPainging">
                <div className="Mleft_div_backgroundPainging">
                    <h1>Experience the Artistry of Anjaan Vivek </h1>
                    <h4>— Where Creativity Becomes Legacy.</h4>
                </div>
                <div className="Mright_div_backgroundPainging">
                    <div className="Martist_photo"></div>
                    
                    
                    <button className="btn btn-lg btn-outline-success MloadingPageContinueButton" onClick={() => {
                        history("/home")
                    }}>Continue</button>
                </div>
            </div> */}


        </>
    )
}

export default FirstLoadingPage_