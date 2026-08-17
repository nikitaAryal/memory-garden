import { useMemo } from "react";
import "./Wildflowers.css";

function Wildflowers() {

    const flowers = useMemo(() => {

        const flowerTypes = [
            "yellow",
            "white",
            "pink",
            "purple"
        ];

        /*
         * These are the general areas where little
         * wildflower patches will grow.
         */
        const clusters = [
            { x: 8,  y: 62 },
            { x: 17, y: 78 },
            { x: 27, y: 58 },
            { x: 38, y: 76 },
            { x: 49, y: 61 },
            { x: 59, y: 82 },
            { x: 69, y: 64 },
            { x: 78, y: 77 },
            { x: 88, y: 59 },
            { x: 95, y: 82 }
        ];

        const result = [];

        /*
         * Make small clusters around each location.
         */
        clusters.forEach((cluster, clusterIndex) => {

            const amount = 10 + Math.floor(Math.random() * 10);

            for (let i = 0; i < amount; i++) {

                const type =
                    flowerTypes[
                        Math.floor(
                            Math.random() * flowerTypes.length
                        )
                    ];

                result.push({

                    id: `${clusterIndex}-${i}`,

                    type,

                    left:
                        cluster.x +
                        (Math.random() * 7 - 3.5),

                    top:
                        cluster.y +
                        (Math.random() * 8 - 4),

                    scale:
                        0.65 +
                        Math.random() * 0.55,

                    tilt:
                        -10 +
                        Math.random() * 20,

                    delay:
                        Math.random() * 5

                });

            }
        });


        /*
         * A few lonely flowers between the clusters.
         * This prevents the field from looking too organized.
         */
        for (let i = 0; i < 25; i++) {

            const type =
                flowerTypes[
                    Math.floor(
                        Math.random() * flowerTypes.length
                    )
                ];

            result.push({

                id: `lonely-${i}`,

                type,

                left: 3 + Math.random() * 94,

                top: 48 + Math.random() * 46,

                scale:
                    0.55 +
                    Math.random() * 0.45,

                tilt:
                    -12 +
                    Math.random() * 24,

                delay:
                    Math.random() * 5

            });

        }

        return result;

    }, []);


    return (

        <div className="wildflowers">

            {flowers.map((flower) => (

                <div
                    key={flower.id}
                    className={`wildflower ${flower.type}`}
                    style={{
                        left: `${flower.left}%`,
                        top: `${flower.top}%`,
                        "--scale": flower.scale,
                        "--tilt": `${flower.tilt}deg`,
                        "--delay": `${flower.delay}s`
                    }}
                >

                    <span className="flower-stem" />

                    <span className="flower-head">

                        <span className="petal petal-1" />
                        <span className="petal petal-2" />
                        <span className="petal petal-3" />
                        <span className="petal petal-4" />
                        <span className="petal petal-5" />

                        <span className="flower-center" />

                    </span>

                </div>

            ))}

        </div>

    );
}

export default Wildflowers;