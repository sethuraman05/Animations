import React from "react";
import styled from "styled-components";



const Section = styled.section`
  background: #fff;
  padding: 100px 120px;
  display: flex;
  gap: 80px;
  align-items: flex-start;

  @media (max-width: 1200px) {
    padding: 80px 60px;
  }

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 50px 20px;
  }
`;



const Left = styled.div`
  flex: 1;
`;

const Title = styled.h1`
  font-size: 56px;
  font-weight: 700;
  color: #111;
  line-height: 1.1;

  @media (max-width: 900px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 30px;
  }
`;

const Text = styled.p`
  font-size: 20px;
  color: #666;
  margin: 20px 0 30px;
  max-width: 420px;

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const ButtonWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const GreenBtn = styled.button`
  background: #8ee05a;
  border: none;
  padding: 16px 50px;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  @media (max-width: 480px) {
    padding: 12px 30px;
    font-size: 14px;
  }
`;

const PlayBtn = styled.div`
  width: 50px;
  height: 50px;
  background: #111;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &::before {
    content: "▶";
    color: white;
    font-size: 16px;
    margin-left: 3px;
  }

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
  }
`;



const Card = styled.div`
  background: #e6e6e6;
  padding: 28px;
  border-radius: 16px;
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.35s ease;
  cursor: pointer;
  transform: scale(0.9);

  @media (max-width: 480px) {
    height: auto;
    padding: 20px;
  }
`;

const CardTitle = styled.h4`
  font-size: 22px;
  font-weight: 800;
  color: #111;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const CardText = styled.p`
  font-size: 17px;
  color: #555;
  margin-top: 10px;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const Link = styled.a`
  font-size: 16px;
  font-weight: 600;
  color: #111;
  text-decoration: none;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;



const Right = styled.div`
  flex: 1.2;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;

  /* Tablet */
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Mobile */
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  /* Hover effect only desktop */
  @media (min-width: 901px) {
    &:hover ${Card} {
      transform: scale(0.75);
      opacity: 1;
    }

    &:hover ${Card}:nth-child(2) {
      transform: scale(1.3);
      opacity: 1;
      background: #111;
      color: white;

      z-index: 2;
    }

    &:hover ${Card}:nth-child(2) ${CardTitle},
    &:hover ${Card}:nth-child(2) ${CardText},
    &:hover ${Card}:nth-child(2) ${Link} {
      color: white;
    }
  }
`;


export default function SecuritySection() {
  return (
    <Section>
   
      <Left>
        <Title>We keep your money safe</Title>

        <Text>
          Keep your money safe with our anti-fraud system.  
          All our cards support 3D Secure and contactless payments.
        </Text>

        <ButtonWrap>
          <GreenBtn>See how</GreenBtn>
          <PlayBtn />
        </ButtonWrap>
      </Left>

   
      <Right>
        <Card>
          <div>
            <CardTitle>Card spending you control</CardTitle>
            <CardText>
              Set limits, freeze cards, and manage spending instantly.
            </CardText>
          </div>
          <Link>Discover expenses →</Link>
        </Card>

        <Card>
          <div>
            <CardTitle>Spend like a local on debit</CardTitle>
            <CardText>
              Get the real exchange rate wherever you go.
            </CardText>
          </div>
          <Link>Learn more →</Link>
        </Card>

        <Card>
          <div>
            <CardTitle>Stay secure online with virtual cards</CardTitle>
            <CardText>
              Use disposable virtual cards for safer online shopping.
            </CardText>
          </div>
          <Link>Get started →</Link>
        </Card>

        <Card>
          <div>
            <CardTitle>Empower your team with debit </CardTitle>
            <CardText>
              Issue cards to employees and control company .
            </CardText>
          </div>
          <Link>Get started →</Link>
        </Card>
      </Right>
    </Section>
  );
}
