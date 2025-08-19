"use client"
import { Card, Space, Typography } from "antd"
const { Title, Text, Paragraph } = Typography

function Banner() {
    return (
        <Card
            style={{
                background: "#6b45bb",
                color: "white",
                borderRadius: 16,
                marginBottom: 24,
            }}

            styles={{
                body: {
                    padding: "32px 48px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }
            }}
        >
            <Space direction="vertical" size="small">
                <Text style={{ color: "white", opacity: 0.8 }}>
                    Tuesday, 19 August 2025
                </Text>
                <Title level={2} style={{ color: "white", margin: 0, fontWeight: 'bold' }}>
                    Welcome back, Ceril!
                </Title>
                <Paragraph style={{ color: "white", opacity: 0.8, margin: 0 }}>
                    Stay updated by regularly viwing your student dashboard
                </Paragraph>
            </Space>
            <div
                style={{
                    width: '5rem',
                    aspectRatio: '1 / 1',
                    backgroundColor: "#8a61d1",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: '3rem',
                    fontWeight: "bold",
                    color: "white",
                    boxShadow: '0px 0px 20px rgba(0,0,0,0.1)',
                }}
            >
            🎓
            </div>
        </Card>
    )
}

export default Banner
