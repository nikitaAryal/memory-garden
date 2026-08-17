import "./GrassBlades.css";

function GrassBlades() {

    const blades = [];

    for (let i = 0; i < 180; i++) {

        blades.push(

            <span
                key={i}
                className="blade"
                style={{
                    left: `${i * 0.7}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${4 + Math.random() * 2}s`
                }}
            />

        );

    }

    return <div className="grass-blades">{blades}</div>;

}

export default GrassBlades;