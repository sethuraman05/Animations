import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

import left from "../assets/Blue.svg";
import middle from "../assets/Orange.svg";
import right from "../assets/Green.svg";
import Pattern from "../assets/Pattern.svg";
import group from "../assets/Group8.svg";


const Wrapper = styled.div`
  background: #000;
  color: white;
  height: 150vh;
  margin-top: -10px;
  background-image: url("${Pattern}");
  background-size: cover;
  font-family: "Clash Display", sans-serif;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    height: auto;
  }
`;



const Navbar = styled.nav`
  position: sticky;
  top: 0;
  width: 85%;
  padding: 20px 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;

  @media (max-width: 768px) {
    width: 100%;
    padding: 15px 20px;
  }
`;

const NavLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 20px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const Toggle = styled.button`
  background: #9be15d;
  border: none;
  padding: 6px 18px;
  border-radius: 20px;
  font-weight: bold;
  cursor: pointer;
`;

const NavRight = styled.div`
  display: flex;
  gap: 30px;
  font-size: 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;



const Hero = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60vh;
  padding: 0 80px;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    height: auto;
    padding: 40px 20px;
  }
`;

const Title = styled.h1`
  font-size: 80px;
  font-weight: 800;
  line-height: 1.1;

  @media (max-width: 768px) {
    font-size: 48px;
  }

  @media (max-width: 480px) {
    font-size: 32px;
  }
`;

const Right = styled.div`
  max-width: 420px;
`;

const Desc = styled.p`
  font-size: 22px;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Button = styled.button`
  background: #9be15d;
  border: none;
  padding: 20px 60px;
  border-radius: 50px;
  font-size: 24px;
  font-weight: 800;
  cursor: pointer;

  @media (max-width: 768px) {
    font-size: 18px;
    padding: 14px 40px;
  }
`;

const Below = styled.img`
  margin-top: 30px;
  width: 200px;

  @media (max-width: 768px) {
    width: 180px;
  }
`;



const LeftImg = styled(motion.img)`
  position: absolute;
  left: 80px;
  width: 650px;
  top: 500px;
  z-index: 1;

  @media (max-width: 768px) {
    width: 280px;
    left: 10px;
    top: 620px;
  }
`;

const CenterImg = styled(motion.img)`
  position: absolute;
  left: 15%;
  transform: translateX(-50%);
  width: 750px;
  top: 500px;
  z-index: 1;

  @media (max-width: 768px) {
    width: 300px;
    left: 50%;
    top: 680px;
  }
`;

const RightImg = styled(motion.img)`
  position: absolute;
  right: 100px;
  width: 850px;
  top: 480px;
  z-index: 1;

  @media (max-width: 768px) {
    width: 280px;
    right: 10px;
    top: 740px;
  }
`;


const scrollVariants = {
  hidden: { opacity: 0, y: 300 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};


export default function HeroSection() {
  return (
    <Wrapper>
      <Navbar>
        <NavLeft>
          <h2>Univers</h2>
          <Toggle>Personal</Toggle>
          <span>Business</span>
        </NavLeft>

        <NavRight>
          <span>Features</span>
          <span>Pricing</span>
          <span>Help</span>
          <span>EN</span>
        </NavRight>
      </Navbar>

      <Hero>
        <div>
          <Title>
            Digitize your <br /> univers bank
          </Title>
        </div>

        <Right>
          <Desc>
            Money should be easy. Say goodbye to banks & financial services
            companies that don’t work for you.
          </Desc>

          <Button>Digitize Now</Button>
          <Below src={group} />
        </Right>
      </Hero>

      <LeftImg src={left} variants={scrollVariants} initial="hidden" whileInView="show" />
      <CenterImg src={middle} variants={scrollVariants} initial="hidden" whileInView="show" />
      <RightImg src={right} variants={scrollVariants} initial="hidden" whileInView="show" />
    </Wrapper>
  );
}
