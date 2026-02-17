import React from "react";
import styled from "styled-components";

/* ================= SECTION ================= */

const Section = styled.section`
  background: #fff;
  padding: 80px 100px;
  font-family: "Inter", sans-serif;
  max-width: 1400px;
  margin: auto;

  @media (max-width: 1024px) {
    padding: 60px 40px;
  }

  @media (max-width: 600px) {
    padding: 40px 16px;
  }
`;

/* ================= TOP AREA ================= */

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 50px;
  gap: 40px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Title = styled.h2`
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  color: #000;
  line-height: 1.2;
`;

const Desc = styled.p`
  max-width: 420px;
  font-size: clamp(16px, 2vw, 20px);
  color: #6b7280;
`;

/* ================= CARDS ================= */

const CardWrap = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #f1f1f1;
  padding: 36px;
  border-radius: 25px;
  transition: 0.35s ease;
  cursor: pointer;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &:hover {
    background: #000;
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  }

  &:hover h1,
  &:hover p {
    color: white;
  }
`;

const Number = styled.h1`
  font-size: clamp(48px, 6vw, 78px);
  font-weight: 700;
  color: #000;
`;

const Text = styled.p`
  font-size: clamp(14px, 2vw, 18px);
  color: #444;
  margin-top: 8px;
  line-height: 1.4;
`;

/* ================= COMPONENT ================= */

export default function StatsSection() {
  return (
    <Section>
      <Top>
        <Title>
          Get to know more <br /> about Univers
        </Title>

        <Desc>
          We are customer-focused digital bank that provides complete financial
          solutions to meet your financial needs
        </Desc>
      </Top>

      <CardWrap>
        <Card>
          <Number>250K</Number>
          <Text>Univers’s from all over the globe</Text>
        </Card>

        <Card>
          <Number>500M</Number>
          <Text>Univers’s revenue in 2022 in the first quarter</Text>
        </Card>

        <Card>
          <Number>280%</Number>
          <Text>Univers’s investment growth in 2023</Text>
        </Card>
      </CardWrap>
    </Section>
  );
}
