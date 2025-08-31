import "./Artist.css"

const Artist = () => {
    return (<>
        <div className="Artist">
            <h1>About Anjaan Vivek</h1>
            <h2 className="thought">"The aim of art is to represent not the outward appearance of things, but their inward significance."</h2>
            <hr style={{ width: "90%", margin: "auto", marginBottom: "20px" }}></hr>
            <div className="ArtistMain">
                <div className="artistImage"></div>
                <div className="artistAbout">
                    <p><span>Anjaan Vivek</span> is a contemporary artist known for blending traditional techniques with modern ideas. Over the last two decades, his work has explored themes of human connection, cultural heritage, and the evolving relationship between society and art.

                        From early sketches inspired by nature to large-scale abstract canvases, the artist has consistently pushed boundaries, experimenting with colors, textures, and forms. His recent projects focus on <span>“Pictorial Biography”</span>, a unique concept that captures an individual’s life journey in a single painting — a narrative that goes beyond words and history books.

                        Throughout his career, Vivek’s works have been showcased in <span>galleries, private collections, and public exhibitions,</span>both nationally and internationally. His art is often described as <span>“thought-provoking, deeply emotional, and visually arresting.”</span>

                        Beyond the canvas, he is also passionate about mentoring young artists, conducting workshops, and promoting creative thinking among students and communities.
                    </p>
                </div>
            </div>
            <div></div>

        </div>
    </>)
}

export default Artist;