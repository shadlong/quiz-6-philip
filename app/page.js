"use client";

import { useState } from "react";
import Link from "next/link";
import { Layout, Menu, Breadcrumb, Typography } from "antd";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

export default function Page() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[currentPage]}
          onClick={(e) => setCurrentPage(e.key)}
        >
          <Menu.Item key="home">
            <Link href="#">Home</Link>
          </Menu.Item>
          <Menu.Item key="profile">
            <Link href="#">Profile</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: "0 50px", marginTop: 20 }}>
        <Breadcrumb style={{ margin: "16px 0" }}>
          <Breadcrumb.Item>Home</Breadcrumb.Item>
          {currentPage === "profile" && <Breadcrumb.Item>Profile</Breadcrumb.Item>}
        </Breadcrumb>

        {currentPage === "home" && (
          <div style={{ background: "#fff", padding: 24, borderRadius: 8 }}>
            <Title level={2}>Welcome Home</Title>
            <Paragraph>
              This is the Home page. Use the menu above to navigate.
            </Paragraph>
          </div>
        )}

        {currentPage === "profile" && (
          <div style={{ background: "#fff", padding: 24, borderRadius: 8 }}>
            <Title level={2}>Profile Page</Title>
            <Paragraph>This is your Profile page with breadcrumb navigation.</Paragraph>
          </div>
        )}
      </Content>

      {/* Footer */}
      <Footer style={{ textAlign: "center" }}>
        Next.js + Ant Design Example ©2025
      </Footer>
    </Layout>
  );
}
