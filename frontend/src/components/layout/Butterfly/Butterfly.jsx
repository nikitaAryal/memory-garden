import "./Butterfly.css";

function Butterfly() {
    return (
        <div className="butterfly">

            <div className="antenna antenna-left" />
            <div className="antenna antenna-right" />

            <div className="wing wing-upper-left">
                <span className="wing-dot dot-one" />
                <span className="wing-dot dot-two" />
            </div>

            <div className="wing wing-lower-left">
                <span className="wing-dot dot-three" />
            </div>

            <div className="butterfly-body">
                <span className="body-highlight" />
            </div>

            <div className="wing wing-upper-right">
                <span className="wing-dot dot-one" />
                <span className="wing-dot dot-two" />
            </div>

            <div className="wing wing-lower-right">
                <span className="wing-dot dot-three" />
            </div>

        </div>
    );
}

export default Butterfly;