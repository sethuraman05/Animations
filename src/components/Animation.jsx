import React from "react";
import styled from "styled-components";
import GreenCard from "../assets/Green.svg";
import Hand from "../assets/hand.svg";

/* SECTION */

const Section = styled.section`
  background: #0b0b0b;
  border-radius: 30px;
  padding: 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  position: relative;
  overflow: hidden;
  margin: 70px;

  /* DESKTOP HOVER ANIMATION */
  @media (hover: hover) {
    &:hover .card {
      transform: translate(-20px, 200px) rotate(-10deg) scale(1.05);
    }

    &:hover .hand {
      transform: translateY(-200px);
    }
  }

  /* RESPONSIVE LAYOUT */
  @media (max-width: 1024px) {
    padding: 40px;
    flex-direction: column;
    text-align: center;
  }
`;

/* LEFT TEXT */

const Left = styled.div`
  max-width: 450px;
`;

/* TITLE */

const Title = styled.h2`
  font-size: 40px;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const SubTitle = styled.p`
  font-size: 16px;
  color: #aaa;
  line-height: 1.6;
  margin-top: 20px;
`;

const Link = styled.a`
  display: inline-block;
  margin-top: 20px;
  color: #8ee05a;
  font-weight: 600;
`;

/* RIGHT IMAGES */

const Right = styled.div`
  position: relative;
  width: 300px;
  height: 420px;
  margin-right: -100px;

  @media (max-width: 1024px) {
    margin-right: 0;
    width: 100%;
    height: auto;
  }
`;

const CardImg = styled.img`
  position: absolute;
  margin-top: -530px;
  right: 80px;
  width: 550px;
  transition: 0.6s ease;
  transform: rotate(-100deg);
  background: transparent !important; /* <- force transparency */
  
  @media (max-width: 1024px) {
    position: relative;
    margin-top: 0;
    right: 0;
    width: 250px;
    transform: none !important;
    transition: none !important;
  }
`;


const HandImg = styled.img`
  position: absolute;
  bottom: -300px;
  margin-right: 150px;
  right: 0;
  width: 700px;
  transition: 0.6s ease;
  transform: rotate(60deg);

 
  @media (max-width: 1024px) {
    display: none;
  }
`;

/* COMPONENT */

const Animation = () => {
  return (
    <Section>
      <Left>
        <Title>Make an impression with metal</Title>
        <SubTitle>
          Get our iconic metal cards forged from stainless steel, for you and
          your power players. Add your company name to the front for an extra
          professional touch.
        </SubTitle>
        <Link>Order a Metal card →</Link>
      </Left>

      <Right>
        <CardImg className="card" src={GreenCard} />
        <HandImg className="hand" src={Hand} />
      </Right>
    </Section>
  );
};

export default Animation;
