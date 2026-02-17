import React from "react";
import styled from "styled-components";

/* MAIN WRAPPER */

const Wrapper = styled.div`
  padding: 70px;
  display: flex;
  justify-content: center;

  @media (max-width: 900px) {
    padding: 40px 16px;
  }
`;

/* BLACK SECTION */

const Section = styled.div`
  background: #000;
  width: 100%;
  max-width: 1100px;
  border-radius: 28px;
  padding: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  font-family: Inter, sans-serif;
  gap: 40px;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 40px;
  }
`;

/* LEFT */

const Left = styled.div`
  max-width: 420px;
`;

const Small = styled.p`
  color: #888;
  font-size: 14px;
`;

const Title = styled.h2`
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  line-height: 1.2;
`;

const Desc = styled.p`
  font-size: 14px;
  color: #aaa;
  margin: 20px 0 30px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const GreenBtn = styled.button`
  background: #00d64f;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
`;

const OutlineBtn = styled.button`
  background: transparent;
  border: 1px solid #333;
  color: white;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
`;

/* RIGHT CARD */

const CardWrapper = styled.div`
  perspective: 1200px;
`;

const Card = styled.div`
  width: 340px;
  height: 460px;
  background: #111;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
  transition: 0.5s ease;
  transform-style: preserve-3d;
  position: relative;
  overflow: hidden;

  /* DESKTOP HOVER EFFECT */
  @media (hover: hover) {
    &:hover .content {
      opacity: 1;
      transform: translateX(0); /* slide into view */
    }
  }

  /* MOBILE */
  @media (max-width: 900px) {
    width: 100%;
    max-width: 320px;
    height: auto;
  }
`;

/* CONTENT SLIDE FROM LEFT */

const Content = styled.div`
  opacity: 0;
  transform: translateX(-80px); /* start from left */
  transition: 0.5s ease;
`;

/* UI BOX */

const Box = styled.div`
  background: #1b1b1b;
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 12px;
  font-size: 13px;
`;

/* COMPONENT */

export default function RevolutHover() {
  return (
    <Wrapper>
      <Section>
        <Left>
          <Small>Transfers</Small>
          <Title>
            International payments for <br /> your business
          </Title>

          <Desc>
            Join thousands of businesses saving on fees with fast local and
            international transfers.
          </Desc>

          <Buttons>
            <GreenBtn>Get started</GreenBtn>
            <OutlineBtn>Contact sales</OutlineBtn>
          </Buttons>
        </Left>

        <CardWrapper>
          <Card>
            <Content className="content">
              <Box>You send GBP £1,000</Box>
              <Box>Recipient gets USD $1,230.94</Box>
              <Box>FX rate £1 = $1.23</Box>
              <Box>Bank fee £3</Box>
              <Box>Total £1,007</Box>

              <GreenBtn style={{ width: "100%", marginTop: 10 }}>
                Get started
              </GreenBtn>
            </Content>
          </Card>
        </CardWrapper>
      </Section>
    </Wrapper>
  );
}
