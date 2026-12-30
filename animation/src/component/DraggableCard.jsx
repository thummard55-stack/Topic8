import { useSpring,animated } from "@react-spring/web";
import {useDrag} from "@use-gesture/react";


function DraggableCard(){
    //spring animation value
    const [{x,y,scale},api]=useSpring(()=>({
        x:0,
        y: 0,
        scale: 1,
        config:{
            tension: 200,
            friction: 20,
            mass: 1,
        },
    }));

    //Drag gesture
    const bind =useDrag(({down,movement:[mx,my]})=>{
        api.start({
            x: down ? mx :0,
            y:down?my:0,

            scale:down?1.05:1,

            immediate:down,
        });
    });

    return(
        <div className="container py-5">
            <h2 className="text-center mb-4">React Spring Draggable Card </h2>

            <p className="text-center text-muted mb-5">
                Click and drag the card,then relese it.
            </p>
            <div className="d-flex justify-content-center">
                <animated.div
                {...bind()}
                style={{
                    x,
                    y,
                    scale,
                    touchAction:"none",
                    cursor:"grab",
                }}
                className="card shadow-lg border-0"
                >
                    <div className="card-body text-center p-5">
                        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3 "
                            style={{
                                width:"80px",
                                height:"80px",
                                fontSize:"32px",
                            }}
                            >
                              <i className="fa-solid fa-rocket"></i>
                        </div>

                        <h4 className="card-title">Draggable Card</h4>

                        <p className="card-text text-muted">
                            Drag me anywhere and release.
                            I'll spring back to my original position.
                        </p>

                        <button className="btn btn-primary">
                            Explore More
                        </button>
                    </div>
                </animated.div>
            </div>
        </div>
    );
}
export default DraggableCard;