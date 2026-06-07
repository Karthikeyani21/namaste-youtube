
const VideoCard = ({info}) => {
    const {snippet, statistics} = info;
    const {channelTitle, thumbnails, title} = snippet;
    const {likeCount}=  statistics;

    return (
        <div className="w-80 h-[330px] p-1 m-1 cursor-pointer shadow-md rounded-lg">
            <img alt="tumbnail" src={thumbnails.medium.url}/>
            <h1 className="font-bold">{title}</h1>
            {/* <p>Description</p> */}
            <p>{channelTitle}</p>
            <p>{likeCount} Likes</p>
        </div>
    )
}

export default VideoCard;