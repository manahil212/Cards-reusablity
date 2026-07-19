import { NavItem } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { Link } from 'react-router-dom';


function Cards() {
 
     const productData =[ 
  {
    id: 1,
    title: "Foundation",
    img: "/foundation.avif",
    description:
      "Create a smooth and even skin tone with our long-lasting foundation. It gives natural coverage and a flawless finish."
  },
  {
    id: 2,
    title: "Mascara",
    img: "/mascara.avif",
    description:
      "Enhance your lashes with volumizing mascara. It adds length, volume, and stays smudge-free throughout the day."
  },
  {
    id: 3,
    title: "Eyeshadow",
    img: "/Eyeshadow.avif",
    description:
      "Highly pigmented eyeshadow palette with beautiful shades to create both natural and glamorous eye makeup looks."
  },
  {
    id: 4,
    title: "Lipstick",
    img: "/lipstick.avif",
    description:
      "A creamy matte lipstick with rich color payoff that keeps your lips soft, smooth, and beautiful for hours."
  }
]
 
  return (
    <Row xs={1} md={2} className="g-4 mt-4">
  {productData.map((item) => (
    <Col key={item.id}>
      <Card style={{ height: "100%" }}>
        <Card.Img
          variant="top"
          src={item.img}
          style={{ height: "250px", objectFit: "cover" }}
        />

        <Card.Body>
          <Card.Title>
            <Link to={`/product/${item.id}`} style={{textDecoration:"none" , color:"black"}}>
            {item.title}
            </Link>
            </Card.Title>

          <Card.Text>
            {item.description}
          </Card.Text>
        </Card.Body>
      </Card>
    </Col>
  ))}
</Row>
  );
}

export default Cards;
// product = ek url path hai jis sia react samjh sakai k hm productkai page pr jarahai hai
// ${item.id} = yeh dynamic id hai  jb hm map use kerrhai hao tu hr card ki apni ek id hoti hai tu is ka mtlb react hr
// card ki id ko utha ker url mai dal dega is sai yeh hoga jb hm us link pr click keraingai tu react ko patra chal jaiga k user
// nai kn sa product click kia hai