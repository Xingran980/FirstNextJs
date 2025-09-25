import React  from "react";
import Image, {StaticImageData} from "next/image";

//定义参数变量
interface  IProps{
    imgUrl:StaticImageData
    altTxt:string
    topic:string
}
export default  function Poster(props: IProps) {
    return (
        <div className="h-screen relative" >
            <div className="absolute inset-0 -z-10" >
                <Image src={props.imgUrl} alt={props.altTxt} fill style={{objectFit:'cover'}}/>
                {/* 黑影渐变 */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-950"></div>
            </div>
            <div className="flex justify-center items-center pt-70" >
                <h1 className="text-white text-6xl">{props.topic}</h1>
            </div>
        </div>
    )
}