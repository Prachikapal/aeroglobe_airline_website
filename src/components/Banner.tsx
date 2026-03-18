const Banner = ({imgSrc, text}:{imgSrc:string; text:string}) => {
    return(
        <section className="relative">
            <img src={imgSrc} alt="Banner Image"/>
            <h2 className="banner-head">{text}</h2>
        </section>
    )
}

export default Banner;