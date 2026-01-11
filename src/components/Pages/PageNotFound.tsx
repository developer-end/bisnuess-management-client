import { useNavigate } from "react-router-dom"

const PageNotFound =() =>{

    const navigate =useNavigate ()

    return (
        <>! 404 Not Found
            <button onClick={()=>navigate('/home')}>Home</button>
        </>
    )

}

export default PageNotFound