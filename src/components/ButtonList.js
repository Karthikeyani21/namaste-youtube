import { Button } from "./Button"


export const ButtonList = () => {

    const list = ["All", "Gaming", "Song", "Live","React","Angular","Node JS", "Full Stack", "Frontend", "Socker", "Cricket", "Learning", "Cooking"]

    return <div className="mt-3">
        {list.map((val, index) => (
            <Button key={index} name={val}></Button>
        ))}
    </div>
}