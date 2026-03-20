const Button = ({text}:{text:string}) => {
    return(
        <button className="bg-primary text-white py-2 px-4 rounded-sm font-semibold hover:cursor-pointer">{text}</button>
    )
}

export default Button