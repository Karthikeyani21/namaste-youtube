import { useEffect, useState } from "react"
import { YOUTUBE_VIDEO_URL } from "../utils/constants"
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {

    const [videoList, getVideoList] = useState([])

    const fetchYtData = async () => {
       const data = await fetch(YOUTUBE_VIDEO_URL);
       const json = await data.json();
       console.log(json);
       getVideoList(json.items)
    }
    useEffect(() => {
        fetchYtData()
    }, [])

    if (!videoList?.length) return null;

    return (
        <div className="flex flex-wrap my-2">
            {videoList.map((video) => (
                <Link key={video.id} to={"/watch?v=" + video.id}><VideoCard info={video}></VideoCard></Link>
            ))}
        </div>
    )
}

export default VideoContainer;