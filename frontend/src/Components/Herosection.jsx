import {Container , Button} from "react-bootstrap";

function Herosection(){
    const clickbutton=() =>{
    alert( "shop now")
}
    return(
        <div className="p-5 mb-4 bg-light rounded-3 text-center"
        style={{
            backgroundImage:`url(https://images.unsplash.com/photo-1631730486572-226d1f595b68?q=80&w=475&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)`,
            backgroundSize:"cover",
            backgroundPosition:"center",
            minHeight:"80vh"
        }}>
            <Container fluid="md">
                <h1 className="display-5 fw-bold">Glamour gloss</h1>
                <p className="fs-4">Explore our new collection</p>
                <button onClick={clickbutton} variant="dark" size="lg">Shop Now</button>
            </Container>
        </div>
    )
}

export default Herosection;