export default function Image({url, width, height}){
    return (
        <div className="my-[20px]">
            <img src={url} width={width} height={height}/>
        </div>
       
    )
}