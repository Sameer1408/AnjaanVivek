import "./Home.css"
import painting1 from "../images/painting1.jpg"
import erawat from "../images/erawat.jpg"
import painting2 from "../images/painting3.jpg"
import painting3 from "../images/painting4.jpg"
import { useEffect, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useNavigate } from "react-router-dom"

const Home = () => {

    let history = useNavigate();

    const [selectedSize, setSelectedSize] = useState("");

    const sizes = ["All", "Large", "Small"];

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
            id:1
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
            id:2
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
            id:3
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
            id:4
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
            id:5
        },
    ];


    const special_paintings = [
        {
            title: "Life Journey",
            story:
                "This painting captures the phases of human life, from childhood innocence to wisdom in old age, symbolizing the eternal journey of existence.",
            year: 2021,
            price: "₹21,50,000",
            size: "36in x 48in",
            material: "Acrylic on Canvas",   // ✅ new field
            images: [painting1, painting1, painting1],
        },
        {
            title: "Harmony of Nature",
            story:
                "Depicts the bond between humanity and nature, reflecting balance, peace, and the unseen connection of life with the environment.",
            year: 2022,
            price: "₹32,00,000",
            size: "40in x 60in",
            material: "Oil on Canvas",
            images: [painting1, painting1, painting1],
        },
        {
            title: "The Silent Flow",
            story:
                "A reflection of rivers and emotions, flowing endlessly yet silently, connecting the soul with calmness.",
            year: 2022,
            price: "₹41,80,000",
            size: "30in x 40in",
            material: "Watercolor on Paper",
            images: [painting2, painting1, painting1],
        },

    ];

    function groupPaintingsBySeriesAndYear(paintings) {
        const grouped = paintings.reduce((acc, painting) => {
            const key = `${painting.series}-${painting.year}`;
            if (!acc[key]) {
                acc[key] = {
                    series: painting.series,
                    year: painting.year,
                    paintings: []
                };
            }
            acc[key].paintings.push(painting);
            return acc;
        }, {});

        // Convert object → array and sort by year (descending)
        // console.log(grouped,"grouped_")
        return Object.values(grouped).sort((a, b) => b.year - a.year);
    }

    const [groupPaintings, setGroupPaintings] = useState([])

    useEffect(() => {
        setGroupPaintings(groupPaintingsBySeriesAndYear(paintings))
        const newArr = groupPaintingsBySeriesAndYear(paintings);
        console.log(newArr, "newArr_")
    }, [])

    return (
        <>
            <div className="updates"><p>Upcoming events:- Exibition at Hall Bhopal, Madhya Pradesh India</p></div>
            <div className="homeDiv">
                <h2>Top Indian Creative Art Work</h2>
                <p>“Art enables us to find ourselves and lose ourselves at the same time.” <span>— Anjaan Vivek</span></p>

                <div className="year-section">
                    <h3 className="year">Pictorial Biography (2025) <span style={{ color: "olive" }}>The World Frame</span></h3>
                    <hr />
                    <div className="paintings">
                        {special_paintings.map((ele, idx) => (
                            <div className="painting">
                                <div className="painting_img" style={{ backgroundImage: `url('${ele.images[0]}')` }}></div>
                                <div className="paiting_detail">
                                    <div className="title_row">
                                        <h3>{ele.title}</h3>
                                    </div>
                                    <div className="title_row">
                                        <p>{ele.material}</p>
                                    </div>
                                    <div className="size_price">
                                        <p>{ele.size}</p>
                                        <p><span>{ele.price}</span></p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="filterdiv">
                    <div className="Size">
                        {<i class="fa-solid fa-crop-simple"></i>}
                        <select
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                        >
                            {<i class="fa-solid fa-crop-simple"></i>}
                            <option value="" disabled>
                                Select Size
                            </option>
                            {sizes.map((opt, index) => (
                                <option key={index} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="Size">
                        {<i class="fa-solid fa-crop-simple"></i>}
                        <select
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                        >
                            {<i class="fa-solid fa-crop-simple"></i>}
                            <option value="" disabled>
                                Select Size
                            </option>
                            {sizes.map((opt, index) => (
                                <option key={index} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="Size">
                        {<i class="fa-solid fa-crop-simple"></i>}
                        <select
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                        >
                            {<i class="fa-solid fa-crop-simple"></i>}
                            <option value="" disabled>
                                Select Size
                            </option>
                            {sizes.map((opt, index) => (
                                <option key={index} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {groupPaintings.map((series) => (
                    <div key={series} className="year-section">
                        <h3 className="year">{series.series} <span style={{ color: "olive" }}>{series.year}</span></h3>
                        {console.log(series, "_series")}
                        <hr />
                        <div className="paintings">
                            {series.paintings.map((ele, idx) => (
                                <div className="painting" onClick={(e)=>{
                                    history(`/detailPainting/${ele.id}`)
                                }}>
                                    <span style={{ position: "absolute", right: "10px", top: "10px", backgroundColor: "olive" }} className="badge">Offer</span>
                                    <div className="painting_img" style={{ backgroundImage: `url('${ele.images[0]}')` }}></div>
                                    <div className="paiting_detail">
                                        <div className="title_row">
                                            <h3>{ele.title}</h3>
                                        </div>
                                        <div className="title_row">
                                            <p>{ele.material}</p>
                                        </div>
                                        <div className="size_price">
                                            <p>{ele.size}</p>
                                            <p><span>{ele.price}</span></p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                ))}


                <div className="other-links">
                    <div><p>News</p></div>
                    <div><p>Events</p></div>
                    <div><p>More Creatives</p></div>
                    <div onClick={(e)=>{
                        history("/artist")
                    }}><p>Artist</p></div>
                    <div><p>Gallary</p></div>
                </div>
            </div>
        </>
    )
}

export default Home;