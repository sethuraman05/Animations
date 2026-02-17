import React from "react";
import styled from "styled-components";

const Wrapper = styled.section`
  padding: 120px 0;
  text-align: center;
  font-family: Inter, sans-serif;

  @media (max-width: 768px) {
    padding: 80px 16px;
  }
`;

const SmallText = styled.p`
  font-size: 13px;
  color: #777;
  margin-bottom: 12px;
`;

const Heading = styled.h1`
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  color: #111;

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const BtnRow = styled.div`
  margin-top: 30px;
  display: flex;
  justify-content: center;
  gap: 12px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`;

const GreenBtn = styled.button`
  background: #9fe870;
  border: none;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;

const OutlineBtn = styled.button`
  background: transparent;
  border: 1px solid #aaa;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;

const BlackCard = styled.div`
  background: black;
  max-width: 1000px;
  margin: 80px auto 0;
  padding: 80px;
  border-radius: 24px;
  color: white;

  @media (max-width: 768px) {
    padding: 40px;
  }

  @media (max-width: 480px) {
    padding: 24px 16px;
  }
`;

const CardTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

const CardBtn = styled.button`
  background: #9fe870;
  border: none;
  padding: 14px 28px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  margin-top: 24px;
  cursor: pointer;
`;

/* NAVBAR RESPONSIVE ONLY */

const Navbar = styled.nav`
  position: sticky;
  top: 0;
  width: 85%;
  padding: 10px 80px;
  padding-top: 150px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;

  @media (max-width: 768px) {
    width: 100%;
    padding: 20px 0;
    padding-top: 40px;
    flex-direction: column;
    gap: 20px;
  }
`;

const NavLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 20px;

  @media (max-width: 480px) {
    flex-wrap: wrap;
    justify-content: center;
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
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
  }
`;

export default function RevolutCTA() {
  return (
    <Wrapper>
      <SmallText>What are you waiting for?</SmallText>

      <Heading>
        Make your business <br /> spending smarter
      </Heading>

      <BtnRow>
        <GreenBtn>Try Revolut Business now</GreenBtn>
        <OutlineBtn>Contact sales</OutlineBtn>
      </BtnRow>

      <BlackCard>
        <CardTitle>Connect your finance with Carty</CardTitle>
        <CardBtn>Rejoignez l’univers</CardBtn>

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
      </BlackCard>
    </Wrapper>
  );
}
