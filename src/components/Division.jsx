import React from "react";
import styled from "styled-components";
import First from "../assets/first.svg";
import Second from "../assets/second.svg";
import Black from "../assets/black.svg";
import Last from "../assets/last.svg";
import left from "../assets/Blue.svg";
import middle from "../assets/Orange.svg";
import right from "../assets/Green.svg";
import Mask from "../assets/Mask group.svg";

const Wrapper = styled.section`
  background: black;
  padding: 80px 20px;
  min-height: 100vh;
  color: white;
  font-family: Inter, sans-serif;

  @media (max-width: 768px) {
    padding: 60px 15px;
  }
`;

const Title = styled.h2`
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    font-size: 22px;
    margin-bottom: 40px;
  }
`;

const Grid = styled.div`
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #121212;
  padding: 24px;
  border-radius: 18px;
  position: relative;
  overflow: hidden;
  min-height: 260px;

  @media (max-width: 768px) {
    padding: 20px;
    min-height: auto;
  }
`;

const GreenCard = styled(Card)`
  background: #9fe870;
  color: black;
`;

const WideCard = styled(Card)`
  background: #111;
  border-radius: 20px;
  padding: 40px;

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

const SmallCard = styled(Card)``;

const FullCard = styled(Card)`
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding-bottom: 100px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding-bottom: 50px;
  }
`;

const TitleText = styled.h3`
  font-size: 26px;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const Desc = styled.p`
  font-size: 16px;
  opacity: 0.8;
  margin-top: 6px;
  max-width: 300px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const ImgWrapper = styled.div`
  position: relative;
  height: 220px;
  margin-top: 20px;

  @media (max-width: 768px) {
    height: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 15px;
  }
`;

const Img = styled.img`
  position: absolute;
  width: ${({ size }) => size || "200px"};
  top: 0;
  left: ${({ z }) => `${(4 - z) * 100}px`};
  z-index: ${({ z }) => z};
  border-radius: 15px;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-10px) scale(1.05);
  }

  @media (max-width: 768px) {
    position: relative;
    left: 0;
    top: 0;
    width: 100%;
    margin-bottom: 10px;
  }
`;

export default function RevolutGrid() {
  return (
    <Wrapper>
      <Title>Discover the meaning of efficiency with Univers Business</Title>

      <Grid>
        {/* Green Card */}
        <GreenCard>
          <TitleText>Send and receive without borders</TitleText>
          <Desc>Hold and exchange 30+ currencies in one place.</Desc>
          <Img
            src={First}
            size="100%"
            style={{ position: "relative", top: 20 }}
          />
        </GreenCard>

        {/* Simple Card */}
        <Card>
          <TitleText>Invoices that work smarter</TitleText>
          <Desc>Get paid faster with smart invoices.</Desc>
          <Img
            src={Second}
            size="100%"
            style={{ position: "relative", top: 20 }}
          />
        </Card>

        {/* Wide Card with overlapping cards */}
        <WideCard>
          <TitleText>
            Smart company debit cards help you and your team go further
          </TitleText>
          <Desc>Control spending with advanced card settings.</Desc>
          <ImgWrapper style={{ marginTop: 100 }}>
            <Img src={Black} size="325px" z={4} />
            <Img src={left} size="280px" z={3} />
            <Img src={middle} size="280px" z={2} />
            <Img src={right} size="280px" z={1} />
          </ImgWrapper>
        </WideCard>

        {/* Small Card */}
        <SmallCard>
          <TitleText>Exchange, send and spend</TitleText>
          <Desc>Save with great FX rates worldwide.</Desc>
          <p style={{ marginTop: 350, color: "green" }}>Explore exchanges</p>
        </SmallCard>

        {/* Full Width Card */}
        <FullCard>
          <div style={{ flex: 1, minWidth: 280 }}>
            <TitleText>Set and change team permissions with a tap</TitleText>
            <br />
            <Desc>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Delectus non asperiores earum. Nihil ea, eaque blanditiis
              obcaecati eligendi adipisci officiis nobis minima odit in labore
              debitis iste voluptates tenetur aliquam!
            </Desc>
          </div>

          <ImgWrapper style={{ flex: 1, marginLeft: 0 }}>
            <Img src={Last} size="250px" z={2} />
            <Img src={Mask} size="300px" z={1} />
          </ImgWrapper>
        </FullCard>
      </Grid>
    </Wrapper>
  );
}
