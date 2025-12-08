import React, { useState } from "react";

export default function TrafficLight() {
    const [color, setColor] = useState("red");
    return (
        <div className="traffic-light">
            <div>
                <div
                    className={"light red" + (color === "red" ? " glow" : "")}
                    onClick={() => setColor("red")}
                ></div>

                <div
                    className={"light yellow" + (color === "yellow" ? " glow" : "")}
                    onClick={() => setColor("yellow")}
                ></div>

                <div
                    className={"light green" + (color === "green" ? " glow" : "")}
                    onClick={() => setColor("green")}
                ></div>
            </div>

        </div>
    );
}