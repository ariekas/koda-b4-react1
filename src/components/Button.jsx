import "../index.css"
export function Button(props) {
    return(
        <>
        <button className="px-5 py-2 border-1 border-gray-200 flex rounded-lg hover:bg-purple-400 text-center bg-purple-200 cursor-pointer" onClick={props.event}>{props.icon}</button>
        </>
    )
}