import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { closeMenu } from "../utils/appSlice";

const WatchPage = () => {
    const [param] = useSearchParams();
    console.log(param.get("v")) ;
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(closeMenu());
    })
    return (
        <div>
           <iframe width="1000" 
               height="450" 
               src={"https://www.youtube.com/embed/"+ param.get("v")}
               title="YouTube video player" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
               referrerPolicy="strict-origin-when-cross-origin" 
               allowFullScreen>
            </iframe>
        </div>
    )
}

export default WatchPage;