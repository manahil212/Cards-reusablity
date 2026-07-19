import React from "react";
import { Container,Col,Row } from "react-bootstrap";
const Footer= () =>{
    return(
        <footer>
            <Container style={{marginTop:"80px" , fontSize:"20px"}}>
                <Row>
                    <Col>
                    <p>@Manahilwasi, All rights reserved</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}

export default Footer;