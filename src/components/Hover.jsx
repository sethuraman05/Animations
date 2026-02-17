import React from "react";
import styled from "styled-components";

const Wrapper = styled.section`
  background: black;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 50px 20px;
  font-family: Inter, sans-serif;
  color: white;
`;

const Title = styled.h2`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 40px;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 22px;
    margin-bottom: 30px;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 400px;
`;

const ListItem = styled.div`
  background: ${({ highlight }) => (highlight ? "white" : "#555")};
  color: ${({ highlight }) => (highlight ? "black" : "white")};
  padding: 15px 20px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    transform: translateX(10px);
    background: ${({ highlight }) => (highlight ? "#fdfdfd" : "#a09e9e")};
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
`;

const Category = styled.span`
  font-weight: 600;
  text-transform: capitalize;
`;

const Date = styled.span`
  font-size: 14px;
  opacity: 0.7;
`;

const Amount = styled.div`
  font-weight: 600;
  font-size: 16px;
`;

export default function SpendList() {
  const items = [
    { category: "cosmetics", date: "March 25, 2022", amount: "$100" },
    { category: "food", date: "March 29, 2022", amount: "$45" },
    { category: "shopping", date: "March 27, 2022", amount: "-$241", },
    { category: "others", date: "March 25, 2022", amount: "$100" },
    { category: "tech", date: "March 29, 2022", amount: "$45" },
  ];

  return (
    <Wrapper>
      <Title>Control all your spend with smart rules</Title>
      <List>
        {items.map((item, idx) => (
          <ListItem key={idx} highlight={item.highlight}>
            <Left>
              <Category>{item.category}</Category>
              <Date>{item.date}</Date>
            </Left>
            <Amount>{item.amount}</Amount>
          </ListItem>
        ))}
      </List>
    </Wrapper>
  );
}
