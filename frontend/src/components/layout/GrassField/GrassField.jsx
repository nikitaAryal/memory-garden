import "./GrassField.css";

function GrassField() {

    const grassClusters = Array.from({ length: 45 });

    return (
        <div className="grass-field">

            {grassClusters.map((_, index) => {

                const size = 0.65 + Math.random() * 0.45;

                return (
                    <div
                        key={index}
                        className="grass-tuft"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 82}%`,
                            "--size": size,
                            "--delay": `${Math.random() * 5}s`,
                            "--tilt": `${-6 + Math.random() * 12}deg`
                        }}
                    >

                        <span className="blade blade-1" />
                        <span className="blade blade-2" />
                        <span className="blade blade-3" />
                        <span className="blade blade-4" />

                    </div>
                );
            })}

        </div>
    );
}

export default GrassField;