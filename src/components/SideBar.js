import { useSelector } from "react-redux"

export const SideBar = () => {
    const menuOpen = useSelector((store)=> store.app.isMenuOpen);
    if(!menuOpen) return null;
    return (
        <div className="shadow-xl w-48 p-4">
          <ul className="pb-3">
            <li>Home</li>
            <li>Shorts</li>
            <li>Subscription</li>
          </ul>
          <h1 className="font-bold">Subscriptions</h1>
          <ul className="pb-3">
            <li>Music</li>
            <li>Sports</li>
            <li>Gaming</li>
            <li>Movies</li>
          </ul>
          <h1 className="font-bold">Watch later</h1>
          <ul className="pb-3">
            <li>Library</li>
            <li>History</li>
            <li>Watch later</li>
            <li>Liked video</li>
          </ul>
          <h1 className="font-bold">Explore</h1>
          <ul className="pb-1">
            <li>Trending</li>
            <li>Music</li>
            <li>Movies</li>
            <li>News</li>
            <li>Live</li>
            <li>Learning</li>
          </ul>
        </div>
    )
} 
