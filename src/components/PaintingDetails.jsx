// import "./PaintingDetails.css"
// import painting1 from "../images/painting1.jpg"
// import erawat from "../images/erawat.jpg"
// import painting2 from "../images/painting3.jpg"
// import painting3 from "../images/painting4.jpg"
// import { useParams } from "react-router-dom"
// import { useEffect, useState } from "react"

// const PaintingDetails = () => {

//     const { id } = useParams();

//     const [painting, setPainting] = useState({})
//     const [paintingIndex, setPaintingIndex] = useState(0);

//     const paintings = [
//         {
//             title: "Life Journey",
//             series: "Human Emotions",
//             story: "This painting captures the phases of human life, from childhood innocence to wisdom in old age, symbolizing the eternal journey of existence.",
//             year: 2021,
//             price: "₹21,50,000",
//             size: "36in x 48in",
//             material: "Acrylic on Canvas",
//             images: [painting1, painting1, painting1],
//             id: 1
//         },
//         {
//             title: "Harmony of Nature",
//             series: "Nature & Flow",
//             story: "Depicts the bond between humanity and nature, reflecting balance, peace, and the unseen connection of life with the environment.",
//             year: 2022,
//             price: "₹32,00,000",
//             size: "40in x 60in",
//             material: "Oil on Canvas",
//             images: [erawat, painting1, painting1],
//             id: 2
//         },
//         {
//             title: "The Silent Flow",
//             series: "Nature & Flow",
//             story: "A reflection of rivers and emotions, flowing endlessly yet silently, connecting the soul with calmness.",
//             year: 2022,
//             price: "₹41,80,000",
//             size: "30in x 40in",
//             material: "Watercolor on Paper",
//             images: [painting2, painting1, painting1],
//             id: 3
//         },
//         {
//             title: "Dance of Colors",
//             series: "Abstract Life",
//             story: "An abstract representation of human emotions where colors blend and fight, symbolizing life’s contradictions.",
//             year: 2022,
//             price: "₹22,50,000",
//             size: "50in x 50in",
//             material: "Abstract Mixed Media on Canvas",
//             images: [painting3, painting1, painting1],
//             id: 4
//         },
//         {
//             title: "Eternal Bond",
//             series: "Abstract Life",
//             story: "Explores the timeless connection between the human spirit and the universe.",
//             year: 2022,
//             price: "₹42,20,000",
//             size: "42in x 42in",
//             material: "Acrylic & Gold Leaf on Canvas",
//             images: [painting3, painting1, painting1],
//             id: 5
//         },
//     ];


//     useEffect(() => {
//         console.log(id)
//         const painting_ = paintings.find(p => p.id == id);
//         setPainting(painting_)
//     }, [id])



//     return (<>
//         <div className="detailDiv">
//             <div className="paintingDiv">
//                 <div className="painting_full" style={{ backgroundImage: `url(${painting.images && painting?.images[paintingIndex]})` }}></div>
//                 <div className="image_option">
//                     {painting?.images?.map((ele, index) => {
//                         return (<div className={index==paintingIndex?"small-image-box-active":"small-image-box"} style={{ backgroundImage: `url(${ele})` }}
//                                 onClick={(e)=>{
//                                     setPaintingIndex(index)
//                                 }}
//                         >
//                         </div>)
//                     })}
//                 </div>
//             </div>
//             <div className="painting_about"></div>
//         </div>
//     </>)
// }

// export default PaintingDetails

import "./PaintingDetails.css"
import painting1 from "../images/painting1.jpg"
import erawat from "../images/erawat.jpg"
import painting2 from "../images/painting3.jpg"
import painting3 from "../images/painting4.jpg"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

const PaintingDetails = () => {
    const { id } = useParams();

    const [painting, setPainting] = useState({})
    const [paintingIndex, setPaintingIndex] = useState(0);
    const [scrollY, setScrollY] = useState(0);

    const paintings = [
        {
            title: "Life Journey",
            series: "Human Emotions",
            story: "This painting captures the phases of human life, from childhood innocence to wisdom in old age, symbolizing the eternal journey of existence.",
            year: 2021,
            price: "₹21,50,000",
            size: "36in x 48in",
            material: "Acrylic on Canvas",
            images: [painting1, painting1, painting1],
            id: 1
        },
        {
            title: "Harmony of Nature",
            series: "Nature & Flow",
            story: "Depicts the bond between humanity and nature, reflecting balance, peace, and the unseen connection of life with the environment.",
            year: 2022,
            price: "₹32,00,000",
            size: "40in x 60in",
            material: "Oil on Canvas",
            images: [erawat, painting1, painting1],
            id: 2
        },
        {
            title: "The Silent Flow",
            series: "Nature & Flow",
            story: "A reflection of rivers and emotions, flowing endlessly yet silently, connecting the soul with calmness.",
            year: 2022,
            price: "₹41,80,000",
            size: "30in x 40in",
            material: "Watercolor on Paper",
            images: [painting2, painting1, painting1],
            id: 3
        },
        {
            title: "Dance of Colors",
            series: "Abstract Life",
            story: "An abstract representation of human emotions where colors blend and fight, symbolizing life’s contradictions.",
            year: 2022,
            price: "₹22,50,000",
            size: "50in x 50in",
            material: "Abstract Mixed Media on Canvas",
            images: [painting3, painting1, painting1],
            id: 4
        },
        {
            title: "Eternal Bond",
            series: "Abstract Life",
            story: "Explores the timeless connection between the human spirit and the universe.",
            year: 2022,
            price: "₹42,20,000",
            size: "42in x 42in",
            material: "Acrylic & Gold Leaf on Canvas",
            images: [painting3, painting1, painting1],
            id: 5
        },
    ];

    useEffect(() => {
        const painting_ = paintings.find(p => p.id == id);
        setPainting(painting_)
    }, [id]);

    // 👇 Scroll handler for animation
    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <div className="detailPainting">
                <h1>One Of its kind</h1>
                {/* <p>“Art enables us to find ourselves and lose ourselves at the same time.” <span>— Anjaan Vivek</span></p> */}
                <div className="detailDiv">
                    <div className="paintingDiv">
                        <div className="painting_full" style={{ backgroundImage: `url(${painting.images && painting?.images[paintingIndex]})` }}></div>
                        <div className="image_option">
                            {painting?.images?.map((ele, index) => {
                                return (
                                    <div
                                        key={index}
                                        className={index === paintingIndex ? "small-image-box-active" : "small-image-box"}
                                        style={{ backgroundImage: `url(${ele})` }}
                                        onClick={() => setPaintingIndex(index)}
                                    >
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div
                        className="painting_about"
                        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
                    >
                        <h2>{painting?.title}</h2>
                        <p><b>Series:</b> {painting?.series}</p>
                        <p><b>Year:</b> {painting?.year}</p>
                        <p><b>Price:</b> {painting?.price}</p>
                        <p><b>Size:</b> {painting?.size}</p>
                        <p><b>Material:</b> {painting?.material}</p>
                        <p>{painting?.story}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaintingDetails;